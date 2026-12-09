# Giovani Astrofili Abruzzesi

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-2088FF?style=flat&logo=github&logoColor=e8e8ec&labelColor=0d1220)](https://ft2801.github.io/Giovani-Astrofili-Abruzzesi/)
[![Licenza](https://img.shields.io/badge/Licenza-MIT-2ea44f?style=flat&labelColor=0d1220)](LICENSE)
[![Stack](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-vanilla-e34c26?style=flat&labelColor=0d1220)]()

Sito statico del progetto Giovani Astrofili Abruzzesi, rete regionale dei giovani appassionati di astronomia dell'Abruzzo. Serate osservative, lezioni di astronomia, corsi di astrofotografia e di elaborazione delle immagini, uscite sul territorio e collaborazioni con scuole ed enti.

- Indirizzo: [ft2801.github.io/Giovani-Astrofili-Abruzzesi](https://ft2801.github.io/Giovani-Astrofili-Abruzzesi/)
- Repository: `Ft2801/Giovani-Astrofili-Abruzzesi`
- Autore e manutentore: Fabio Tempera

## Indice

- [Stack](#stack)
- [Struttura](#struttura)
- [Pagine](#pagine)
- [Asset grafici](#asset-grafici)
- [SEO e indicizzazione](#seo-e-indicizzazione)
- [Avvio locale](#avvio-locale)
- [Pubblicazione su GitHub Pages](#pubblicazione-su-github-pages)
- [Manutenzione](#manutenzione)
- [Licenza](#licenza)

## Stack

HTML, CSS e JavaScript vanilla, senza framework e senza build step. Google Fonts e Lenis (jsDelivr, smooth scrolling).

## Struttura

```
/
├── index.html                 Home: hero, chi siamo, cosa facciamo, come partecipare
├── 404.html                   Pagina non trovata, coerente con il design system
├── manifest.json              Manifesto PWA
├── favicon.ico                Multi-size (16/32/48), logo intero senza crop
├── robots.txt
├── sitemap.xml
├── .gitignore
├── .nojekyll                  Pubblicazione statica diretta su GitHub Pages
├── LICENSE                    Licenza MIT, copyright 2026 Fabio Tempera
├── css/
│   └── style.css              Design system su token, organizzato in sezioni numerate
├── js/
│   ├── include.js             Inietta header e footer dai partial
│   └── main.js                Preloader e rivelazione della prima schermata
├── img/
│   ├── logo.png               Logo sorgente (favicon e metadati)
│   ├── logo.webp              Logo ottimizzato (favicon e metadati)
│   ├── Social_preview.png     Anteprima social 1200x630 per GitHub Pages
│   └── favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png,
│       android-chrome-192x192.png, android-chrome-512x512.png
├── partials/
│   ├── header.html
│   └── footer.html
└── pages/
    ├── chisiamo.html          Storia, missione, rapporto con le altre realtà (solo testo)
    ├── attivita.html          Serate, lezioni e corsi, uscite, collaborazioni, calendario
    └── contatti.html          Email, WhatsApp (nessun profilo social)
```

## Design system

`css/style.css` è organizzato in sezioni numerate: token, base, layout, skip link, preloader, header e navigazione, hero, header di pagina, etichette e intestazioni di sezione, banda affermazione, banda citazione, righe di funzionalità, griglia di sintesi, processo in passi numerati, card e pannelli, domande frequenti, bottoni, elenco contatti, banda CTA, footer, motion, responsive.

- Token primitivi e semantici definiti una sola volta in `:root`; spaziatura su base 4 e scala tipografica a token; nessun testo sotto 16 px (1rem).
- Tutti i titoli usano il colore accento in modo uniforme; nessuna etichetta sopra i titoli; wordmark senza elementi decorativi.
- Ogni sezione porta un contenuto distinto: niente sezioni ripetute a breve distanza nella stessa pagina, e nessun titolo più lungo della propria descrizione.
- Nessun logo immagine nelle pagine: wordmark testuale in header e footer, hero senza immagini, con sola texture stellata in CSS.
- Header alto 84 px: wordmark a sinistra, navigazione centrale a pillola, azioni a destra (link WhatsApp e bottone Contattaci); 74 px su mobile con menu a schermo intero.
- Hero a tutta altezza con contenuto centrato: etichetta sopra il titolo, headline rivelata parola per parola, bottone pieno e azione con freccia, riga di prova sotto le azioni.
- Banda citazione con fonte reale, rivelata parola per parola, tra le sezioni.
- Sezioni con etichetta sopra il titolo e sottotitolo muto; ritmo alternato tra bande; layout a due colonne (intestazione a sinistra, contenuto a destra).
- Righe di funzionalità alternate: testo con elenco a spunta da un lato, pannello illustrativo con contenuti complementari (agenda, percorso a passi, consigli pratici), mai ripetuti rispetto al testo.
- Griglia di sintesi con numeri grandi, processo in tre passi numerati, card dense con tile per le icone e meta-etichette.
- Domande frequenti a fisarmonica con `<details>`, accessibili senza JavaScript; bottoni a pillola con raggio di 40 px.
- Banda CTA prima del footer su ogni pagina, con azione diversa per pagina; footer con banda superiore (wordmark e tagline, senza bottone), colonne e barra con licenza.
- Palette del progetto invariata (sfondo navy, accento oro); tipografia: Geist da Google Fonts, unico peso 400, su tutto il testo.
- Superfici piene, senza effetti di trasparenza o sfocatura; stati interattivi completi.
- Rivelazione allo scorrimento per singolo blocco (testate, righe, card, voci delle domande): sola dissolvenza, nessuno spostamento, già dall'1% di visibilità (Intersection Observer con soglia 0.01; senza JavaScript tutto resta visibile).
- Smooth scrolling con Lenis 1.3.25 da jsDelivr, configurazione di riferimento (duration 1.2, easing esponenziale, smoothWheel).

## Pagine

- **Home**: hero con logo e azioni principali, presentazione, attività, istruzioni per partecipare.
- **Chi siamo**: storia, missione, natura del progetto e rapporto con il territorio.
- **Attività**: serate osservative, formazione (lezioni di astronomia, corsi di astrofotografia e di elaborazione delle immagini), uscite, calendario e collaborazioni.
- **Contatti**: email e WhatsApp del referente. Il progetto non gestisce profili social dedicati.

## Asset grafici

- `img/logo.png`: logo sorgente.
- `img/logo.webp`: versione ottimizzata usata nel sito.
- `img/Social_preview.png`: anteprima social 1200x630, composta con il logo su sfondo coerente con la palette.
- Favicon complete derivate dal logo intero, senza crop: `favicon.ico` (16/32/48), PNG 16 e 32, apple-touch-icon 180, android-chrome 192 e 512.

## SEO e indicizzazione

- Meta tag SEO, Open Graph e Twitter Cards su ogni pagina con lo stesso schema (title, description, keywords, robots, theme-color, author, canonical, og completo con `secure_url` e dimensioni dell'immagine, Twitter Cards), con valori adattati per pagina; anteprima social dedicata.
- Dati strutturati JSON-LD (Organization) nella home, inline come da prassi per i crawler.
- Stili e script esclusivamente in file esterni (`css/style.css`, `js/include.js`, `js/main.js`); nessuno stile o script inline nelle pagine, con due eccezioni documentate: il blocco JSON-LD (dati strutturati, non codice eseguibile) e il piccolo script di rilevamento della base nella `404.html`, necessario perche GitHub Pages serve quella pagina anche sotto percorsi inesistenti.
- `robots.txt` con riferimento alla sitemap.
- `sitemap.xml` con le quattro pagine indicizzabili.
- `manifest.json` con icone e colori del tema.
- URL canonici relativi al dominio GitHub Pages.
- Dati strutturati JSON-LD (Organization) nella home.

## Avvio locale

Serve un server HTTP locale, poiché header e footer sono caricati via `fetch` da `partials/`. Dalla cartella del progetto:

```bash
python3 -m http.server 8080
```

Il sito è disponibile su `http://localhost:8080`.

## Pubblicazione su GitHub Pages

1. Creare il repository `Giovani-Astrofili-Abruzzesi` su GitHub.
2. Caricare tutti i file di questa cartella nel ramo `main`, inclusi i file nascosti `.gitignore` e `.nojekyll`.
3. In `Settings` poi `Pages`: `Deploy from a branch`, ramo `main`, cartella `/ (root)`.
4. Il sito sarà disponibile su `https://ft2801.github.io/Giovani-Astrofili-Abruzzesi/`.

I link interni sono relativi: il sito funziona anche in una sottocartella del dominio, senza modifiche. La pagina `404.html` imposta una base dinamica via JavaScript (cartella del repository nel percorso, altrimenti la cartella corrente), così lo stile, l'header e il footer funzionano sia su GitHub Pages sia in anteprima locale.

## Manutenzione

- Header e footer: modificare `partials/header.html` e `partials/footer.html`.
- Colori, spaziature e componenti: variabili e classi in `css/style.css`.
- Attività: sezione Calendario in `pages/attivita.html`, da sostituire quando ci saranno eventi.
- Contatti: `pages/contatti.html` (solo email e WhatsApp, nessun profilo social).
- Sitemap: aggiornare le date `lastmod` di `sitemap.xml` dopo modifiche sostanziali.

## Licenza

Distribuito con licenza MIT. Vedi [LICENSE](LICENSE), copyright 2026 Fabio Tempera.
