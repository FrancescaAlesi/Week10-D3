# Netflix Clone (React)

Applicazione web ispirata all'interfaccia di Netflix sviluppata in **React** utilizzando **Functional Components**, **React Hooks**, **React Router**, **React Bootstrap** e integrazione con API REST esterne per la navigazione tra cataloghi, la ricerca di film/serie TV, la visualizzazione dei dettagli con trailer e la gestione delle recensioni utente.

## Funzionalità principali

* **Navigazione multi-pagina con React Router:** Gestione delle rotte statiche (`/`, `/tv-shows`, `/movies`, `/my-list`), della rotta dinamica per il dettaglio del singolo titolo (`/detail/:movieId`) e di una pagina personalizzata **404 Not Found** (`*`) per gli indirizzi non validi (es. `/recently-added` o link del footer).
* **Catalogo dinamico per sezione:**
  * **Home (`/`):** Gallerie tematiche predefinite (*Harry Potter*, *Avengers*, *Star Wars*).
  * **TV Shows (`/tv-shows`):** Gallerie dedicate alle serie TV (*Stranger Things*, *Breaking Bad*, *The Witcher*).
  * **Movies (`/movies`):** Gallerie dedicate ai film (*Harry Potter*, *Il Signore degli Anelli*, *Batman*).
* **Ricerca in tempo reale:** Barra di ricerca nella navbar per cercare qualsiasi titolo nel database OMDb e visualizzarne i risultati nella vista principale.
* **Gestione completa delle recensioni (CRUD):**
  * Lettura delle recensioni esistenti associate a ogni singolo titolo (`GET`).
  * Invio di nuove recensioni con testo e valutazione da 1 a 5 (`POST`).
  * Eliminazione delle recensioni (`DELETE`).
* **Gestione stati UI:** Indicatori di caricamento (`Spinner`), messaggi di errore dedicati (`Alert`) e annullamento automatico delle richieste HTTP in sospeso tramite `AbortController`.

## Funzionalità Extra Implementate

Di seguito le funzionalità aggiuntive integrate per rendere l'applicazione più completa e interattiva:

1. **Pagina di dettaglio dedicata (`MovieDetailPage`):**
   * Cliccando su una locandina si accede alla rotta dinamica `/detail/:movieId` con pulsante per tornare alla vista precedente (`useNavigate`).
   * **Colonna Locandina e Info:** Effettua una chiamata dedicata ad OMDb (`?i=movieId&plot=full`) mostrando titolo, anno, durata, genere, pulsante preferiti e una navigazione a schede stile Netflix (`netflix-tabs`) per alternare tra **Trama e Cast** e **Trailer**.
   * **Trailer YouTube integrato (`MovieTrailer`):** Integra la **YouTube Data API v3** per cercare automaticamente il trailer ufficiale e riprodurlo tramite player `<iframe>` responsive 16:9 (con fallback diretto alla ricerca su YouTube in caso di errore o quota superata).
   * **Area Recensioni (`CommentArea`):** Permette di consultare, aggiungere ed eliminare commenti e voti per il titolo selezionato.

2. **Sistema "My List" (Preferiti persistente):**
   * Nella pagina di dettaglio è presente un'icona a forma di cuore che permette di aggiungere o rimuovere il titolo dalla propria lista personale.
   * La lista viene salvata automaticamente nel `localStorage` del browser tramite `useEffect` per rimanere disponibile anche dopo il ricaricamento della pagina.
   * La voce **My List** nella navbar mostra un badge con il numero di titoli salvati e porta alla rotta `/my-list` con la griglia dei preferiti.

3. **Filtro per Genere (`GenresToolbar`):**
   * Il menu a tendina **Genres** permette di filtrare rapidamente il catalogo selezionando *Tutti*, *Comedy*, *Drama* o *Thriller*, resettandosi automaticamente al cambio sezione o durante una nuova ricerca.

## Tecnologie utilizzate

* **React** (Functional Components, `useState`, `useEffect`, `useCallback`)
* **React Router** (`Routes`, `Route`, `Link`, `NavLink`, `useParams`, `useNavigate`)
* **React Bootstrap** & **Bootstrap 5**
* **React Icons** (`react-icons/fa`, `react-icons/bs`)
* **Vite** (gestione ambiente e variabili `.env`)
* **OMDb API** (catalogo film, serie TV e dettagli completi)
* **YouTube Data API v3** (ricerca ed embed trailer)
* **Strive School Comments API** (gestione recensioni)

## Struttura del progetto

```text
src/
├── components/
│   ├── fixedComponents/
│   │   ├── Footer.jsx
│   │   └── Navigation.jsx
│   ├── AddComment.jsx
│   ├── CommentArea.jsx
│   ├── CommentList.jsx
│   ├── ErrorAlert.jsx
│   ├── GenresToolbar.jsx
│   ├── Loading.jsx
│   ├── MovieDetails.jsx
│   ├── MovieGallery.jsx
│   ├── MovieTrailer.jsx
│   ├── Poster.jsx
│   ├── SingleComment.jsx
│   └── SingleMovie.jsx
├── pages/
│   ├── MovieDetailPage.jsx
│   └── NotFound.jsx
├── App.css
├── App.jsx
├── config.js
├── gallerie.js
└── main.jsx
```