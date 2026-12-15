/* =====================================================================
   EnoBiancuTeca — CARTA DEI VINI 2026
   ---------------------------------------------------------------------
   Questo è l'UNICO file da modificare per aggiornare il listino.
   Ogni gruppo = una cantina dentro una categoria.
   Campi di ogni vino:
     nome       → nome dell'etichetta (obbligatorio)
     dettaglio  → denominazione / tipologia (facoltativo)
     vitigni    → uve o cultivar
     annata     → anno (null se non indicato)
     formato    → litri (0.75, 1.5, 0.375 ...)
     prezzo     → prezzo a bottiglia in euro
     prezzo6    → prezzo a bottiglia acquistandone 6 (null se non previsto)
     prezzoLitro→ solo per i Bag in Box: prezzo al litro
   ===================================================================== */

window.CATALOGO = {
  aggiornato: "2026-06-24",
  contatti: {
    whatsapp: "393290087883",
    telefono: "+39 329 008 7883",
    email: "enobiancuteca@gmail.com",
    instagram: "https://www.instagram.com/enobiancuteca/",
    facebook: "https://www.facebook.com/share/1BntdJzCyT/?mibextid=wwXIfr",
    sede: "Calolziocorte (LC) 23801",
    piva: "04289800130"
  },

  /* Ordine e testi delle categorie */
  categorie: [
    { id: "bollicine",   nome: "Bollicine",          colore: "#E4CF8E", intro: "Franciacorta, Metodo Classico piemontese, Prosecco e Alto Adige: dal brindisi dell’aperitivo alla bottiglia da grande occasione." },
    { id: "bianchi",     nome: "Bianchi",            colore: "#E8D27C", intro: "Dalle Langhe all’Alto Adige, dall’Abruzzo alla Sicilia: bianchi freschi, sapidi o più strutturati, per ogni tavola." },
    { id: "rosati",      nome: "Rosati",             colore: "#E3958C", intro: "Cerasuolo, Nebbiolo, Nero d’Avola e Lagrein: rosati di carattere, da bere tutto l’anno." },
    { id: "rossi",       nome: "Rossi",              colore: "#7A1530", intro: "Barolo, Amarone, Brunello e i grandi rossi altoatesini, accanto a etichette quotidiane da stappare senza pensarci troppo." },
    { id: "alternativi", nome: "Vini alternativi",   colore: "#D9822F", intro: "Fermentazioni spontanee, orange wine, pét-nat e metodo ancestrale: per chi ha voglia di uscire dal solito calice." },
    { id: "passiti",     nome: "Passiti",            colore: "#A9621C", intro: "Recioto, vendemmie tardive e passiti: per chiudere la cena o accompagnare un formaggio importante." },
    { id: "bagbox",      nome: "Bag in Box",         colore: "#8B3A44", intro: "Il vino di Poderi Cellario in formato da 5 e 10 litri. Il prezzo indicato è al litro." },
    { id: "olio",        nome: "Olio extravergine",  colore: "#8E9A3B", intro: "Olio EVO da Sicilia, Toscana e Puglia, scelto con lo stesso criterio dei vini." }
  ],

  /* Ordine geografico delle regioni (nord → sud) */
  regioni: ["Trentino-Alto Adige", "Lombardia", "Veneto", "Piemonte", "Toscana", "Abruzzo", "Puglia", "Sicilia"],

  /* Buoni regalo: importi proposti, importo libero (minimo e massimo in euro) e validità in mesi */
  buoni: {
    importi: [25, 50, 75, 100, 150],
    minimo: 20,
    massimo: 500,
    validitaMesi: 12
  },

  /* Etichette mostrate "In evidenza" in home (nome esatto + annata) */
  inEvidenza: [
    ["Franciacorta Riserva Extra Brut", 2012],
    ["Barolo DOCG “Cannubi”", 2018],
    ["“Capel del Prete”", 2016],
    ["“Baldassarre”", 2020],
    ["“Il Vino che non c’è”", 2025],
    ["Lagrein Rosé “Reif”", 2025],
    ["“Ingenium”", 2022],
    ["“Sassaia”", 2025]
  ],

  gruppi: [
    /* ───────────────────────── BOLLICINE ───────────────────────── */
    { categoria: "bollicine", regione: "Lombardia", cantina: "Tenuta Ambrosini", vini: [
      { nome: "Batudé", dettaglio: "Franciacorta Brut", vitigni: "Chardonnay, Pinot Nero, Pinot Bianco", annata: 2022, formato: 0.75, prezzo: 25.00, prezzo6: 22.50 },
      { nome: "Batudé", dettaglio: "Franciacorta Brut · Magnum", vitigni: "Chardonnay, Pinot Nero, Pinot Bianco", annata: 2022, formato: 1.5, prezzo: 58.50, prezzo6: null },
      { nome: "Satèn", dettaglio: "Franciacorta Brut Millesimato", vitigni: "Chardonnay", annata: 2022, formato: 0.75, prezzo: 30.00, prezzo6: 27.00 },
      { nome: "Satèn", dettaglio: "Franciacorta Brut Millesimato · Magnum", vitigni: "Chardonnay", annata: 2022, formato: 1.5, prezzo: 60.00, prezzo6: null },
      { nome: "Ambrosé", dettaglio: "Franciacorta Rosé Brut Millesimato", vitigni: "Pinot Nero, Chardonnay", annata: 2022, formato: 0.75, prezzo: 35.00, prezzo6: 31.50 },
      { nome: "Franciacorta Dosaggio Zero", dettaglio: "Millesimato", vitigni: "Chardonnay, Pinot Nero", annata: 2021, formato: 0.75, prezzo: 45.00, prezzo6: 40.50 },
      { nome: "Franciacorta Riserva Extra Brut", dettaglio: "Lorenzo Ambrosini", vitigni: "Chardonnay", annata: 2012, formato: 0.75, prezzo: 115.00, prezzo6: null }
    ]},
    { categoria: "bollicine", regione: "Lombardia", cantina: "Azienda Agricola Il Dosso", vini: [
      { nome: "“N°5”", dettaglio: "Franciacorta Cuvée Extra Brut Millesimato", vitigni: "Chardonnay, Pinot Nero", annata: 2021, formato: 0.75, prezzo: 24.00, prezzo6: 21.60 },
      { nome: "“Zero”", dettaglio: "Franciacorta Millesimato Dosaggio Zero", vitigni: "Chardonnay", annata: 2021, formato: 0.75, prezzo: 31.00, prezzo6: 27.90 },
      { nome: "“Doppio Zero”", dettaglio: "Franciacorta Millesimato Nature", vitigni: "Chardonnay", annata: 2021, formato: 0.75, prezzo: 31.00, prezzo6: 27.90 },
      { nome: "“Satèn”", dettaglio: "Franciacorta DOCG Millesimato Brut", vitigni: "Chardonnay", annata: 2021, formato: 0.75, prezzo: 34.00, prezzo6: null },
      { nome: "“Pinonero”", dettaglio: "Franciacorta Millesimato Dosaggio Zero", vitigni: "Pinot Nero", annata: 2021, formato: 0.75, prezzo: 37.00, prezzo6: 33.30 },
      { nome: "“Ingenium”", dettaglio: "Franciacorta Rosé Millesimato Dosaggio Zero", vitigni: "Pinot Nero", annata: 2022, formato: 0.75, prezzo: 36.00, prezzo6: 32.40 },
      { nome: "“Esperienza”", dettaglio: "Franciacorta Riserva Dosaggio Zero", vitigni: "Pinot Nero", annata: 2017, formato: 0.75, prezzo: 66.00, prezzo6: null }
    ]},
    { categoria: "bollicine", regione: "Piemonte", cantina: "Poderi Cellario", vini: [
      { nome: "“Sé”", dettaglio: "Metodo Classico Dosaggio Zero", vitigni: "Nascetta", annata: 2022, formato: 0.75, prezzo: 17.55, prezzo6: 15.80 },
      { nome: "“La Grotta di Reiner”", dettaglio: "Alta Langa Rosé Dosaggio Zero", vitigni: "Pinot Nero", annata: 2022, formato: 0.75, prezzo: 23.00, prezzo6: 20.70 }
    ]},
    { categoria: "bollicine", regione: "Piemonte", cantina: "Tenuta Bricco San Giorgio", vini: [
      { nome: "“Dodici Lune”", dettaglio: "Metodo Classico Brut", vitigni: "Nebbiolo", annata: 2022, formato: 0.75, prezzo: 18.00, prezzo6: 16.20 }
    ]},
    { categoria: "bollicine", regione: "Veneto", cantina: "La Vite di Monica", vini: [
      { nome: "Prosecco DOC", dettaglio: "Extra Dry", vitigni: "Glera", annata: 2025, formato: 0.75, prezzo: 14.00, prezzo6: 12.00 },
      { nome: "Prosecco Rosé DOC", dettaglio: "Extra Dry", vitigni: "Glera, Pinot Nero", annata: 2025, formato: 0.75, prezzo: 15.50, prezzo6: 14.00 },
      { nome: "Fior d’Arancio", dettaglio: "Colli Euganei DOCG", vitigni: "Moscato Giallo", annata: 2025, formato: 0.75, prezzo: 19.00, prezzo6: 17.50 }
    ]},
    { categoria: "bollicine", regione: "Trentino-Alto Adige", cantina: "Tenuta Unterganzner", vini: [
      { nome: "Tirolensis", dettaglio: "V.S.Q. Brut Rosé", vitigni: "Lagrein", annata: 2022, formato: 0.75, prezzo: 28.00, prezzo6: 25.20 }
    ]},

    /* ───────────────────────── BIANCHI ───────────────────────── */
    { categoria: "bianchi", regione: "Abruzzo", cantina: "Sassocreta", vini: [
      { nome: "“Sassaia”", dettaglio: "Trebbiano d’Abruzzo DOP", vitigni: "Trebbiano d’Abruzzo", annata: 2025, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 },
      { nome: "“Brecciaia”", dettaglio: "Cococciola IGP", vitigni: "Cococciola", annata: 2025, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 },
      { nome: "“Passeraia”", dettaglio: "Passerina IGP", vitigni: "Passerina", annata: 2025, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 },
      { nome: "“Cretaia”", dettaglio: "Pecorino IGP", vitigni: "Pecorino", annata: 2025, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 }
    ]},
    { categoria: "bianchi", regione: "Piemonte", cantina: "Cascina Adelaide", vini: [
      { nome: "Nascetta di Novello", dettaglio: "Langhe DOC", vitigni: "Nascetta", annata: 2022, formato: 0.75, prezzo: 23.50, prezzo6: 21.15 }
    ]},
    { categoria: "bianchi", regione: "Piemonte", cantina: "Poderi Cellario", vini: [
      { nome: "“La Frea”", dettaglio: "Langhe DOC Favorita", vitigni: "Favorita", annata: 2024, formato: 0.75, prezzo: 8.80, prezzo6: 7.90 },
      { nome: "“Sé”", dettaglio: "Langhe DOC Nascetta", vitigni: "Nascetta", annata: 2024, formato: 0.75, prezzo: 13.20, prezzo6: 11.90 }
    ]},
    { categoria: "bianchi", regione: "Piemonte", cantina: "Tenuta Bricco San Giorgio", vini: [
      { nome: "“Biancoluna”", dettaglio: "Piemonte DOC Viognier", vitigni: "Viognier", annata: 2023, formato: 0.75, prezzo: 12.00, prezzo6: 10.80 },
      { nome: "“Mulier”", dettaglio: "Roero DOCG Arneis", vitigni: "Arneis", annata: 2024, formato: 0.75, prezzo: 12.50, prezzo6: 11.25 }
    ]},
    { categoria: "bianchi", regione: "Sicilia", cantina: "Baglio Diar", vini: [
      { nome: "“Diornu”", dettaglio: "Inzolia IGP Terre Siciliane", vitigni: "Inzolia", annata: 2025, formato: 0.75, prezzo: 8.50, prezzo6: 7.65 },
      { nome: "“Selene”", dettaglio: "Grillo DOC Sicilia", vitigni: "Grillo", annata: 2025, formato: 0.75, prezzo: 12.00, prezzo6: 11.00 },
      { nome: "“Fantasia”", dettaglio: "Zibibbo IGP Terre Siciliane", vitigni: "Zibibbo", annata: 2025, formato: 0.75, prezzo: 12.00, prezzo6: 11.00 },
      { nome: "“Dida”", dettaglio: "Catarratto IGP Terre Siciliane", vitigni: "Catarratto", annata: 2025, formato: 0.75, prezzo: 12.00, prezzo6: 11.00 }
    ]},
    { categoria: "bianchi", regione: "Toscana", cantina: "Poderi Arcangelo", vini: [
      { nome: "“Dama Bianca”", dettaglio: "Vernaccia di San Gimignano DOCG", vitigni: "Vernaccia di San Gimignano", annata: 2025, formato: 0.75, prezzo: 10.00, prezzo6: 9.00 },
      { nome: "“Per Bruno”", dettaglio: "Vernaccia di San Gimignano Riserva DOCG", vitigni: "Vernaccia di San Gimignano", annata: 2024, formato: 0.75, prezzo: 22.00, prezzo6: 20.00 }
    ]},
    { categoria: "bianchi", regione: "Trentino-Alto Adige", cantina: "Tenuta Unterganzner", vini: [
      { nome: "Chardonnay", dettaglio: "Platt & Pignat", vitigni: "Chardonnay", annata: 2024, formato: 0.75, prezzo: 18.50, prezzo6: 17.00 },
      { nome: "Sauvignon", dettaglio: "Platt & Pignat", vitigni: "Sauvignon Blanc", annata: 2024, formato: 0.75, prezzo: 17.50, prezzo6: 16.00 },
      { nome: "Kerner", dettaglio: "", vitigni: "Kerner", annata: 2025, formato: 0.75, prezzo: 18.00, prezzo6: 17.00 }
    ]},
    { categoria: "bianchi", regione: "Veneto", cantina: "La Vite di Monica", vini: [
      { nome: "“Il Vallo”", dettaglio: "Chardonnay IGT", vitigni: "Chardonnay", annata: 2024, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 },
      { nome: "“Il Mercante”", dettaglio: "Pinot Grigio", vitigni: "Pinot Grigio", annata: 2024, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 }
    ]},

    /* ───────────────────────── ROSATI ───────────────────────── */
    { categoria: "rosati", regione: "Abruzzo", cantina: "Sassocreta", vini: [
      { nome: "“Rosaia”", dettaglio: "Cerasuolo d’Abruzzo DOP", vitigni: "Montepulciano d’Abruzzo", annata: 2025, formato: 0.75, prezzo: 14.00, prezzo6: 12.60 }
    ]},
    { categoria: "rosati", regione: "Piemonte", cantina: "Tenuta Bricco San Giorgio", vini: [
      { nome: "“La Giorgina”", dettaglio: "Piemonte DOC Rosato", vitigni: "Nebbiolo", annata: 2025, formato: 0.75, prezzo: 10.00, prezzo6: 9.00 }
    ]},
    { categoria: "rosati", regione: "Sicilia", cantina: "Baglio Diar", vini: [
      { nome: "“Lia”", dettaglio: "Nero d’Avola Rosato DOC Sicilia", vitigni: "Nero d’Avola", annata: 2025, formato: 0.75, prezzo: 12.00, prezzo6: 11.00 }
    ]},
    { categoria: "rosati", regione: "Trentino-Alto Adige", cantina: "Tenuta Unterganzner", vini: [
      { nome: "Lagrein Kretzer", dettaglio: "", vitigni: "Lagrein", annata: 2025, formato: 0.75, prezzo: 17.90, prezzo6: 16.50 },
      { nome: "Lagrein Kretzer “Spat Gel”", dettaglio: "", vitigni: "Lagrein", annata: 2025, formato: 0.75, prezzo: 19.00, prezzo6: 17.50 },
      { nome: "Lagrein Rosé “Reif”", dettaglio: "", vitigni: "Lagrein", annata: 2025, formato: 0.75, prezzo: 40.00, prezzo6: 37.00 }
    ]},

    /* ───────────────────────── ROSSI ───────────────────────── */
    { categoria: "rossi", regione: "Abruzzo", cantina: "Sassocreta", vini: [
      { nome: "“Querciaia”", dettaglio: "Montepulciano d’Abruzzo DOP", vitigni: "Montepulciano d’Abruzzo", annata: 2024, formato: 0.75, prezzo: 15.00, prezzo6: 13.50 },
      { nome: "“Querciaia” Riserva", dettaglio: "Montepulciano d’Abruzzo DOP Riserva", vitigni: "Montepulciano d’Abruzzo", annata: 2021, formato: 0.75, prezzo: 27.50, prezzo6: 25.00 }
    ]},
    { categoria: "rossi", regione: "Lombardia", cantina: "Azienda Agricola Il Dosso", vini: [
      { nome: "“Calvario”", dettaglio: "", vitigni: "Merlot, Cabernet Sauvignon", annata: 2021, formato: 0.75, prezzo: 40.00, prezzo6: 37.00 }
    ]},
    { categoria: "rossi", regione: "Piemonte", cantina: "Cascina Adelaide", vini: [
      { nome: "Dolcetto di Diano d’Alba", dettaglio: "", vitigni: "Dolcetto", annata: 2023, formato: 0.75, prezzo: 15.90, prezzo6: 14.50 },
      { nome: "Langhe Nebbiolo", dettaglio: "Langhe DOC", vitigni: "Nebbiolo", annata: 2023, formato: 0.75, prezzo: 22.50, prezzo6: 20.50 },
      { nome: "Barolo DOCG Classico", dettaglio: "", vitigni: "Nebbiolo", annata: 2021, formato: 0.75, prezzo: 40.00, prezzo6: 36.00 },
      { nome: "Barolo DOCG “4 Vigne”", dettaglio: "", vitigni: "Nebbiolo", annata: 2021, formato: 0.75, prezzo: 55.00, prezzo6: 50.00 },
      { nome: "Barolo DOCG “Preda”", dettaglio: "", vitigni: "Nebbiolo", annata: 2021, formato: 0.75, prezzo: 83.00, prezzo6: 77.00 },
      { nome: "Barolo DOCG “Cannubi”", dettaglio: "", vitigni: "Nebbiolo", annata: 2018, formato: 0.75, prezzo: 88.00, prezzo6: 82.00 },
      { nome: "Barolo Riserva “Per Elen”", dettaglio: "Barolo DOCG Riserva", vitigni: "Nebbiolo", annata: 2016, formato: 0.75, prezzo: 139.00, prezzo6: null }
    ]},
    { categoria: "rossi", regione: "Piemonte", cantina: "Poderi Cellario", vini: [
      { nome: "“Jo-Lino”", dettaglio: "Piemonte DOC Rosso", vitigni: "Grignolino", annata: 2025, formato: 0.75, prezzo: 8.90, prezzo6: 8.20 },
      { nome: "Corradini “Dozzetti”", dettaglio: "Dogliani DOCG Superiore", vitigni: "Dolcetto", annata: 2024, formato: 0.75, prezzo: 14.00, prezzo6: 12.70 },
      { nome: "“Sabinot” Capsula Oro", dettaglio: "Piemonte DOC Barbera", vitigni: "Barbera", annata: 2024, formato: 0.75, prezzo: 14.70, prezzo6: 13.35 },
      { nome: "“Galli”", dettaglio: "Langhe DOC Nebbiolo", vitigni: "Nebbiolo", annata: 2024, formato: 0.75, prezzo: 12.90, prezzo6: 11.70 },
      { nome: "“Tre Anni”", dettaglio: "Langhe DOC Nebbiolo", vitigni: "Nebbiolo", annata: 2022, formato: 0.75, prezzo: 20.19, prezzo6: 18.35 },
      { nome: "“La Comune”", dettaglio: "Vino Rosso · Limited Edition", vitigni: "Nebbiolo", annata: 2022, formato: 0.75, prezzo: 21.10, prezzo6: 19.20 },
      { nome: "“Duzat”", dettaglio: "Langhe DOC Dolcetto", vitigni: "Dolcetto", annata: 2025, formato: 0.75, prezzo: 9.00, prezzo6: 8.35 },
      { nome: "“Bue Grasso”", dettaglio: "Dogliani DOCG", vitigni: "Dolcetto", annata: 2025, formato: 0.75, prezzo: 8.50, prezzo6: 8.00 }
    ]},
    { categoria: "rossi", regione: "Piemonte", cantina: "Tenuta Bricco San Giorgio", vini: [
      { nome: "“Masic”", dettaglio: "Dolcetto", vitigni: "Dolcetto", annata: 2023, formato: 0.75, prezzo: 10.00, prezzo6: 9.00 },
      { nome: "“Momparone”", dettaglio: "Monferrato DOC Nebbiolo", vitigni: "Nebbiolo", annata: 2023, formato: 0.75, prezzo: 15.00, prezzo6: 13.50 },
      { nome: "“Rossomora”", dettaglio: "Barbera d’Asti Superiore DOCG", vitigni: "Barbera", annata: 2022, formato: 0.75, prezzo: 16.00, prezzo6: 14.40 },
      { nome: "“Caranti”", dettaglio: "Nizza DOCG", vitigni: "Barbera", annata: 2021, formato: 0.75, prezzo: 20.50, prezzo6: 18.45 }
    ]},
    { categoria: "rossi", regione: "Sicilia", cantina: "Baglio Diar", vini: [
      { nome: "“Disira”", dettaglio: "Syrah IGP Terre Siciliane", vitigni: "Syrah", annata: 2025, formato: 0.75, prezzo: 8.50, prezzo6: 7.65 },
      { nome: "“Nedda”", dettaglio: "Nero d’Avola DOC Sicilia", vitigni: "Nero d’Avola", annata: 2024, formato: 0.75, prezzo: 13.00, prezzo6: 12.00 },
      { nome: "“Velata”", dettaglio: "Perricone IGP Terre Siciliane", vitigni: "Perricone", annata: 2024, formato: 0.75, prezzo: 14.00, prezzo6: 12.80 }
    ]},
    { categoria: "rossi", regione: "Toscana", cantina: "Poderi Arcangelo", vini: [
      { nome: "“Cantastorie”", dettaglio: "Chianti Riserva", vitigni: "Sangiovese", annata: 2022, formato: 0.75, prezzo: 16.50, prezzo6: 15.00 },
      { nome: "“Gran Baccano”", dettaglio: "Supertuscan Rosso IGT", vitigni: "Sangiovese, Merlot, Cabernet Sauvignon", annata: 2021, formato: 0.75, prezzo: 22.50, prezzo6: 20.50 },
      { nome: "“Baldassarre”", dettaglio: "Brunello di Montalcino", vitigni: "Sangiovese Grosso", annata: 2020, formato: 0.75, prezzo: 37.00, prezzo6: 34.00 }
    ]},
    { categoria: "rossi", regione: "Trentino-Alto Adige", cantina: "Tenuta Unterganzner", vini: [
      { nome: "Cabernet Riserva", dettaglio: "", vitigni: "Cabernet Sauvignon, Cabernet Franc", annata: 2024, formato: 0.75, prezzo: 32.90, prezzo6: 30.00 },
      { nome: "S. Maddalena “Unterganzner”", dettaglio: "", vitigni: "Schiava piccola, media e grossa, Lagrein", annata: 2022, formato: 0.75, prezzo: 21.50, prezzo6: 20.00 },
      { nome: "Tirolensis Cuvée Rosso", dettaglio: "", vitigni: "Lagrein, Cabernet, Merlot, Pinot Nero", annata: 2023, formato: 0.75, prezzo: 47.00, prezzo6: 41.00 },
      { nome: "Lagrein Riserva", dettaglio: "", vitigni: "Lagrein", annata: 2023, formato: 0.75, prezzo: 32.90, prezzo6: 30.00 },
      { nome: "S. Maddalena Classico “Heilmann”", dettaglio: "", vitigni: "Schiava grossa, Schiava grigia, Lagrein", annata: 2023, formato: 0.75, prezzo: 21.00, prezzo6: 20.00 },
      { nome: "Lamarein", dettaglio: "V.d.T.", vitigni: "Lagrein", annata: 2024, formato: 0.75, prezzo: 82.00, prezzo6: null }
    ]},
    { categoria: "rossi", regione: "Veneto", cantina: "Corte Merci", vini: [
      { nome: "“La Ria”", dettaglio: "Valpolicella Classico Superiore", vitigni: "Corvina, Corvinone, Rondinella", annata: 2022, formato: 0.75, prezzo: 14.00, prezzo6: 12.50 },
      { nome: "“Sontar”", dettaglio: "Valpolicella Classico Ripasso Superiore", vitigni: "Corvina, Corvinone, Rondinella", annata: 2020, formato: 0.75, prezzo: 20.50, prezzo6: 18.50 },
      { nome: "“El Sengio”", dettaglio: "Rosso Verona IGT", vitigni: "Corvina, Corvinone, Rondinella", annata: 2015, formato: 0.75, prezzo: 21.50, prezzo6: 19.50 },
      { nome: "“Capel del Prete”", dettaglio: "Amarone della Valpolicella Classico", vitigni: "Corvina, Corvinone, Rondinella", annata: 2016, formato: 0.75, prezzo: 40.50, prezzo6: 37.00 }
    ]},

    /* ─────────────────────── VINI ALTERNATIVI ─────────────────────── */
    { categoria: "alternativi", regione: "Piemonte", cantina: "Poderi Cellario", vini: [
      { nome: "“È Bianco”", dettaglio: "Vino bianco · Fermentazione spontanea", vitigni: "Arneis, Moscato Bianco", annata: 2025, formato: 1, prezzo: 11.00, prezzo6: 9.50 },
      { nome: "“È Rosato”", dettaglio: "Vino rosato · Fermentazione spontanea", vitigni: "Nebbiolo", annata: 2025, formato: 1, prezzo: 11.50, prezzo6: 10.35 },
      { nome: "“È Orange”", dettaglio: "Orange wine · Fermentazione spontanea", vitigni: "Nascetta, Moscato", annata: 2025, formato: 1, prezzo: 11.50, prezzo6: 10.35 },
      { nome: "“È Rosso”", dettaglio: "Vino rosso · Fermentazione spontanea", vitigni: "Barbera, Dolcetto", annata: 2025, formato: 1, prezzo: 11.00, prezzo6: 9.50 },
      { nome: "“È Grino”", dettaglio: "Vino rosso · Fermentazione spontanea", vitigni: "Grignolino", annata: 2025, formato: 1, prezzo: 11.50, prezzo6: 10.35 },
      { nome: "“Il Vino che non c’è”", dettaglio: "Orange wine", vitigni: "Nascetta, Bianc Ver, Malvasia Moscata", annata: 2025, formato: 0.75, prezzo: 15.00, prezzo6: 13.50 },
      { nome: "“Bassissimo”", dettaglio: "Orange wine · 8,5% vol.", vitigni: "Malvasia, Moscato, Chardonnay", annata: 2025, formato: 0.75, prezzo: 8.50, prezzo6: 8.00 },
      { nome: "“Atlantide”", dettaglio: "Vino rosato · Metodo ancestrale", vitigni: "Pinot Nero", annata: 2025, formato: 0.75, prezzo: 17.00, prezzo6: 15.00 },
      { nome: "“Il Baffone”", dettaglio: "Vino bianco · Pét-nat", vitigni: "Favorita, Moscato Bianco", annata: 2025, formato: 0.75, prezzo: 10.50, prezzo6: 9.50 }
    ]},
    { categoria: "alternativi", regione: "Sicilia", cantina: "Baglio Diar", vini: [
      { nome: "“Lumie”", dettaglio: "Metodo ancestrale", vitigni: "Catarratto", annata: 2025, formato: 0.75, prezzo: 11.00, prezzo6: 10.00 },
      { nome: "“Pumie”", dettaglio: "Metodo ancestrale", vitigni: "Nocera", annata: 2025, formato: 0.75, prezzo: 11.00, prezzo6: 10.00 }
    ]},

    /* ───────────────────────── PASSITI ───────────────────────── */
    { categoria: "passiti", regione: "Lombardia", cantina: "Azienda Agricola Il Dosso", vini: [
      { nome: "“Calvario Selezione Augusto”", dettaglio: "", vitigni: "Merlot, Cabernet Sauvignon", annata: 2018, formato: 0.375, prezzo: 65.00, prezzo6: null }
    ]},
    { categoria: "passiti", regione: "Piemonte", cantina: "Poderi Cellario", vini: [
      { nome: "Quattronomi", dettaglio: "Vendemmia tardiva", vitigni: "Moscato, Arneis", annata: null, formato: 0.5, prezzo: 14.50, prezzo6: 13.35 }
    ]},
    { categoria: "passiti", regione: "Veneto", cantina: "Corte Merci", vini: [
      { nome: "“La Buseta”", dettaglio: "Recioto della Valpolicella Classico DOCG", vitigni: "Corvina, Rondinella, Corvinone", annata: 2023, formato: 0.5, prezzo: 25.00, prezzo6: 22.50 },
      { nome: "“Selezione Francesco”", dettaglio: "Recioto della Valpolicella Classico DOCG", vitigni: "Corvina, Rondinella, Corvinone", annata: 2015, formato: 0.5, prezzo: 50.00, prezzo6: null }
    ]},
    { categoria: "passiti", regione: "Trentino-Alto Adige", cantina: "Tenuta Unterganzner", vini: [
      { nome: "Passito “Marie Josephine”", dettaglio: "", vitigni: "Chardonnay, Sauvignon Blanc, Kerner", annata: 2024, formato: 0.375, prezzo: 38.50, prezzo6: 34.65 }
    ]},

    /* ───────────────────────── BAG IN BOX ───────────────────────── */
    { categoria: "bagbox", regione: "Piemonte", cantina: "Poderi Cellario", vini: [
      { nome: "Bag in Box Nebbiolo", dettaglio: "", vitigni: "Nebbiolo", annata: null, formato: 5,  prezzoLitro: 6.00 },
      { nome: "Bag in Box Nebbiolo", dettaglio: "", vitigni: "Nebbiolo", annata: null, formato: 10, prezzoLitro: 5.30 },
      { nome: "Bag in Box Barbera",  dettaglio: "", vitigni: "Barbera",  annata: null, formato: 5,  prezzoLitro: 5.00 },
      { nome: "Bag in Box Barbera",  dettaglio: "", vitigni: "Barbera",  annata: null, formato: 10, prezzoLitro: 4.50 },
      { nome: "Bag in Box Favorita", dettaglio: "", vitigni: "Favorita", annata: null, formato: 5,  prezzoLitro: 5.00 },
      { nome: "Bag in Box Favorita", dettaglio: "", vitigni: "Favorita", annata: null, formato: 10, prezzoLitro: 4.30 }
    ]},

    /* ─────────────────────── OLIO EXTRAVERGINE ─────────────────────── */
    { categoria: "olio", regione: "Sicilia", cantina: "Baglio Diar", vini: [
      { nome: "“Ulìo”", dettaglio: "Olio EVO Bio non filtrato", vitigni: "Nocellara del Belice, Biancolilla, Cerasuola", annata: null, formato: 0.5, prezzo: 11.00, prezzo6: null },
      { nome: "“Ulìo”", dettaglio: "Olio EVO Bio non filtrato · Latta", vitigni: "Nocellara del Belice, Biancolilla, Cerasuola", annata: null, formato: 5, prezzo: 75.00, prezzo6: null }
    ]},
    { categoria: "olio", regione: "Toscana", cantina: "Poderi Arcangelo", vini: [
      { nome: "“Libratum”", dettaglio: "Olio EVO Bio monocultivar Moraiolo", vitigni: "Moraiolo", annata: null, formato: 0.5, prezzo: 18.00, prezzo6: null }
    ]},
    { categoria: "olio", regione: "Puglia", cantina: "Saracino 1925", vini: [
      { nome: "Olio EVO italiano", dettaglio: "Bag in Box", vitigni: "Cellina di Nardò, Ogliarola Salentina, Leccino", annata: null, formato: 5, prezzo: 50.00, prezzo6: null },
      { nome: "Olio extravergine al limone", dettaglio: "Aromatizzato", vitigni: "Cellina di Nardò, Ogliarola Salentina, Leccino", annata: null, formato: 0.25, prezzo: 8.00, prezzo6: null }
    ]}
  ]
};

/* ---------- Normalizzazione (non modificare) ---------- */
(function () {
  const C = window.CATALOGO;
  const slug = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const items = [];
  C.gruppi.forEach((g) => {
    g.vini.forEach((v) => {
      const prezzo = v.prezzoLitro ? Math.round(v.prezzoLitro * v.formato * 100) / 100 : v.prezzo;
      const it = Object.assign({}, v, {
        categoria: g.categoria,
        regione: g.regione,
        cantina: g.cantina,
        prezzo: prezzo,
        prezzo6: v.prezzo6 || null,
        id: slug([g.cantina, v.nome, v.dettaglio, v.annata || "na", v.formato].join(" "))
      });
      it.cerca = slug([it.nome, it.dettaglio, it.vitigni, it.cantina, it.regione, it.annata || ""].join(" ")).replace(/-/g, " ");
      items.push(it);
    });
  });
  C.items = items;
  C.slug = slug;
  C.cat = Object.fromEntries(C.categorie.map((c) => [c.id, c]));
  C.cantine = [...new Set(items.map((i) => i.cantina))];
})();
