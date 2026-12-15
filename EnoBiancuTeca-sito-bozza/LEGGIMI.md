# EnoBiancuTeca — nuovo sito (bozza)

Sito statico, nessun CMS né database: si apre anche con doppio clic su `index.html`.

## Pagine
- `index.html` — home: hero, la carta per tipologia, come ordinare, in evidenza, cantine, storia, Ho.Re.Ca., FAQ, contatti.
- `vini.html` — **la carta dei vini** che sostituisce il PDF: ricerca, filtri per tipologia/regione/cantina, ordinamento, stampa/salva in PDF.
- `buoni-regalo.html` — **buoni regalo**: configuratore con anteprima dal vivo e, con il link `?regalo=…`, la pagina che apre chi lo riceve.

## Aggiornare il listino
Tutto il listino è in **`assets/js/catalogo.js`**: un vino per riga (nome, annata, prezzo, prezzo da 6…).
Si cambia il prezzo lì e il sito si aggiorna ovunque: conteggi, "da X €", in evidenza, lista d'ordine.
La data "Aggiornata al…" è il campo `aggiornato` in cima al file.

## Lista d'ordine
Il cliente aggiunge le bottiglie, il prezzo da 6 si applica da solo dalla 6ª bottiglia della stessa etichetta,
può spuntare "primo ordine −15%" e invia tutto a Stefano su WhatsApp o via email, già compilato.
La lista resta salvata nel browser del cliente.

## Buoni regalo
1. Chi regala sceglie importo (tagli fissi o importo libero), stile (Barolo, Franciacorta, Rosé, Notte), nome, firma e dedica,
   e come consegnarlo: link digitale, da stampare/PDF, oppure cartoncino preparato da Stefano.
2. Il sito genera un codice `EBT-XXXX-XXXX` e invia la richiesta a Stefano su WhatsApp o via email, già compilata.
   Nessun pagamento online: Stefano conferma, incassa e **annota il codice** nel suo registro.
3. Chi lo riceve apre il link, "scarta" il buono e sceglie i vini: il codice finisce nella lista d'ordine
   e l'importo viene scalato (dopo l'eventuale sconto primo ordine). Il codice si può anche scrivere a mano nella lista.

Il buono non è un sistema di pagamento: i dati stanno nel link, quindi **fa fede solo il registro di Stefano**.
Per questo nella lista l'importo compare come "verifica Stefano" e il totale come indicativo.

- Tagli, minimo, massimo e validità si cambiano in `catalogo.js`, blocco `buoni`.
- `buoni-regalo.html?importo=100` apre il configuratore con l'importo già scelto (utile per link e post).
- La bozza del buono resta salvata nel browser di chi lo sta creando, finché non ne crea uno nuovo.

## Da sistemare prima della pubblicazione
- Le foto sono collegate a quelle del sito attuale (`enobiancuteca.it/wp-content/...`): vanno copiate in `assets/img/`.
- Il logo è una ricostruzione vettoriale: sostituire con il file originale del cliente.
- Font Google: per il GDPR conviene ospitarli in locale.
- Buoni regalo: far confermare a Stefano validità (12 mesi), uso in più ordini, tagli e importi minimo/massimo.
- Il controllo età si salta aggiungendo `?demo` all'indirizzo (utile durante la presentazione).
