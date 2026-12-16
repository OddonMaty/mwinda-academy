# Guide : ajouter les informations manquantes

Le site est prêt : chaque section qui attend une information **reste cachée tant que sa liste est vide**.
Il suffit de remplir le fichier indiqué puis de pousser sur `main` (Hostinger met le site à jour tout seul).

| Information | Fichier | Ce qui apparaît |
|---|---|---|
| Durée, niveau, horaires de chaque formation | `src/data/site.ts` → `COURSE_INFO` | Pastilles sur les cartes + bloc « Informations pratiques » |
| Prochaine rentrée | `src/data/site.ts` → `NEXT_INTAKE` | Bandeau du haut du site |
| Chiffres réels (apprenants formés, etc.) | `src/data/site.ts` → `STATS` (3 ou 4 entrées) | Accueil + compteurs de « Nos réalisations » |
| Anciens apprenants et promotions | `src/data/realisations.ts` → `ALUMNI`, `PROMOTIONS` + photos dans `src/assets/anciens/` | Section « Ils se sont formés ici » |
| Partenaires | `src/data/realisations.ts` → `PARTNERS` + logos dans `src/assets/partenaires/` | Bandeau « Ils nous font confiance » |
| Témoignages | `src/data/testimonials.ts` + photos dans `src/assets/temoignages/` | Section « Témoignages » (accueil et réalisations) |
| Photos du centre | déposer dans `src/assets/gallery/` | Galerie « La vie à l'Académie » |
| Photos des formateurs | `src/assets/team/` + champ `photo` dans `src/data/team.ts` | Cercles de la section « Nos formateurs » |
| Annonces | `src/data/news.ts` | Page Actualités |
| Infos légales (responsable de publication, capital, forme juridique) | `src/data/legal.ts` | Page Mentions légales |
| Mesure d'audience (Google Analytics) | `src/data/analytics.ts` → `ANALYTICS_ID` | Active la bannière de cookies |
| Nom de domaine actif | `src/data/site.ts` → `domainLive: true` | Active plan du site (sitemap) et adresses canoniques |

## Photos

Les photos d'illustration viennent d'Unsplash (identifiants dans `src/data/site.ts`). Elles sont téléchargées
automatiquement dans `public/photos/` à chaque mise en ligne. Pour utiliser une vraie photo du centre, déposez-la
dans `public/photos/` sous un nom simple (`salle-informatique.jpg`) et écrivez `salle-informatique` à la place de l’identifiant.

## Avant la mise en ligne définitive

- Faire relire les pages légales (`src/pages/Legal.tsx`, `src/data/legal.ts`) par un juriste congolais.
- Obtenir l'accord écrit des personnes dont la photo ou le témoignage est publié.
- Créer la boîte `info@mwindaacademy.com` et configurer SPF / DKIM / DMARC chez Hostinger.
- Connecter le domaine `www.mwindaacademy.com` à l'hébergement, puis passer `domainLive` à `true`.
- Déclarer le site dans Google Search Console et créer la fiche Google Business Profile.
