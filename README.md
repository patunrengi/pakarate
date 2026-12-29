# PAKARATE — Karate Tournament Management System

Aplikasi web manajemen turnamen karate modular berbasis **HTML5, CSS3, dan Vanilla JavaScript (ES Modules)** dengan desain **Neumorphism + Bento Grid + Glassmorphism** serta dukungan **Mode Terang / Gelap (Theme Toggle)**.

## Struktur Folder
- `vercel.json` — Konfigurasi routing SPA untuk Vercel
- `manifest.json` — Konfigurasi PWA dasar
- `index.html` — Entry point aplikasi
- `css/` — `design-system.css` (tema terang/gelap), `components.css`, `layout.css`
- `js/` — `app.js`, `auth.js`, `router.js`, `data/dummy.js`, `components/`, `pages/`

## Menjalankan Lokal
```bash
npx serve .
```

## Deploy ke GitHub & Vercel
```bash
git add .
git commit -m "feat: refactor pakarate to modular architecture with light/dark theme"
git push origin main
```
