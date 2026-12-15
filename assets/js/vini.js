/* =====================================================================
   EnoBiancuTeca — pagina "La carta" (ricerca, filtri, ordinamento)
   ===================================================================== */
(function () {
  "use strict";
  const { C, $, $$, fmt, fmtL, esc, catColor, actionHTML, reveal } = window.EBT;

  const params = new URLSearchParams(location.search);
  const cantinaBySlug = Object.fromEntries(C.cantine.map((c) => [C.slug(c), c]));
  const state = {
    cat: C.cat[params.get("cat")] ? params.get("cat") : "all",
    q: params.get("q") || "",
    reg: C.regioni.includes(params.get("reg")) ? params.get("reg") : "",
    cantina: cantinaBySlug[params.get("cantina")] ? params.get("cantina") : "",
    sort: params.get("sort") || "default"
  };

  const norm = (s) => C.slug(s).replace(/-/g, " ");
  const plain = (s) => String(s).replace(/[“”"]/g, "");
  const sorters = {
    "price-asc": (a, b) => a.prezzo - b.prezzo,
    "price-desc": (a, b) => b.prezzo - a.prezzo,
    "year-desc": (a, b) => (b.annata || 0) - (a.annata || 0),
    "year-asc": (a, b) => (a.annata || 9999) - (b.annata || 9999),
    name: (a, b) => plain(a.nome).localeCompare(plain(b.nome), "it")
  };
  if (!sorters[state.sort]) state.sort = "default";

  /* ---------- Elementi ---------- */
  const tabs = $("#tabs"), results = $("#results"), meta = $("#results-meta");
  const qIn = $("#q"), regSel = $("#f-reg"), canSel = $("#f-cantina"), sortSel = $("#f-sort");
  const toolbar = $(".toolbar"), search = $(".search"), filtersBtn = $("[data-filters]");

  const dataIT = new Date(C.aggiornato + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  $$("[data-updated]").forEach((el) => (el.textContent = dataIT));
  $$("[data-total]").forEach((el) => (el.textContent = C.items.length));

  regSel.innerHTML = '<option value="">Tutte le regioni</option>' +
    C.regioni.filter((r) => C.items.some((i) => i.regione === r)).map((r) => `<option>${esc(r)}</option>`).join("");
  canSel.innerHTML = '<option value="">Tutte le cantine</option>' +
    [...C.cantine].sort((a, b) => a.localeCompare(b, "it")).map((c) => `<option value="${C.slug(c)}">${esc(c)}</option>`).join("");

  /* ---------- Filtri ---------- */
  let tokens = [], hlRe = null;
  function setQuery(q) {
    state.q = q;
    tokens = norm(q).split(" ").filter(Boolean);
    const raw = q.trim().split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    hlRe = raw.length ? new RegExp("(" + raw.join("|") + ")", "gi") : null;
  }
  setQuery(state.q);

  function matches(it, ignoreCat) {
    if (!ignoreCat && state.cat !== "all" && it.categoria !== state.cat) return false;
    if (state.reg && it.regione !== state.reg) return false;
    if (state.cantina && C.slug(it.cantina) !== state.cantina) return false;
    if (tokens.length && !tokens.every((t) => it.cerca.includes(t))) return false;
    return true;
  }
  const hl = (text) => (hlRe ? String(text).split(hlRe).map((p, i) => (i % 2 ? `<mark>${esc(p)}</mark>` : esc(p))).join("") : esc(text));

  /* ---------- Render ---------- */
  function row(it, showProd) {
    const box = !!it.prezzoLitro;
    const small = box ? `${fmt(it.prezzoLitro)}/l` : it.categoria === "olio" ? "cad." : "a bottiglia";
    const six = it.prezzo6 ? `${fmt(it.prezzo6)}<small>cad. da 6</small>` : '<span class="muted">—</span>';
    const mobileMeta = [it.annata, fmtL(it.formato)].filter(Boolean).map((x) => `<span>${x}</span>`).join("") +
      (it.prezzo6 ? `<b>da 6: ${fmt(it.prezzo6)} cad.</b>` : "") + (box ? `<span>${fmt(it.prezzoLitro)}/l</span>` : "");
    return `<div class="wl-row" style="--c:${catColor(it.categoria)}">
      <div class="wl-name"><i aria-hidden="true"></i><strong>${hl(it.nome)}</strong>${it.dettaglio ? `<span>${hl(it.dettaglio)}</span>` : ""}<em>${hl(it.vitigni)}</em>${showProd ? `<span class="wl-prod">${hl(it.cantina)} · ${esc(it.regione)}</span>` : ""}</div>
      <div class="wl-num">${it.annata || "—"}</div>
      <div class="wl-num">${fmtL(it.formato)}</div>
      <div class="wl-price">${fmt(it.prezzo)}<small>${small}</small></div>
      <div class="wl-six">${six}</div>
      <div class="wl-meta-m">${mobileMeta}</div>
      <div class="wl-act" data-act="${it.id}">${actionHTML(it.id)}</div>
    </div>`;
  }

  function render() {
    const base = C.items.filter((it) => matches(it, true));
    tabs.innerHTML =
      `<button class="tab" type="button" data-cat="all" aria-pressed="${state.cat === "all"}">Tutta la carta <small>${base.length}</small></button>` +
      C.categorie.map((c) => {
        const n = base.filter((i) => i.categoria === c.id).length;
        return `<button class="tab" type="button" data-cat="${c.id}" style="--c:${c.colore}" aria-pressed="${state.cat === c.id}" data-zero="${!n}"><i></i>${esc(c.nome)} <small>${n}</small></button>`;
      }).join("");

    const list = base.filter((it) => state.cat === "all" || it.categoria === state.cat);
    const bits = [];
    if (state.cat !== "all") bits.push(`in <strong>${esc(C.cat[state.cat].nome)}</strong>`);
    if (state.reg) bits.push(`da <strong>${esc(state.reg)}</strong>`);
    if (state.cantina) bits.push(`di <strong>${esc(cantinaBySlug[state.cantina])}</strong>`);
    if (state.q.trim()) bits.push(`per “<strong>${esc(state.q.trim())}</strong>”`);
    meta.innerHTML = `<span><strong>${list.length}</strong> ${list.length === 1 ? "referenza" : "referenze"} ${bits.join(" ")}</span>
      <span class="legend no-print"><button class="link-arrow" type="button" data-print style="border:0">${'<svg class="icon" aria-hidden="true"><use href="#i-print"/></svg>'} Stampa o salva in PDF</button></span>`;

    const active = !!(state.reg || state.cantina || state.sort !== "default");
    filtersBtn.classList.toggle("has-active", active);

    if (!list.length) {
      const wa = `https://wa.me/${C.contatti.whatsapp}?text=${encodeURIComponent("Ciao Stefano, sto cercando: " + (state.q || ""))}`;
      results.innerHTML = `<div class="empty">
        <h3>Nessuna etichetta trovata</h3>
        <p>Prova a cambiare i filtri — oppure chiedi direttamente a Stefano: quello che non è in carta, lo cerchiamo noi.</p>
        <div class="chips" style="justify-content:center"><button class="btn btn--ghost" type="button" data-reset>Azzera i filtri</button><a class="btn btn--wa" href="${wa}" target="_blank" rel="noopener">Chiedi su WhatsApp</a></div>
      </div>`;
      syncURL();
      return;
    }

    const sorted = state.sort !== "default";
    let html = "";
    C.categorie.forEach((c) => {
      let its = list.filter((i) => i.categoria === c.id);
      if (!its.length) return;
      html += `<section class="cat-section wl-cat" id="cat-${c.id}" style="--c:${c.colore}" aria-labelledby="h-${c.id}">
        <header class="cat-section__head">
          <span class="cat-section__swatch" aria-hidden="true"></span>
          <div><h2 class="cat-section__title" id="h-${c.id}">${esc(c.nome)}</h2><p class="cat-section__intro">${esc(c.intro)}</p></div>
          <span class="cat-section__count">${its.length} ${its.length === 1 ? "referenza" : "referenze"}</span>
        </header>
        <div class="wl-head" aria-hidden="true"><span>Etichetta</span><span>Annata</span><span>Formato</span><span>Prezzo</span><span>Da 6 bottiglie</span><span></span></div>`;
      if (sorted) {
        html += its.slice().sort(sorters[state.sort]).map((it) => row(it, true)).join("");
      } else {
        const groups = [];
        its.forEach((it) => {
          let g = groups.find((x) => x.cantina === it.cantina && x.regione === it.regione);
          if (!g) groups.push((g = { cantina: it.cantina, regione: it.regione, items: [] }));
          g.items.push(it);
        });
        groups.forEach((g) => {
          html += `<div class="prod-head"><h3>${hl(g.cantina)}</h3><span>${esc(g.regione)}</span></div>` + g.items.map((it) => row(it, false)).join("");
        });
      }
      html += "</section>";
    });
    results.innerHTML = html;
    syncURL();
  }

  function syncURL() {
    const p = new URLSearchParams();
    if (state.cat !== "all") p.set("cat", state.cat);
    if (state.q.trim()) p.set("q", state.q.trim());
    if (state.reg) p.set("reg", state.reg);
    if (state.cantina) p.set("cantina", state.cantina);
    if (state.sort !== "default") p.set("sort", state.sort);
    const qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }

  function scrollToResults() {
    const offset = $(".site-header").offsetHeight + $(".catbar").offsetHeight + 8;
    const y = results.getBoundingClientRect().top + window.scrollY - offset;
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
  }

  /* ---------- Eventi ---------- */
  qIn.value = state.q; search.classList.toggle("has-value", !!state.q);
  regSel.value = state.reg; canSel.value = state.cantina; sortSel.value = state.sort;

  let t;
  qIn.addEventListener("input", () => {
    search.classList.toggle("has-value", !!qIn.value);
    clearTimeout(t);
    t = setTimeout(() => { setQuery(qIn.value); render(); }, 120);
  });
  qIn.addEventListener("keydown", (e) => { if (e.key === "Enter") { qIn.blur(); scrollToResults(); } });
  $("[data-clear-q]").addEventListener("click", () => { qIn.value = ""; search.classList.remove("has-value"); setQuery(""); render(); qIn.focus(); });
  regSel.addEventListener("change", () => { state.reg = regSel.value; render(); });
  canSel.addEventListener("change", () => { state.cantina = canSel.value; render(); });
  sortSel.addEventListener("change", () => { state.sort = sortSel.value; render(); });
  filtersBtn.addEventListener("click", () => {
    const open = toolbar.classList.toggle("is-expanded");
    filtersBtn.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-cat]");
    if (tab && tabs.contains(tab)) { state.cat = tab.dataset.cat; render(); scrollToResults(); return; }
    if (e.target.closest("[data-reset]")) {
      Object.assign(state, { cat: "all", reg: "", cantina: "", sort: "default" });
      qIn.value = ""; search.classList.remove("has-value"); setQuery("");
      regSel.value = ""; canSel.value = ""; sortSel.value = "default";
      render(); return;
    }
    if (e.target.closest("[data-print]")) window.print();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); qIn.focus(); }
  });

  render();
  // porta in vista la tab attiva sulla barra
  const activeTab = tabs.querySelector('[aria-pressed="true"]');
  if (activeTab && state.cat !== "all") tabs.scrollLeft = activeTab.offsetLeft - 24;
  reveal();
})();
