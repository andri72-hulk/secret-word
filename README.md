# Secret Word

Il gioco dell'impostore da giocare in gruppo passando un solo telefono.
Tutti ricevono la stessa parola segreta, tranne l'impostore che riceve solo un indizio vago.

- Da 3 a 20 giocatori, con avatar cartoon (DiceBear)
- Più di 3400 sostantivi in 61 categorie (circa 85% facili, 15% difficili), anche più categorie insieme
- L'ordine in cui si scopre la carta cambia a ogni partita
- L'impostore non inizia mai per primo
- Rotazione degli impostori: con G giocatori e I impostori (c = G/I arrotondato per eccesso) entro c + c/2 partite tutti fanno l'impostore almeno una volta (es. 10 giocatori e 2 impostori: entro 7 partite)
- Nessun database: giocatori e impostazioni restano salvati solo sul telefono
- Installabile come app (PWA) e funzionante offline

## File
- `index.html` – l'app
- `words.js` – le parole: `"Parola|Indizio"`, con `!` davanti alle parole difficili
- `dicebear.js` – libreria degli avatar (DiceBear 9.4.3, inclusa per l'uso offline)
- `sw.js`, `manifest.webmanifest`, `icon-*.png` – installazione e funzionamento offline
  (quando cambi un file, aumenta la versione della cache in `sw.js`: `secret-word-vN`)

## Crediti avatar
[DiceBear](https://www.dicebear.com). Stili: Big Smile (Ashley Seo), Adventurer (Lisa Wischofsky),
Fun Emoji (Davis Uche), Toon Head (Johan Melin) — CC BY 4.0; Bottts (Pablo Stanley) — libero per uso personale e commerciale; Thumbs (DiceBear) — CC0.
