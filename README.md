# 🏔 PeakChecker

**Logg og utforsk Norges 300 topper over 2000 meter**

PeakChecker er en ren frontend-webapp (HTML/CSS/JS) som kan hostes gratis på GitHub Pages – ingen server eller database kreves. All data lagres i nettleserens `localStorage`.

## 🚀 Kom i gang på GitHub Pages

### Alternativ 1 – Last opp direkte (enklest)

1. Gå til [github.com](https://github.com) og opprett et nytt repository, f.eks. `peakchecker`
2. Klikk **"Add file" → "Upload files"**
3. Dra og slipp alle filene:
   - `index.html`
   - `min-logg.html`
   - `style.css`
   - `app.js`
   - `peaks-data.js`
   - `README.md`
4. Commit med melding `Initial commit`
5. Gå til **Settings → Pages**
6. Under **"Source"**, velg `main` branch og `/ (root)` folder
7. Klikk **Save**

Appen er nå tilgjengelig på `https://[ditt-brukernavn].github.io/peakchecker/`

### Alternativ 2 – Git CLI

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/DITT-BRUKERNAVN/peakchecker.git
git push -u origin main
```

Aktiver GitHub Pages i repository-innstillingene.

---

## 📁 Filstruktur

```
peakchecker/
├── index.html      # Utforsk alle topper med filtre
├── min-logg.html   # Personlig logg og statistikk
├── style.css       # All styling
├── app.js          # Logikk, state, localStorage
├── peaks-data.js   # 300 fjelltopper over 2000m
└── README.md
```

## 🗺 Funksjoner

**Utforsk topper (`index.html`)**
- Liste/tabell over alle 300 topper
- Filtrer på fjellområde, høyde, primærfaktor, vanskelighetsgrad, sesong
- Klikk på en topp for å loggføre bestigningen
- Dato, kommentar, vurdering (1–5 stjerner), forhold

**Min logg (`min-logg.html`)**
- Totale fremgangsindikator
- Statistikk: høyeste topp, siste dato, topper igjen
- Badges (Galdhøpiggen-klubben, 10/25/50/100/200/300-klubben, etc.)
- Fremgang per fjellområde
- Komplett bestigningslogg med søk og sortering
- Eksport til JSON

## 📊 Datakilder

- Primær: [nfo2000m.no](http://www.nfo2000m.no/Lister.html) – Torgeir Eraker / Eivind Røyne-lista
- Supplement: [Peakbook.org](https://peakbook.org) – oppdatert community-liste
- Referanse: [Wikipedia – Liste over Norges høyeste fjell](https://no.wikipedia.org/wiki/Liste_over_Norges_h%C3%B8yeste_fjell)

## 🔒 Personvern

All data lagres utelukkende i din nettleser (`localStorage`). Ingen data sendes til noen server.

---

*Norges 2000-metere – én topp om gangen* 🎿
