# 3V3 Musical Archive

Catalogo statico per GitHub Pages.

## Pubblicazione su GitHub
1. Carica tutti i file e la cartella `posters` nella radice del repository.
2. Apri **Settings → Pages**.
3. In **Build and deployment**, scegli **Deploy from a branch**.
4. Seleziona `main` e `/ (root)`, poi premi **Save**.
5. Attendi la pubblicazione: GitHub mostrerà l'indirizzo del sito nella stessa pagina.

## Aggiungere o modificare un musical
Modifica `musicals.json`. Ogni elemento contiene titolo, anno, categoria, compositore, paroliere, autore del libretto, prima produzione e descrizione.

Esempio:
```json
{
  "id": "nome-musical",
  "title": "Nome del musical",
  "year": 2024,
  "category": "Broadway",
  "composer": "Nome compositore",
  "lyricist": "Nome paroliere",
  "bookWriter": "Nome autore libretto",
  "premiere": "Teatro e città",
  "description": "Breve descrizione.",
  "poster": "posters/nome-musical.jpg",
  "posterSearch": "Nome musical locandina"
}
```

## Aggiungere una locandina
Carica l'immagine nella cartella `posters` e inserisci il percorso nel campo `poster`, ad esempio `posters/nome-musical.jpg`. Puoi anche inserire un URL HTTPS diretto. Verifica sempre di avere il diritto di usare le immagini pubblicate.

`posterSearch` è un promemoria per cercare la locandina corretta: il recupero automatico online non è ancora attivato in questa versione.

## Nota
Questo progetto non ha un pannello di amministrazione: il catalogo si aggiorna modificando `musicals.json` e caricando le immagini nel repository.
