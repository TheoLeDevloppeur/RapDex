# RapDex — web app (PWA)

Version web de RapDex, faite avec React + Vite + TypeScript. Le plan de développement est dans
`PLAN.md`.

## Lancer l'app

Prérequis : Node.js LTS.

```bash
cd web
npm install
npm run dev
```

Ouvre l'adresse affichée (`Local`) dans le navigateur. Pour tester sur ton téléphone (même Wi-Fi),
ouvre l'adresse `Network`.

Autres commandes : `npm run build` (version de production dans `dist/`), `npm run preview`,
`npm run lint`, `npm run typecheck`.

## Organisation

- `src/pages/` : les 4 écrans (Collection, Ajouter, Detail, Profil)
- `src/components/` : Layout (cadre commun) et NavBar (barre du bas)
- `src/styles/tokens.css` : le système de design en variables CSS (mêmes valeurs que
  `design/maquette-v1.html`)
- `src/styles/global.css` : styles de base et classes communes
