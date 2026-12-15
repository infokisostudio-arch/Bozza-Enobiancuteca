/* =====================================================================
   EnoBiancuTeca — Buoni regalo
   Configuratore (buoni-regalo.html) e vista di chi riceve il buono
   (buoni-regalo.html?regalo=…). Nessun pagamento online: l'ordine parte
   su WhatsApp o via email e Stefano attiva il codice dopo il pagamento.
   ===================================================================== */
(function () {
  "use strict";
  const E = window.EBT;
  if (!E || !E.gift) return;
  const { $, $$, fmt, esc, toast, C } = E;
  const G = E.gift;
  const KEY = "ebt-buono-v1";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CONSEGNA = {
    digitale: "Digitale (link da inoltrare)",
    stampa: "Lo stampo io (PDF)",
    cartoncino: "Cartoncino in busta regalo, preparato da Stefano"
  };
  const themeName = (id) => (G.THEMES.find((t) => t.id === id) || G.THEMES[0]).nome;
  const baseURL = () => location.href.split(/[?#]/)[0];
  const giftLink = (v) => `${baseURL()}?regalo=${G.encode(v)}`;

  /* ---------------- Stampa di un buono ---------------- */
  function printVoucher(v) {
    const box = $(".voucher-print");
    if (!box) return;
    box.innerHTML = `${G.html(v)}
      <div class="voucher-print__info">
        <strong>Come usare il buono</strong>
        <span>1. Sfoglia la carta su enobiancuteca.it e scegli le bottiglie.</span>
        <span>2. Nella lista d’ordine inserisci il codice <b>${esc(v.codice)}</b>, oppure comunicalo a Stefano.</span>
        <span>3. L’importo viene scalato dal totale. Valido fino al ${G.dateFmt.format(v.scadenza)}, anche in più ordini.</span>
        <span>WhatsApp ${esc(C.contatti.telefono)} · ${esc(C.contatti.email)} · Calolziocorte (LC)</span>
      </div>
      <p class="voucher-print__cut">EnoBiancuTeca · Vini che vale davvero la pena aprire</p>`;
    document.body.classList.add("printing-voucher");
    const done = () => { document.body.classList.remove("printing-voucher"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    setTimeout(() => { window.print(); setTimeout(done, 1000); }, 60);
  }

  /* ---------------- Vista di chi riceve il buono ---------------- */
  const payload = new URLSearchParams(location.search).get("regalo");
  if (payload) {
    const v = G.decode(payload);
    if (v) { giftView(v); return; }
    setTimeout(() => toast("Il link del regalo non è completo: chiedi a chi te l’ha inviato di rimandarlo."), 400);
  }

  function giftView(v) {
    const gv = $("#gift-view");
    $("#builder-view").hidden = true;
    gv.hidden = false;
    document.body.classList.add("is-gift-view");
    document.title = `${v.per ? v.per + ", un" : "Un"} regalo per te — EnoBiancuTeca`;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const expired = v.scadenza < today;
    const scad = G.dateFmt.format(v.scadenza);
    const waText = `Ciao Stefano! Ho ricevuto il buono regalo ${v.codice} da ${G.num(v.importo)} €${v.da ? " da parte di " + v.da : ""}: vorrei usarlo per un ordine.`;
    gv.innerHTML = `
      <div class="wrap">
        <span class="eyebrow">Un regalo per te</span>
        <h1 class="h-1" id="gv-title">${v.per ? `${esc(v.per)}, <em>questo è per te.</em>` : "Hai ricevuto <em>un regalo.</em>"}</h1>
        <p class="lead">${v.da ? `${esc(v.da)} ti ha regalato` : "Ti hanno regalato"} un buono EnoBiancuTeca: scegli tu i vini che vale davvero la pena aprire.</p>
        <div class="gift-stage">
          <span class="gift-glow" aria-hidden="true"></span>
          <div class="gift-flip" role="button" tabindex="0" aria-label="Apri il regalo" aria-expanded="false">
            <div class="gift-flip__card">
              <div class="gift-face gift-face--back">${G.backHTML(v)}</div>
              <div class="gift-face gift-face--front">${G.html(v, { label: `Buono regalo da ${G.num(v.importo)} euro, codice ${v.codice}` })}</div>
            </div>
          </div>
        </div>
        <button class="btn btn--light" type="button" data-gv-open>Apri il regalo</button>
        <div class="gift-after is-pending" data-gv-after aria-hidden="true">
          ${expired ? `<p class="gift-expired">Questo buono risultava valido fino al ${scad}. Scrivi a Stefano: troviamo insieme una soluzione.</p>` : ""}
          <div class="gift-after__facts">
            <span class="chip"><svg class="icon"><use href="#i-gift"/></svg>${esc(G.num(v.importo))} € su tutta la carta</span>
            <span class="chip"><svg class="icon"><use href="#i-calendar"/></svg><span>${expired ? "Scaduto il" : "Valido fino al"} ${scad}</span></span>
            <span class="chip"><svg class="icon"><use href="#i-check"/></svg>Anche in più ordini</span>
          </div>
          <div class="gift-after__ctas">
            <a class="btn btn--light" href="vini.html" data-gv-use>Scegli i tuoi vini <svg class="icon"><use href="#i-arrow"/></svg></a>
            <a class="btn btn--wa" href="https://wa.me/${C.contatti.whatsapp}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener"><svg class="icon icon--fill"><use href="#i-wa"/></svg> Scrivi a Stefano</a>
            <button class="btn btn--ghost" type="button" data-gv-print><svg class="icon"><use href="#i-print"/></svg> Stampa</button>
          </div>
          <div class="gift-how">
            <div><b>01</b><h3>Sfoglia la carta</h3><p>Oltre cento etichette da dodici cantine, dalle bollicine ai passiti.</p></div>
            <div><b>02</b><h3>Componi la tua lista</h3><p>Il codice del buono è già inserito: l’importo si scala dal totale.</p></div>
            <div><b>03</b><h3>Invia a Stefano</h3><p>Su WhatsApp o via email. Lui verifica il codice e ti consegna i vini.</p></div>
          </div>
          <p class="gift-view__more">Vuoi fare anche tu un regalo così? <a href="${esc(baseURL())}">Crea un buono</a></p>
        </div>
      </div>`;

    const stage = $(".gift-stage", gv), flip = $(".gift-flip", gv), after = $("[data-gv-after]", gv), openBtn = $("[data-gv-open]", gv);
    function open() {
      if (flip.classList.contains("is-open")) return;
      flip.classList.add("is-open"); stage.classList.add("is-open");
      flip.setAttribute("aria-expanded", "true"); flip.setAttribute("aria-label", "Buono regalo aperto");
      openBtn.hidden = true;
      setTimeout(() => { after.classList.remove("is-pending"); after.removeAttribute("aria-hidden"); }, reduceMotion ? 0 : 650);
    }
    flip.addEventListener("click", open);
    flip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    openBtn.addEventListener("click", open);
    $("[data-gv-use]", gv).addEventListener("click", () => { G.use(v.codice, v.importo); });
    $("[data-gv-print]", gv).addEventListener("click", () => printVoucher(v));
  }

  /* ---------------- Configuratore ---------------- */
  const form = $("#gift-form");
  if (!form) return;
  const preview = $("#gift-preview");
  const amountsEl = $("#amounts");
  const otherWrap = $("[data-other]", form);
  const errEl = $("[data-amount-error]", form);

  const fresh = () => ({ sel: String(G.GIFT.importi[1] || G.GIFT.importi[0]), altro: "", tema: "barolo", per: "", da: "", dedica: "", consegna: "digitale", codice: G.newCode(), creato: G.isoDay(new Date()) });
  let st = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && G.CODE_RE.test(saved.codice || "")) st = Object.assign(st, saved);
  } catch (e) { /* storage non disponibile */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } };

  amountsEl.innerHTML = G.GIFT.importi.map((n) => `<label><input type="radio" name="sel" value="${n}"><span>${n} €</span></label>`).join("") +
    `<label class="amounts__other"><input type="radio" name="sel" value="altro"><span>Altro importo</span></label>`;
  $("#themes").innerHTML = G.THEMES.map((t) => `<label class="theme-opt theme-opt--${t.id}"><input type="radio" name="tema" value="${t.id}"><span class="theme-opt__sw" aria-hidden="true"></span><strong>${esc(t.nome)}</strong><small>${esc(t.nota)}</small></label>`).join("");
  form.altro.min = G.GIFT.minimo; form.altro.max = G.GIFT.massimo;

  function importo() { return st.sel === "altro" ? Number(st.altro) : Number(st.sel); }
  function amountError() {
    const n = importo();
    if (st.sel !== "altro") return "";
    if (st.altro === "" || !Number.isFinite(n)) return "Scrivi l’importo che vuoi regalare.";
    if (!Number.isInteger(n)) return "Scegli un importo in euro senza centesimi.";
    if (n < G.GIFT.minimo) return `L’importo minimo è ${G.GIFT.minimo} €.`;
    if (n > G.GIFT.massimo) return `Per importi oltre ${G.GIFT.massimo} € scrivi direttamente a Stefano.`;
    return "";
  }
  function voucher() {
    const n = importo();
    const ok = !amountError();
    return {
      importo: ok ? n : (st.sel === "altro" ? Math.max(G.GIFT.minimo, Math.min(G.GIFT.massimo, Math.round(n) || G.GIFT.minimo)) : n),
      tema: st.tema, per: st.per.trim(), da: st.da.trim(), dedica: st.dedica.trim(), codice: st.codice,
      scadenza: G.addMonths(G.parseDay(st.creato) || new Date(), G.GIFT.validitaMesi)
    };
  }

  function syncForm() {
    const r = $(`input[name="sel"][value="${st.sel}"]`, form) || $('input[name="sel"]', form);
    r.checked = true; st.sel = r.value;
    const t = $(`input[name="tema"][value="${st.tema}"]`, form) || $('input[name="tema"]', form);
    t.checked = true; st.tema = t.value;
    const c = $(`input[name="consegna"][value="${st.consegna}"]`, form) || $('input[name="consegna"]', form);
    c.checked = true; st.consegna = c.value;
    form.altro.value = st.altro; form.per.value = st.per; form.da.value = st.da; form.dedica.value = st.dedica;
  }

  let lastAmount = null;
  function render(showError) {
    const v = voucher();
    otherWrap.hidden = st.sel !== "altro";
    const err = amountError();
    errEl.textContent = err;
    errEl.hidden = !(err && showError);
    form.altro.setAttribute("aria-invalid", String(!!(err && showError)));
    preview.innerHTML = G.html(v, { placeholder: true, label: `Anteprima: buono regalo da ${G.num(v.importo)} euro, stile ${themeName(v.tema)}` });
    if (lastAmount !== null && lastAmount !== v.importo) { const a = $(".voucher__amount", preview); if (a && !reduceMotion) a.classList.add("is-bump"); }
    lastAmount = v.importo;
    $("[data-sum]").textContent = fmt(v.importo);
    $("[data-code]").textContent = v.codice;
    $("[data-counter]").textContent = `${st.dedica.length} / 140`;
    $("[data-gift-peek]").href = giftLink(v);
    $("[data-after-text]").textContent = st.consegna === "cartoncino"
      ? "Al cartoncino pensa Stefano. Se vuoi, puoi anche inviare subito il regalo in digitale."
      : st.consegna === "stampa" ? "Stampalo o salvalo in PDF. Puoi anche inviarlo in digitale." : "Inoltra il link a chi lo riceve: si apre come un regalo da scartare.";
  }

  form.addEventListener("input", (e) => {
    const t = e.target;
    if (!(t.name in st)) return;
    st[t.name] = t.value;
    if (t.name === "sel" && t.value === "altro") setTimeout(() => form.altro.focus(), 30);
    // l'errore sull'importo compare quando si conferma il campo, e sparisce appena il valore torna valido
    save(); render(t.name === "altro" && !errEl.hidden);
  });
  form.addEventListener("change", (e) => { if (e.target.name in st) { st[e.target.name] = e.target.value; save(); render(e.target.name === "altro"); } });
  form.addEventListener("submit", (e) => e.preventDefault());
  $$("[data-suggest]", form).forEach((b) => b.addEventListener("click", () => {
    st.dedica = b.textContent.trim(); form.dedica.value = st.dedica; save(); render();
  }));

  function checkAmount() {
    const err = amountError();
    if (!err) return true;
    render(true);
    form.altro.focus();
    toast(err);
    return false;
  }

  function orderText(v) {
    let s = "Ciao Stefano! Vorrei acquistare un buono regalo EnoBiancuTeca:\n\n";
    s += `• Importo: ${fmt(v.importo)}\n• Codice: ${v.codice}\n`;
    if (v.per) s += `• Per: ${v.per}\n`;
    if (v.da) s += `• Da parte di: ${v.da}\n`;
    if (v.dedica) s += `• Dedica: “${v.dedica}”\n`;
    s += `• Stile: ${themeName(v.tema)}\n• Consegna: ${CONSEGNA[st.consegna]}\n`;
    s += `• Valido fino al: ${G.dateFmt.format(v.scadenza)}\n`;
    return s + "\nMi dici come preferisci per il pagamento? Grazie!";
  }

  $$("[data-gift-send]").forEach((b) => b.addEventListener("click", () => {
    if (!checkAmount()) return;
    const v = voucher();
    E.send(b.dataset.giftSend, orderText(v), `Buono regalo da ${fmt(v.importo)} – ${v.codice}`);
  }));

  $("[data-gift-share]").addEventListener("click", async () => {
    if (!checkAmount()) return;
    const v = voucher(), url = giftLink(v);
    const text = `${v.per ? v.per + ", ho" : "Ho"} un regalo per te: un buono EnoBiancuTeca da ${G.num(v.importo)} €. Aprilo qui:`;
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title: "Un regalo per te", text, url }); return; } catch (err) { if (err && err.name === "AbortError") return; }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`, "_blank", "noopener");
  });

  $("[data-gift-copy]").addEventListener("click", () => {
    if (!checkAmount()) return;
    const url = giftLink(voucher());
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* ignore */ }
      ta.remove();
      toast(ok ? "Link del regalo copiato" : "Copia non riuscita: usa “Invia il regalo”");
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(() => toast("Link del regalo copiato"), fallback);
    else fallback();
  });

  $("[data-gift-print]").addEventListener("click", () => { if (checkAmount()) printVoucher(voucher()); });

  $("[data-gift-new]").addEventListener("click", () => {
    const prev = Object.assign({}, st);
    st = Object.assign(fresh(), { tema: st.tema, consegna: st.consegna, da: st.da });
    syncForm(); save(); render();
    toast(`Nuovo buono pronto: codice ${st.codice}`, "Annulla", () => { st = prev; syncForm(); save(); render(); });
  });

  // Leggera inclinazione 3D dell'anteprima al passaggio del mouse
  const stageEl = $(".preview-stage");
  if (stageEl && !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    stageEl.addEventListener("pointermove", (e) => {
      const r = stageEl.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      preview.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
    });
    stageEl.addEventListener("pointerleave", () => { preview.style.transform = ""; });
  }

  // Arrivo da un link "?importo=100" (es. dalla home o da una campagna)
  const preset = new URLSearchParams(location.search).get("importo");
  if (preset && /^\d+$/.test(preset)) {
    const n = Number(preset);
    if (G.GIFT.importi.includes(n)) st.sel = String(n);
    else if (n >= G.GIFT.minimo && n <= G.GIFT.massimo) { st.sel = "altro"; st.altro = String(n); }
  }

  syncForm();
  save();
  render();
})();
