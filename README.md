# AssurLeadCom — Site Web Officiel (React + Vite + SSG)

Site web trilingue (**Français `/`** · **العربية RTL `/ar`** · **English `/en`**) d’**AssurLeadCom**, conçu pour la création de sites web professionnels, l’optimisation SEO locale au Maroc et la capture de leads par WhatsApp, téléphone et formulaire court.

## Stack technique

- **Frontend** : React 18, TypeScript, Vite, Tailwind CSS
- **Rendu statique (SSG)** : `vite-react-ssg` (pré-rendu HTML complet par route)
- **Visuels 2D** : Canvas 2D léger sans WebGL (`ObsidianSpheresCanvas`, `ZelligeTechCanvas`)
- **Polices** : `@fontsource/inter` & `@fontsource/cairo` embarquées localement
- **SEO** : `sitemap.xml`, `robots.txt`, `llms.txt`, balises `canonical`, `hreflang` (`fr-MA`, `ar-MA`, `en`, `x-default`) et schémas JSON-LD vérifiés automatiquement à chaque build

## Prérequis & démarrage local

- **Node.js** `>= 20.0.0`

```bash
npm install
cp .env.example .env
npm run dev
```

L’application est accessible sur `http://localhost:3000`.

## Scripts disponibles

- `npm run dev` — Démarre le serveur de développement Vite sur le port `3000`
- `npm run lint` — Vérifie le typage TypeScript (`tsc --noEmit`)
- `npm run build` — Génère le site statique pré-rendu dans `dist/`, crée `sitemap.xml` / `robots.txt` / `llms.txt` et exécute l’audit SEO et poids JS (`scripts/verify-seo-build.mjs`)
- `npm run start` — Sert le dossier `dist/` en production via Node (`server.js`)

## Déploiement GitHub & Vercel

1. Pousser le dépôt sur **GitHub** (le workflow `.github/workflows/ci.yml` vérifie automatiquement `npm run lint` et `npm run build`).
2. Importer le dépôt dans **Vercel** :
   - **Framework Preset** : Vite (`vercel.json` préconfiguré)
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
   - **Variables d’environnement optionnelles** : `VITE_GA4_ID` (uniquement si un identifiant Google Analytics 4 réel est configuré)
3. `vercel.json` gère automatiquement les URL propres (`cleanUrls: true`), les redirections 301 d’anciennes URLs `.html`, le cache des assets `/assets/*` et les en-têtes de sécurité HTTP.

## Responsive Ordinateur, Tablette & Mobile

- Affichage adaptatif complet de `320px` (mobile portrait) jusqu’aux grands écrans bureau (`1440px+`).
- Bascule directionnelle automatique `LTR` (`fr`, `en`) et `RTL` (`ar`) avec menu tiroir mobile natif, tableaux comparatifs à défilement tactile, carrousel tactile et barre d’actions flottante compatible `safe-area-inset-bottom`.
