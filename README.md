# Mwinda Academy — site vitrine

Site vitrine de **Mwinda Academy** (Mwinda Global Holding SARL), centre de formations professionnelles à Lubumbashi.
Construit avec React 19, TypeScript, Vite et Tailwind CSS 4, à partir de la maquette Figma « Site centre formation ».

## Développement

```bash
npm install
npm run dev      # serveur local
npm run build    # génère le dossier dist/
```

## Contenu à modifier

Tout le texte se trouve dans `src/App.tsx` (formations, mission, FAQ, coordonnées en haut du fichier).
Les couleurs et styles sont dans `src/index.css` (bloc `@theme`). Le logo est dans `src/assets/`.

## Déploiement sur Hostinger

**Option A — Git automatique (recommandée)**
1. Le workflow `.github/workflows/deploy-hostinger.yml` compile le site à chaque push sur `main` et publie le résultat sur la branche `hostinger`.
2. Dans hPanel : *Sites web → Gérer → Avancé → Git*, ajoutez ce dépôt, choisissez la branche `hostinger` et le dossier `public_html`.
3. Activez le déploiement automatique (webhook) pour que chaque mise à jour soit en ligne seule.

**Option B — Envoi manuel**
1. `npm run build`
2. Envoyez le **contenu** du dossier `dist/` dans `public_html` (Gestionnaire de fichiers ou FTP).

## Équipe et témoignages

Ces deux sections n'apparaissent sur le site que lorsqu'elles contiennent de vraies données :

- **Formateurs** : `src/data/team.ts` (photos dans `src/assets/team/`)
- **Témoignages** : `src/data/testimonials.ts` (photos dans `src/assets/temoignages/`)

Ne publier que de vrais formateurs et de vrais avis d'apprenants, avec leur accord.
