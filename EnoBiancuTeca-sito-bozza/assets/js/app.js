/* =====================================================================
   EnoBiancuTeca — script condiviso (header, lista d'ordine, home)
   ===================================================================== */
(function () {
  "use strict";

  const C = window.CATALOGO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const eur = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
  const fmt = (n) => eur.format(Math.round(n * 100) / 100);
  const fmtL = (f) => String(f).replace(".", ",") + " l";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls) => `<svg class="icon ${cls || ""}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const byId = Object.fromEntries(C.items.map((i) => [i.id, i]));
  const catColor = (id) => (C.cat[id] || {}).colore || "#5C1022";
  const isBottle = (it) => it.categoria !== "bagbox" && it.categoria !== "olio";
  const WA = C.contatti.whatsapp;
  const RITIRO = "Ritiro su appuntamento a Calolziocorte";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Illustrazioni ---------------- */
  let uidN = 0;
  function artSVG(cat, color) {
    const uid = "art" + ++uidN;
    let shape, stem = "M32 49V84M21 86H43", extra = "";
    switch (cat) {
      case "bollicine":
        shape = "M23 6H41C41.5 22 41 35 38 43C36.5 47.5 34.5 50 32 50C29.5 50 27.5 47.5 26 43C23 35 22.5 22 23 6Z";
        stem = "M32 50V84M22 86H42";
        extra = '<circle class="bubble" cx="29" cy="42" r="1.4" fill="#fff"/><circle class="bubble" cx="34.5" cy="45" r="1.1" fill="#fff"/><circle class="bubble" cx="31.5" cy="38" r="1" fill="#fff"/>';
        break;
      case "passiti":
        shape = "M18 22H46C46.5 34 44 41.5 38 45C36 46.3 34 47 32 47C30 47 28 46.3 26 45C20 41.5 17.5 34 18 22Z";
        stem = "M32 47V84M22 86H42";
        break;
      case "bagbox":
        shape = "M10 24H54V84H10Z";
        stem = "M25 24V16H39V24M44 84V90H50";
        break;
      case "olio":
        shape = "M28 6H36V16C36 21 46 26 46 40V80C46 83 44 85 41 85H23C20 85 18 83 18 80V40C18 26 28 21 28 16Z";
        stem = "";
        break;
      default:
        shape = "M13 8H51C52 25 49 38 41.5 45C38.8 47.6 35.5 49 32 49C28.5 49 25.2 47.6 22.5 45C15 38 12 25 13 8Z";
    }
    return `<svg class="cat-card__art" viewBox="0 0 64 92" aria-hidden="true">
      <defs><clipPath id="${uid}"><path d="${shape}"/></clipPath></defs>
      <g clip-path="url(#${uid})"><path class="fill" d="M-4 30C8 26 20 33 32 29C44 25 54 32 68 28V100H-4Z" fill="${color}"/>${extra}</g>
      <path d="${shape}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      ${stem ? `<path d="${stem}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
    </svg>`;
  }

  const GLASS = { bollicine: "#26331F", bianchi: "#7E8A40", rosati: "#E0A296", rossi: "#241013", alternativi: "#8F5A1E", passiti: "#4F240C", bagbox: "#241013", olio: "#46521C" };
  const FOIL = { bollicine: "#C9A65A", bianchi: "#D9C27A", rosati: "#B9505E", rossi: "#7A1530", alternativi: "#D9822F", passiti: "#A9621C", bagbox: "#7A1530", olio: "#8E9A3B" };
  function bottleSVG(it) {
    const uid = "bt" + ++uidN;
    const g = GLASS[it.categoria] || "#241013", f = FOIL[it.categoria] || "#7A1530";
    const body = it.categoria === "bollicine"
      ? "M30 4H44V46C44 72 64 80 64 106V218C64 223 60 226 55 226H19C14 226 10 223 10 218V106C10 80 30 72 30 46Z"
      : "M29 4H45V60C45 72 64 78 64 100V218C64 223 60 226 55 226H19C14 226 10 223 10 218V100C10 78 29 72 29 60Z";
    const short = (it.cantina || "").replace(/^(Azienda Agricola|Tenuta|Poderi|Cascina|Corte|La)\s+/i, "").split(" ")[0];
    return `<svg class="wine-card__bottle" viewBox="0 0 74 230" aria-hidden="true">
      <defs><clipPath id="${uid}"><path d="${body}"/></clipPath>
      <linearGradient id="${uid}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".22" stop-color="#fff" stop-opacity=".22"/><stop offset=".34" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
      <path d="${body}" fill="${g}"/>
      <g clip-path="url(#${uid})">
        <rect x="0" y="0" width="74" height="${it.categoria === "bollicine" ? 64 : 52}" fill="${f}"/>
        <rect x="0" y="${it.categoria === "bollicine" ? 64 : 52}" width="74" height="2" fill="#000" opacity=".25"/>
        <rect x="14" y="128" width="46" height="66" rx="3" fill="#F6F1E9"/>
        <rect x="22" y="138" width="30" height="1.4" fill="${f}"/>
        <text x="37" y="160" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="10" fill="#1F1417">${esc(short)}</text>
        <text x="37" y="178" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="11" fill="${f === "#D9C27A" ? "#7A1530" : f}">${it.annata || ""}</text>
        <rect x="22" y="186" width="30" height="1" fill="#1F1417" opacity=".3"/>
        <rect x="0" y="0" width="74" height="230" fill="url(#${uid}g)"/>
      </g>
    </svg>`;
  }

  /* ---------------- Buoni regalo ---------------- */
  const GIFT = Object.assign({ importi: [25, 50, 75, 100, 150], minimo: 20, massimo: 500, validitaMesi: 12 }, C.buoni || {});
  const GIFT_THEMES = [
    { id: "barolo", nome: "Barolo", nota: "Granato e oro" },
    { id: "franciacorta", nome: "Franciacorta", nota: "Avorio e oro" },
    { id: "rosato", nome: "Rosé", nota: "Cipria e granato" },
    { id: "notte", nome: "Notte", nota: "Nero e oro" }
  ];
  const CODE_RE = /^EBT-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
  const dateFmt = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" });
  const normCode = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9-]/g, "");
  function newGiftCode() {
    const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = new Uint32Array(8);
    (window.crypto || window.msCrypto).getRandomValues(r);
    const s = Array.from(r, (n) => A[n % A.length]).join("");
    return `EBT-${s.slice(0, 4)}-${s.slice(4)}`;
  }
  function addMonths(d, m) { const x = new Date(d); const day = x.getDate(); x.setMonth(x.getMonth() + m); if (x.getDate() < day) x.setDate(0); return x; }
  const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parseDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const giftNum = (n) => String(Math.round(Number(n) || 0));
  const giftTheme = (id) => (GIFT_THEMES.some((t) => t.id === id) ? id : "barolo");

  // Card del buono (fronte). opts.placeholder mostra i suggerimenti dei campi vuoti nel configuratore.
  function voucherHTML(v, o) {
    o = o || {};
    const per = String(v.per || "").trim(), da = String(v.da || "").trim(), ded = String(v.dedica || "").trim();
    const scad = v.scadenza instanceof Date ? v.scadenza : parseDay(v.scadenza) || addMonths(new Date(), GIFT.validitaMesi);
    const toLine = per ? esc(per) : (o.placeholder ? '<i class="voucher__ph">nome di chi lo riceve</i>' : "te");
    return `<div class="voucher voucher--${giftTheme(v.tema)}${o.cls ? " " + o.cls : ""}"${o.label ? ` role="img" aria-label="${esc(o.label)}"` : ""}>
      <div class="voucher__inner">
        <svg class="voucher__deco" viewBox="0 0 160 100" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
          <path d="M98 112V58a31 31 0 0 1 62 0v54"/><path d="M90 112V58a39 39 0 0 1 78 0v54"/><path d="M82 112V58a47 47 0 0 1 94 0v54"/><path d="M74 112V58a55 55 0 0 1 110 0v54"/>
        </svg>
        <div class="voucher__main">
          <div class="voucher__brand"><svg class="voucher__mark" aria-hidden="true"><use href="#logo-mark"/></svg><span>Eno<b>Biancu</b>Teca</span></div>
          <div class="voucher__dedication">
            <p class="voucher__to"><span>Per</span> ${toLine}</p>
            ${ded ? `<p class="voucher__msg">“${esc(ded)}”</p>` : (o.placeholder ? '<p class="voucher__msg voucher__ph">La tua dedica apparirà qui</p>' : "")}
            ${da ? `<p class="voucher__from">con affetto, ${esc(da)}</p>` : ""}
          </div>
          <div class="voucher__meta">
            <span><small>Codice</small><b class="voucher__code">${esc(v.codice || "EBT-••••-••••")}</b></span>
            <span><small>Valido fino al</small><b>${dateFmt.format(scad)}</b></span>
          </div>
        </div>
        <div class="voucher__arch">
          <span class="voucher__kind">Buono regalo</span>
          <span class="voucher__amount" data-len="${giftNum(v.importo).length}"><span>${giftNum(v.importo)}</span><small>€</small></span>
          <span class="voucher__note">su tutta la carta</span>
        </div>
      </div>
    </div>`;
  }
  // Retro del buono: la "busta" chiusa con il sigillo, usata nella pagina del destinatario.
  function voucherBackHTML(v) {
    const per = String(v.per || "").trim();
    return `<div class="voucher voucher--${giftTheme(v.tema)} voucher--back">
      <div class="voucher__inner">
        <svg class="voucher__deco" viewBox="0 0 160 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M49 112V58a31 31 0 0 1 62 0v54"/><path d="M41 112V58a39 39 0 0 1 78 0v54"/><path d="M33 112V58a47 47 0 0 1 94 0v54"/><path d="M25 112V58a55 55 0 0 1 110 0v54"/>
        </svg>
        <div class="voucher__seal"><svg aria-hidden="true"><use href="#logo-mark"/></svg></div>
        <p class="voucher__back-to">${per ? `Per ${esc(per)}` : "Un regalo per te"}</p>
        <p class="voucher__back-hint">Tocca per aprire</p>
      </div>
    </div>`;
  }
  // Link digitale del buono: i dati viaggiano nell'indirizzo, codificati in base64url.
  function giftEncode(v) {
    const o = { i: Math.round(v.importo), t: giftTheme(v.tema), p: v.per || "", d: v.da || "", m: v.dedica || "", c: v.codice, s: v.scadenza instanceof Date ? isoDay(v.scadenza) : v.scadenza };
    const bytes = new TextEncoder().encode(JSON.stringify(o));
    let bin = ""; bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function giftDecode(s) {
    try {
      const bin = atob(String(s).replace(/-/g, "+").replace(/_/g, "/"));
      const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
      const importo = Math.round(Number(o.i));
      const codice = normCode(o.c);
      if (!(importo >= 1 && importo <= 10000) || !CODE_RE.test(codice)) return null;
      const clip = (x, n) => String(x == null ? "" : x).replace(/\s+/g, " ").trim().slice(0, n);
      return { importo, tema: giftTheme(o.t), per: clip(o.p, 40), da: clip(o.d, 40), dedica: clip(o.m, 160), codice, scadenza: parseDay(o.s) || addMonths(new Date(), GIFT.validitaMesi) };
    } catch (e) { return null; }
  }

  /* ---------------- Lista d'ordine (store) ---------------- */
  const KEY = "ebt-lista-v1";
  const store = {
    items: {},
    // buono: codice inserito; buonoRif/buonoImporto: buono aperto dal link digitale, di cui si conosce l'importo
    meta: { nome: "", modalita: "Consegna a domicilio", zona: "", note: "", primo: false, buono: "", buonoRif: "", buonoImporto: 0 },
    subs: [],
    load() {
      try {
        const d = JSON.parse(localStorage.getItem(KEY) || "{}");
        this.items = d.items || {};
        Object.assign(this.meta, d.meta || {});
      } catch (e) { /* storage non disponibile */ }
      Object.keys(this.items).forEach((id) => { if (!byId[id]) delete this.items[id]; });
    },
    save() { try { localStorage.setItem(KEY, JSON.stringify({ items: this.items, meta: this.meta })); } catch (e) { /* ignore */ } },
    get(id) { return this.items[id] || 0; },
    set(id, q) {
      q = Math.max(0, Math.min(999, q | 0));
      if (q) this.items[id] = q; else delete this.items[id];
      this.save(); this.emit(id);
    },
    add(id, d) { this.set(id, this.get(id) + d); },
    clear() { this.items = {}; this.save(); this.emit(null); },
    count() { return Object.values(this.items).reduce((a, b) => a + b, 0); },
    lines() {
      return Object.entries(this.items).map(([id, q]) => {
        const it = byId[id];
        const six = !!(it.prezzo6 && q >= 6);
        const unit = six ? it.prezzo6 : it.prezzo;
        return { it, q, six, unit, total: unit * q };
      });
    },
    totals() {
      const sub = this.lines().reduce((a, l) => a + l.total, 0);
      const disc = this.meta.primo ? Math.round(sub * 15) / 100 : 0;
      const code = normCode(this.meta.buono);
      const gift = code && code === this.meta.buonoRif && this.meta.buonoImporto > 0 ? Math.min(this.meta.buonoImporto, sub - disc) : 0;
      return { sub, disc, gift, code, tot: sub - disc - gift };
    },
    on(fn) { this.subs.push(fn); },
    emit(id) { this.subs.forEach((f) => f(id)); }
  };
  store.load();

  function actionHTML(id) {
    const q = store.get(id);
    const it = byId[id];
    const label = esc((it.nome + " " + (it.dettaglio || "")).replace(/[“”]/g, "").trim());
    if (!q) return `<button class="add-btn" type="button" data-add="${id}" aria-label="Aggiungi ${label} alla lista">${icon("plus")}Aggiungi</button>`;
    return `<div class="stepper" role="group" aria-label="Quantità di ${label}">
      <button type="button" data-dec="${id}" aria-label="Togli una bottiglia">${icon("minus")}</button>
      <output aria-live="polite">${q}</output>
      <button type="button" data-inc="${id}" aria-label="Aggiungi una bottiglia">${icon("plus")}</button>
    </div>`;
  }

  /* ---------------- Toast ---------------- */
  let toastEl, toastT;
  function toast(msg, actionLabel, action) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = `<span>${msg}</span>${actionLabel ? `<button type="button">${actionLabel}</button>` : ""}`;
    if (actionLabel) toastEl.querySelector("button").onclick = () => { hideToast(); action(); };
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));
    clearTimeout(toastT); toastT = setTimeout(hideToast, 3200);
  }
  function hideToast() { toastEl && toastEl.classList.remove("is-visible"); }

  /* ---------------- Drawer ---------------- */
  const drawerWrap = document.createElement("div");
  drawerWrap.innerHTML = `
    <div class="scrim" data-close-list></div>
    <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" aria-hidden="true" tabindex="-1">
      <div class="drawer__head">
        <div><h2 id="drawer-title">La tua lista</h2><p data-drawer-sub></p></div>
        <button class="icon-btn" type="button" data-close-list aria-label="Chiudi la lista">${icon("close")}</button>
      </div>
      <div class="drawer__body">
        <div data-lines></div>
        <div class="drawer__empty" data-empty>
          ${artSVG("rossi", "#7A1530").replace('class="cat-card__art"', 'class="glass"')}
          <h3>La tua lista è vuota</h3>
          <p>Aggiungi le bottiglie dalla carta: poi la invii a Stefano con un tocco, su WhatsApp o via email.</p>
          <a class="btn" href="vini.html" data-goto-carta>Sfoglia la carta ${icon("arrow")}</a>
        </div>
        <form class="drawer__form" data-form onsubmit="return false">
          <label class="check"><input type="checkbox" name="primo"> È il mio primo ordine (−15%)</label>
          <div class="field"><label for="dr-nome">Nome e cognome</label><input id="dr-nome" name="nome" autocomplete="name"></div>
          <div class="field"><label for="dr-mod">Come vuoi ricevere il vino?</label>
            <select id="dr-mod" name="modalita">
              <option>Consegna a domicilio</option>
              <option>${RITIRO}</option>
              <option>Spedizione in Italia</option>
            </select>
          </div>
          <div class="field" data-zona><label for="dr-zona">Comune / indirizzo di consegna</label><input id="dr-zona" name="zona" autocomplete="street-address"></div>
          <div class="field"><label for="dr-buono">Hai un buono regalo? <span class="muted">(facoltativo)</span></label><input id="dr-buono" name="buono" placeholder="EBT-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16"></div>
          <div class="field"><label for="dr-note">Note (facoltative)</label><textarea id="dr-note" name="note" placeholder="Un regalo, una preferenza di giorno e orario…"></textarea></div>
        </form>
      </div>
      <div class="drawer__foot" data-foot>
        <div class="totals" data-totals></div>
        <button class="btn btn--wa btn--block" type="button" data-send="wa">${icon("wa", "icon--fill")} Invia l’ordine su WhatsApp</button>
        <button class="btn btn--ghost btn--block" type="button" data-send="mail">${icon("mail")} Invia per email</button>
        <p class="fine">Totale indicativo. Disponibilità, annate e costo di eventuale consegna oltre 15 km vengono confermati da Stefano prima della consegna. <button type="button" class="line-item__rm" data-clear>Svuota la lista</button></p>
      </div>
    </aside>`;
  document.body.appendChild(drawerWrap);

  const drawer = $(".drawer", drawerWrap);
  const scrim = $(".scrim", drawerWrap);
  const form = $("[data-form]", drawer);
  let lastFocus = null;

  // sincronizza il form con i dati salvati
  form.primo.checked = !!store.meta.primo;
  form.nome.value = store.meta.nome || "";
  form.modalita.value = store.meta.modalita || "Consegna a domicilio";
  form.zona.value = store.meta.zona || "";
  form.note.value = store.meta.note || "";
  form.buono.value = store.meta.buono || "";
  const syncZona = () => { $("[data-zona]", form).hidden = form.modalita.value === RITIRO; };
  syncZona();
  form.addEventListener("input", (e) => {
    const t = e.target;
    if (t.name === "buono") {
      const v = normCode(t.value);
      if (v !== t.value) { const p = t.selectionStart; t.value = v; try { t.setSelectionRange(p, p); } catch (err) { /* ignore */ } }
    }
    store.meta[t.name] = t.type === "checkbox" ? t.checked : t.value;
    store.save();
    if (t.name === "modalita") syncZona();
    if (t.name === "primo" || t.name === "buono") { renderTotals(); renderCounts(); }
  });
  form.addEventListener("change", (e) => { if (e.target.name === "modalita") { store.meta.modalita = e.target.value; store.save(); syncZona(); } });

  function renderDrawer() {
    const lines = store.lines();
    const n = store.count();
    $("[data-drawer-sub]", drawer).textContent = n ? `${n} ${n === 1 ? "bottiglia" : "bottiglie"} · ${lines.length} ${lines.length === 1 ? "etichetta" : "etichette"}` : "Nessuna bottiglia, per ora";
    $("[data-empty]", drawer).hidden = !!n;
    form.hidden = !n;
    $("[data-foot]", drawer).hidden = !n;
    $("[data-lines]", drawer).innerHTML = lines.map(({ it, q, six, unit, total }) => {
      const metaBits = [it.dettaglio, it.cantina, it.annata, fmtL(it.formato)].filter(Boolean).map(esc).join(" · ");
      const unitTxt = it.prezzoLitro ? `${fmt(unit)} cad. (${fmt(it.prezzoLitro)}/l)` : `${fmt(unit)} cad.${six ? " <b>· prezzo da 6</b>" : ""}`;
      let hint = "";
      if (it.prezzo6 && q < 6 && q >= 2) {
        const miss = 6 - q;
        hint = `<p class="hint-six">Aggiungine ${miss} e le paghi ${fmt(it.prezzo6)} l’una: risparmi ${fmt((it.prezzo - it.prezzo6) * 6)}.</p>`;
      }
      return `<div class="line-item" style="--c:${catColor(it.categoria)}">
        <i class="line-item__dot"></i>
        <div><div class="line-item__name">${esc(it.nome)}</div><div class="line-item__meta">${metaBits}</div></div>
        <div class="line-item__total">${fmt(total)}</div>
        <div class="line-item__row">
          <div class="stepper stepper--light" role="group" aria-label="Quantità">
            <button type="button" data-dec="${it.id}" aria-label="Togli una">${icon("minus")}</button><output>${q}</output><button type="button" data-inc="${it.id}" aria-label="Aggiungi una">${icon("plus")}</button>
          </div>
          <span class="line-item__unit">${unitTxt}</span>
          <button type="button" class="line-item__rm" data-rm="${it.id}">Rimuovi</button>
        </div>
        ${hint}
      </div>`;
    }).join("");
    renderTotals();
  }
  // Collega alla lista un buono ricevuto (codice + importo noto): verrà scalato dal totale indicativo.
  function useGift(code, importo) {
    store.meta.buono = store.meta.buonoRif = normCode(code);
    store.meta.buonoImporto = Math.max(0, Number(importo) || 0);
    store.save();
    form.buono.value = store.meta.buono;
    renderTotals(); renderCounts();
  }
  function renderTotals() {
    const t = store.totals();
    const giftLine = t.gift
      ? `<div class="disc"><span>Buono regalo ${esc(t.code)} <small>(verifica Stefano)</small></span><span>−${fmt(t.gift)}</span></div>`
      : (t.code && CODE_RE.test(t.code) ? `<div class="gift-note"><span>Buono regalo ${esc(t.code)}</span><span>scalato da Stefano</span></div>` : "");
    $("[data-totals]", drawer).innerHTML = `
      <div><span>Subtotale</span><span>${fmt(t.sub)}</span></div>
      ${store.meta.primo ? `<div class="disc"><span>Sconto primo ordine −15%</span><span>−${fmt(t.disc)}</span></div>` : ""}
      ${giftLine}
      <div class="grand"><span>${t.gift ? "Da pagare (indicativo)" : "Totale indicativo"}</span><span>${fmt(t.tot)}</span></div>`;
  }

  function openList() {
    lastFocus = document.activeElement;
    hideToast();
    renderDrawer();
    drawer.classList.add("is-open"); scrim.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => drawer.focus(), 60);
  }
  function closeList() {
    drawer.classList.remove("is-open"); scrim.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function orderText() {
    const m = store.meta, t = store.totals();
    let s = "Ciao Stefano! Vorrei ordinare dalla carta EnoBiancuTeca:\n\n";
    store.lines().forEach(({ it, q, six, unit, total }) => {
      const name = [it.nome, it.dettaglio].filter(Boolean).join(" – ");
      s += `• ${q} × ${name}${it.annata ? " " + it.annata : ""} (${fmtL(it.formato)}) – ${it.cantina}\n   ${fmt(unit)} cad.${six ? " (prezzo da 6)" : ""} = ${fmt(total)}\n`;
    });
    s += `\nTotale indicativo: ${fmt(t.sub)}`;
    if (m.primo) s += `\nPrimo ordine, sconto 15%: −${fmt(t.disc)} → ${fmt(t.sub - t.disc)}`;
    if (t.gift) s += `\nBuono regalo ${t.code}: −${fmt(t.gift)} → da pagare ${fmt(t.tot)}`;
    else if (t.code) s += `\nVorrei usare il buono regalo ${t.code}`;
    s += `\n\nModalità: ${m.modalita}`;
    if (m.zona && m.modalita !== RITIRO) s += `\nComune / indirizzo: ${m.zona}`;
    if (m.nome) s += `\nNome: ${m.nome}`;
    if (m.note) s += `\nNote: ${m.note}`;
    return s + "\n\nGrazie!";
  }
  function send(via, text, subject) {
    if (via === "wa") window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else location.href = `mailto:${C.contatti.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }

  /* ---------------- Contatori header / barra mobile ---------------- */
  const listBar = document.createElement("button");
  listBar.type = "button"; listBar.className = "list-bar"; listBar.setAttribute("data-open-list", "");
  document.body.appendChild(listBar);
  function renderCounts(changedId) {
    const n = store.count(), t = store.totals();
    $$("[data-list-count]").forEach((el) => { el.textContent = n; el.dataset.empty = String(!n); });
    if (changedId !== undefined) $$(".list-btn").forEach((b) => { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
    listBar.innerHTML = `<span class="list-bar__txt"><strong>${n} ${n === 1 ? "bottiglia" : "bottiglie"}</strong><small>Totale indicativo ${fmt(t.tot)}</small></span><span class="btn btn--light btn--sm">La tua lista ${icon("arrow")}</span>`;
    listBar.classList.toggle("is-visible", n > 0);
    document.body.classList.toggle("has-list", n > 0);
  }
  renderCounts();

  store.on((id) => {
    renderCounts(id);
    if (drawer.classList.contains("is-open")) renderDrawer();
    $$("[data-act]").forEach((el) => { if (id == null || el.dataset.act === id) el.innerHTML = actionHTML(el.dataset.act); });
  });

  /* ---------------- Eventi globali ---------------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm],[data-open-list],[data-close-list],[data-send],[data-clear],[data-goto-carta]");
    if (!t) return;
    if (t.dataset.add) {
      store.add(t.dataset.add, 1);
      const it = byId[t.dataset.add];
      toast(`<b>${esc(it.nome)}</b> aggiunto alla lista`, "Vedi lista", openList);
      const next = document.querySelector(`[data-act="${t.dataset.add}"] [data-inc]`);
      if (next && t.closest("[data-act]")) next.focus();
    } else if (t.dataset.inc) store.add(t.dataset.inc, 1);
    else if (t.dataset.dec) store.add(t.dataset.dec, -1);
    else if (t.dataset.rm) store.set(t.dataset.rm, 0);
    else if (t.hasAttribute("data-open-list")) openList();
    else if (t.hasAttribute("data-close-list")) closeList();
    else if (t.dataset.send) send(t.dataset.send, orderText(), "Ordine dalla carta EnoBiancuTeca" + (store.meta.nome ? " – " + store.meta.nome : ""));
    else if (t.hasAttribute("data-clear")) {
      const backup = Object.assign({}, store.items);
      store.clear();
      toast("Lista svuotata", "Annulla", () => { store.items = backup; store.save(); store.emit(null); });
    } else if (t.hasAttribute("data-goto-carta") && document.body.dataset.page === "vini") { e.preventDefault(); closeList(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (drawer.classList.contains("is-open")) closeList(); closeMenu(); }
    if (e.key === "Tab" && drawer.classList.contains("is-open")) trapFocus(e, drawer);
  });
  function trapFocus(e, root) {
    const f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', root).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------- Header & menu ---------------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("is-solid", window.scrollY > 24);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  const menu = $("#mobile-menu");
  const menuBtn = $("[data-menu-open]");
  function openMenu() { if (!menu) return; menu.classList.add("is-open"); menuBtn.setAttribute("aria-expanded", "true"); document.documentElement.style.overflow = "hidden"; setTimeout(() => $("[data-menu-close]", menu).focus(), 50); }
  function closeMenu() { if (!menu || !menu.classList.contains("is-open")) return; menu.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; menuBtn.focus(); }
  menuBtn && menuBtn.addEventListener("click", openMenu);
  menu && $("[data-menu-close]", menu).addEventListener("click", closeMenu);
  menu && $$("nav a", menu).forEach((a) => a.addEventListener("click", () => { menu.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; }));

  /* ---------------- Reveal on scroll ---------------- */
  const io = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  function reveal(root) { $$("[data-reveal]:not(.is-in)", root || document).forEach((el) => (io ? io.observe(el) : el.classList.add("is-in"))); }

  /* ---------------- Age gate ---------------- */
  (function ageGate() {
    let ok = false;
    try { ok = localStorage.getItem("ebt-age") === "ok"; } catch (e) { /* ignore */ }
    if (ok || new URLSearchParams(location.search).has("demo")) return;
    const el = document.createElement("div");
    el.className = "age-gate"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "age-title");
    el.innerHTML = `<div class="age-gate__box">
      <svg class="brand__mark" aria-hidden="true"><use href="#logo-mark"/></svg>
      <span class="brand__word">Eno<b>Biancu</b>Teca</span>
      <h2 id="age-title">Benvenuto. Hai almeno 18 anni?</h2>
      <p>Per visitare il sito devi avere l’età legale per il consumo di bevande alcoliche.</p>
      <div class="age-gate__actions"><button class="btn btn--light" type="button" data-age="yes">Sì, entra</button><button class="btn btn--ghost" type="button" data-age="no">No</button></div>
      <p class="age-gate__no">Ci dispiace: torna a trovarci quando sarai maggiorenne.</p>
    </div>`;
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => $("[data-age=yes]", el).focus(), 60);
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-age]"); if (!b) return;
      if (b.dataset.age === "yes") {
        try { localStorage.setItem("ebt-age", "ok"); } catch (err) { /* ignore */ }
        el.classList.add("is-hidden"); document.documentElement.style.overflow = "";
        setTimeout(() => el.remove(), 700);
      } else { $(".age-gate__no", el).style.display = "block"; }
    });
  })();

  /* ---------------- HOME ---------------- */
  function renderHome() {
    const bottles = C.items.filter(isBottle);
    const stat = { vini: bottles.length, cantine: C.cantine.length, regioni: new Set(C.items.map((i) => i.regione)).size };
    $$("[data-stat]").forEach((el) => { if (stat[el.dataset.stat]) el.textContent = stat[el.dataset.stat]; });

    const grid = $("#cat-grid");
    if (grid) {
      grid.innerHTML = C.categorie.map((c, i) => {
        const its = C.items.filter((x) => x.categoria === c.id);
        let meta;
        if (c.id === "bagbox") meta = `${its.length} formati · da ${fmt(Math.min(...its.map((x) => x.prezzoLitro)))}/l`;
        else meta = `${its.length} ${c.id === "olio" ? "referenze" : "etichette"} · da ${fmt(Math.min(...its.map((x) => x.prezzo)))}`;
        return `<a class="cat-card" href="vini.html?cat=${c.id}" style="--c:${c.colore};--d:${(i % 4) * 0.06}s" data-reveal>
          ${artSVG(c.id, c.colore)}
          <h3 class="cat-card__name">${esc(c.nome)}</h3>
          <div class="cat-card__meta"><span>${meta}</span>${icon("arrow")}</div>
        </a>`;
      }).join("");
    }

    const rail = $("#rail");
    if (rail) {
      const picks = C.inEvidenza.map(([n, a]) => C.items.find((x) => x.nome === n && x.annata === a && x.formato === 0.75)).filter(Boolean);
      rail.innerHTML = picks.map((it, i) => `
        <article class="wine-card" style="--c:${catColor(it.categoria)};--d:${Math.min(i, 3) * 0.06}s" data-reveal>
          <div class="wine-card__stage">
            <span class="wine-card__year" aria-hidden="true">${it.annata || ""}</span>
            <span class="badge wine-card__tag"><i></i>${esc(C.cat[it.categoria].nome)}</span>
            ${bottleSVG(it)}
          </div>
          <div class="wine-card__body">
            <span class="wine-card__prod">${esc(it.cantina)} · ${esc(it.regione)}</span>
            <h3 class="wine-card__name">${esc(it.nome)}</h3>
            <p class="wine-card__det">${esc([it.dettaglio, it.annata].filter(Boolean).join(" · "))}</p>
            <div class="wine-card__foot">
              <div class="price">${fmt(it.prezzo)}<small>${it.prezzo6 ? `${fmt(it.prezzo6)} cad. da 6` : fmtL(it.formato)}</small></div>
              <div data-act="${it.id}">${actionHTML(it.id)}</div>
            </div>
          </div>
        </article>`).join("");
      $$("[data-rail]").forEach((b) => b.addEventListener("click", () => {
        const card = rail.firstElementChild; if (!card) return;
        rail.scrollBy({ left: Number(b.dataset.rail) * (card.getBoundingClientRect().width + 18), behavior: reduceMotion ? "auto" : "smooth" });
      }));
    }

    const cellars = $("#cellars-list");
    if (cellars) {
      cellars.innerHTML = C.regioni.map((r) => {
        const prods = [...new Set(C.items.filter((x) => x.regione === r).map((x) => x.cantina))];
        if (!prods.length) return "";
        return `<div class="region" data-reveal>
          <h3 class="region__name">${esc(r)}<small>${prods.length} ${prods.length === 1 ? "cantina" : "cantine"}</small></h3>
          <div class="producers">${prods.map((p) => {
            const its = C.items.filter((x) => x.cantina === p && x.regione === r);
            const cats = [...new Set(its.map((x) => C.cat[x.categoria].nome))].join(", ");
            return `<a class="producer" href="vini.html?cantina=${C.slug(p)}"><strong>${esc(p)}</strong><span>${its.length} ${its.length === 1 ? "referenza" : "referenze"} · ${esc(cats)}</span>${icon("arrow")}</a>`;
          }).join("")}</div>
        </div>`;
      }).join("");
    }

    // Buoni regalo: ventaglio di esempio
    const fan = $("#gift-fan");
    if (fan) {
      const scad = addMonths(new Date(), GIFT.validitaMesi);
      const samples = [
        { importo: 100, tema: "notte", per: "Andrea", dedica: "Per la tua cantina, che merita il meglio.", da: "lo studio", codice: "EBT-N7QX-4KDM" },
        { importo: 75, tema: "franciacorta", per: "Elena e Luca", dedica: "Alla vostra nuova casa!", da: "mamma e papà", codice: "EBT-F2HW-8ZRP" },
        { importo: 50, tema: "barolo", per: "Giulia", dedica: "Buon compleanno: stappane una buona.", da: "Marco", codice: "EBT-B9TM-3XQA" }
      ];
      fan.innerHTML = samples.map((s, i) => voucherHTML(Object.assign({ scadenza: scad }, s), { cls: `gift-fan__card gift-fan__card--${i + 1}` })).join("");
    }

    // Form contatti
    const cf = $("#contact-form");
    if (cf) {
      let via = "wa";
      $$("[data-via]", cf).forEach((b) => b.addEventListener("click", () => { via = b.dataset.via; }));
      cf.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!cf.checkValidity()) { cf.reportValidity(); return; }
        const d = new FormData(cf);
        const text = `Ciao Stefano, sono ${d.get("nome")}.\nProfilo: ${d.get("profilo")}\nContatto: ${d.get("contatto")}\n\n${d.get("messaggio")}`;
        send(via, text, `Richiesta dal sito – ${d.get("nome")} (${d.get("profilo")})`);
      });
      $$('[data-preset="horeca"]').forEach((a) => a.addEventListener("click", () => {
        const r = cf.querySelector('input[name="profilo"][value="Ristorante / Wine bar"]'); if (r) r.checked = true;
        if (!cf.messaggio.value) cf.messaggio.value = "Buongiorno Stefano, gestisco un locale e vorrei ricevere il listino dedicato ai professionisti. Il locale è: ";
        setTimeout(() => cf.nome.focus({ preventScroll: true }), 700);
      }));
    }
  }

  /* ---------------- Export per la pagina carta ---------------- */
  window.EBT = {
    C, $, $$, fmt, fmtL, esc, icon, byId, catColor, store, actionHTML, toast, openList, reveal, isBottle, send,
    gift: { GIFT, THEMES: GIFT_THEMES, CODE_RE, dateFmt, normCode, newCode: newGiftCode, addMonths, isoDay, parseDay, num: giftNum, html: voucherHTML, backHTML: voucherBackHTML, encode: giftEncode, decode: giftDecode, use: useGift }
  };

  const footCats = $("#footer-cats");
  if (footCats) footCats.innerHTML = C.categorie.map((c) => `<li><a href="vini.html?cat=${c.id}">${esc(c.nome)}</a></li>`).join("");

  $$("[data-gift-min]").forEach((el) => { el.textContent = GIFT.minimo; });
  $$("[data-gift-max]").forEach((el) => { el.textContent = GIFT.massimo; });
  $$("[data-gift-months]").forEach((el) => { el.textContent = GIFT.validitaMesi; });

  if (document.body.dataset.page === "home") renderHome();
  reveal();
})();
