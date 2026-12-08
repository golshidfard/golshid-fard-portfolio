# Golshid Fard — Portfolio Website

Static portfolio site generated from the *Golshid Fard — Portfolio 2026* PDF.

**Live site:** https://golshid-fard-portfolio-production.up.railway.app

## Structure

- `index.html` — single-page site: hero, bio/experience, six project chapters (Classic, Postmodern, Kitchens, Workplace, Residences, Villa & Exterior), contact.
- `css/style.css` — styling, scroll-reveal animations, lightbox.
- `js/script.js` — header scroll state, mobile nav, scroll-reveal (IntersectionObserver), lightbox with crossfade transitions between images.
- `images/full/` — full-resolution renders (used in the lightbox).
- `images/thumbs/` — resized renders (used in the gallery grid, faster loading).
- `Golshid_Fard_Portfolio_2026.pdf` — the original PDF, linked as a download from the contact section.
- `server.js` / `package.json` — minimal Express static file server for deployment (e.g. Railway).

## Running locally

```powershell
npm install
npm start
```

Then open http://localhost:3000.

## Deployment

Deployed on [Railway](https://railway.app), connected to this GitHub repo's `main` branch — every push to `main` auto-deploys.
