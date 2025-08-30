# 🚀 Portfolio di Francesco Santo

Un portfolio professionale moderno e responsive per Francesco Santo, Web Designer & Developer.

## ✨ Caratteristiche

- **Design Moderno**: Interfaccia pulita e accattivante con animazioni fluide
- **Responsive**: Ottimizzato per tutti i dispositivi (mobile, tablet, desktop)
- **Tema Scuro/Chiaro**: Toggle automatico tra modalità chiara e scura
- **Animazioni**: Effetti interattivi creati con Framer Motion
- **Carousel**: Sezione animazioni con Swiper.js
- **Form di Contatto**: Form funzionale con validazione
- **SEO Ready**: Ottimizzato per i motori di ricerca

## 🛠️ Tecnologie Utilizzate

- **Frontend**: React 18 + TypeScript
- **Styling**: TailwindCSS
- **Animazioni**: Framer Motion
- **Carousel**: Swiper.js
- **Icone**: Lucide React
- **Build Tool**: Create React App

## 📁 Struttura del Progetto

```
LandingPage WebSites/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Animations.tsx
│   │   ├── Contact.tsx
│   │   ├── Home.tsx
│   │   ├── Navbar.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Services.tsx
│   │   └── ThemeToggle.tsx
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── Coding/
│   ├── Foto/          # Screenshot dei progetti
│   └── Video/         # Video demo dei progetti
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🚀 Installazione e Avvio

### Prerequisiti
- Node.js (versione 16 o superiore)
- npm o yarn

### Passi di Installazione

1. **Clona il repository**
   ```bash
   git clone <repository-url>
   cd LandingPage-WebSites
   ```

2. **Installa le dipendenze**
   ```bash
   npm install
   ```

3. **Avvia il server di sviluppo**
   ```bash
   npm start
   ```

4. **Apri il browser**
   Naviga su `http://localhost:3000`

### Build per Produzione

```bash
npm run build
```

## 📸 Aggiunta Contenuti

### Immagini Progetti
Aggiungi le immagini dei progetti nella cartella `Coding/Foto/`:
- `project1.jpg` - E-Commerce Platform
- `project2.jpg` - Landing Page Corporate
- `project3.jpg` - AI Dashboard

### Video Progetti
Aggiungi i video demo nella cartella `Coding/Video/`:
- `project1.mp4` - E-Commerce Platform
- `project2.mp4` - Landing Page Corporate
- `project3.mp4` - AI Dashboard

## 🎨 Personalizzazione

### Colori
Modifica i colori principali nel file `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    // ... altri colori
  }
}
```

### Font
I font sono configurati tramite Google Fonts nel file `public/index.html`:
- **Inter**: Font principale per il testo
- **Poppins**: Font per i titoli

### Contenuti
Modifica i testi e le informazioni nei componenti:
- `src/components/Home.tsx` - Sezione hero
- `src/components/About.tsx` - Informazioni personali
- `src/components/Portfolio.tsx` - Progetti
- `src/components/Services.tsx` - Servizi offerti
- `src/components/Contact.tsx` - Informazioni di contatto

## 🌐 Deployment

### Netlify
1. Collega il repository GitHub a Netlify
2. Imposta il comando di build: `npm run build`
3. Imposta la cartella di output: `build`

### Vercel
1. Collega il repository GitHub a Vercel
2. Vercel rileverà automaticamente le impostazioni React

### GitHub Pages
1. Installa `gh-pages`: `npm install -D gh-pages`
2. Aggiungi script nel `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
3. Esegui: `npm run deploy`

## 📱 Responsive Design

Il portfolio è completamente responsive e ottimizzato per:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## ♿ Accessibilità

- Navigazione da tastiera
- Contrasti ottimizzati
- Testi alternativi per le immagini
- Struttura semantica HTML

## 🔧 Script Disponibili

- `npm start` - Avvia il server di sviluppo
- `npm run build` - Crea la build di produzione
- `npm test` - Esegue i test
- `npm run eject` - Ejecta da Create React App

## 📄 Licenza

Questo progetto è sotto licenza MIT.

## 👨‍💻 Autore

**Francesco Santo**
- Web Designer & Developer
- Laureato in Fisica
- Esperto in AI e Machine Learning

## 📞 Contatti

- **Email**: francesco.santo@example.com
- **LinkedIn**: [Francesco Santo](https://linkedin.com/in/francesco-santo)
- **GitHub**: [francesco-santo](https://github.com/francesco-santo)
- **Fiverr**: [Francesco Santo](https://fiverr.com/francesco-santo)

---

⭐ Se ti piace questo portfolio, lascia una stella al repository!




