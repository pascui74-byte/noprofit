# Tessuti Rigenerati ♻️

Sito web realizzato in **React + Vite + Tailwind CSS** per promuovere prodotti tessili creati da sarte indipendenti che utilizzano tessuti di scarto.

## 🚀 Setup locale

1. Clona la repo:
   ```bash
   git clone https://github.com/TUOUSERNAME/tessuti-rigenerati.git
   cd tessuti-rigenerati
   ```

2. Installa le dipendenze:
   ```bash
   npm install
   ```

3. Avvia l'ambiente di sviluppo:
   ```bash
   npm run dev
   ```

4. Apri nel browser l'URL che Vite mostra in console (es. `http://localhost:5173`).

---

## 📦 Build per la produzione

```bash
npm run build
```

I file pronti per la distribuzione si trovano nella cartella `dist/`.

---

## 🌍 Deploy su Vercel o Netlify

- **Vercel:** imposta comando di build `npm run build` e directory di output `dist/`.
- **Netlify:** imposta `build` come comando di build e `dist` come cartella pubblica.

---

## 📁 Struttura del progetto

```
tessuti-rigenerati/
│
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── .gitignore
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ImpactStat.jsx
│   └── pages/
│       ├── Home.jsx
│       ├── Shop.jsx
│       ├── Impatto.jsx
│       ├── Sarte.jsx
│       └── Contatti.jsx
```

---

## 💡 Licenza

Tutti i diritti riservati © 2025 Tessuti Rigenerati.