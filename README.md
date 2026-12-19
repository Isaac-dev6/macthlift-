# MatchLift

Application web mobile qui analyse et répare un profil de dating (Tinder, Hinge, Bumble).

**État actuel : étape 1, le squelette.** Tous les écrans existent et sont reliés, en français et en anglais, avec des **données fictives**. Pas de base de données, pas d'upload réel, pas d'IA, pas de paiement, pas de clé.

## Lancer le projet

Il faut [Node.js](https://nodejs.org) 20 ou plus.

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000 : tu es redirigé vers `/fr` ou `/en` selon la langue de ton navigateur.

### Tester sur ton téléphone

1. Ton ordinateur et ton téléphone doivent être sur le même Wi-Fi.
2. Lance `npm run dev -- -H 0.0.0.0`.
3. Dans le terminal, Next.js affiche une ligne `Network: http://192.168.x.x:3000`. Ouvre cette adresse sur ton téléphone.

Le bouton « Copier » peut ne pas marcher sur téléphone dans ce mode (le navigateur exige une connexion HTTPS). Il marchera une fois le site en ligne.

Sans téléphone : dans Chrome, ouvre les outils de développement (F12) et clique sur l'icône téléphone pour simuler un iPhone.

### Aperçu cliquable (sans rien installer)

`preview/index.html` est une copie cliquable de tous les écrans (FR et EN) en un seul fichier, générée à partir de la vraie app. Pour la régénérer après un changement :

```bash
npm run build && npm start     # dans un premier terminal
npm run preview:build          # dans un second terminal
```

Le script utilise Playwright avec Chromium (déjà présent dans l'environnement cloud ; ailleurs : `npm i -D playwright && npx playwright install chromium`).

### Vérifications

```bash
npm run lint    # règles de code
npm run build   # build de production (vérifie aussi les types)
```

## Le parcours

| Écran | Adresse |
|---|---|
| Accueil | `/fr` |
| Questions | `/fr/questions` |
| Upload | `/fr/upload` |
| Analyse en cours | `/fr/analyzing` |
| Résultat gratuit | `/fr/result` |
| Avant paiement | `/fr/unlock` |
| Résultat complet | `/fr/report` |
| Ordre idéal et détail d'une photo | `/fr/photos` |
| Parcours (concept niveau 2, données fictives) | `/fr/parcours` |
| Mission du jour (concept, swipe pour valider) | `/fr/mission` |
| Progrès (concept, avant/après et historique) | `/fr/progres` |
| Confidentialité | `/fr/privacy` |
| CGV et mentions légales | `/fr/terms` |
| Erreur 404 | toute adresse inconnue, par exemple `/fr/xyz` |

Remplace `/fr` par `/en` pour l'anglais, ou utilise le bouton de langue en haut à droite.

## Où changer quoi

| Pour changer… | Fichier |
|---|---|
| Tous les textes de l'interface | `messages/fr.json` et `messages/en.json` |
| Les textes de l'accueil | bloc `"home"` dans ces deux fichiers |
| Le prix (aucun affiché pour l'instant) | `unlockPriceLabel` dans `src/config/product.ts` |
| Le mode démo, les durées de conservation | `src/config/product.ts` |
| Le système de design : couleurs (noir pur, vert d'eau, bleu, violet depuis l'étape 1.13), typo, rayons, bouton pilule blanc, titre chromé, barre fixe en bas, pastilles, barre de progression, swipe en verre | `src/app/globals.css` (bloc `@theme` et classes `.ml-*`) |
| Chiffres en points (matrice 5×7) | `src/components/DotNumber.tsx` |
| Les briques réutilisables (écran, titres, carte, bouton, pastille, ligne de liste, carte stat) | `src/components/ui.tsx` |
| L'anneau de score, les graphiques et la vague, l'avant/après, la navigation flottante, le swipe | `ScoreRing.tsx`, `Charts.tsx`, `BeforeAfter.tsx`, `BottomNav.tsx`, `SwipeConfirm.tsx` dans `src/components/` |
| Barre de score segmentée, pastille de statut ronde, phrase à mot-clé, texte du coach en gras | `SegmentedBar`, `StatusDot`, `KeywordPhrase`, `RichText` dans `src/components/ui.tsx` |
| Barre du haut des écrans de l'app (photo ou retour, nom de l'écran en pilule, langue) | `src/components/AppBar.tsx` |
| Marque du coach, tuiles d'action, carte claire, textures (points, mosaïque) | `CoachMark` dans `ui.tsx`, classes `.ml-tile`, `.ml-card-light`, `.ml-tex-dots`, `.ml-tex-mosaic` |
| Anneaux d'activité (3 piliers), jauge en tirets, sélecteur segmenté, chips, pastille de variation | `ActivityRings` dans `Charts.tsx` ; `Meter`, `SegmentedControl`, `MetaChip`, `DeltaPill` dans `ui.tsx` ; classes `.ml-chip`, `.ml-segctl`, `.ml-grain`, `.ml-halo` |
| Les constats posés sur chaque photo (texte et position) | `facts` et `PIN` dans `src/mock/analysis.ts` |
| La police (Inter 400/600/800, hébergée dans le projet) | `src/app/fonts.ts` |
| Les icônes | `src/components/Icon.tsx` (SVG, pas d'emoji) |
| Les photos d'exemple (Unsplash, libres de droits) | `public/photos/` et `src/components/Photo.tsx`, sources dans `docs/credits-photos.md` |
| Les données fictives d'Alex, 26 ans (score 42 → 78, erreurs, bios…) | `src/mock/analysis.ts` |
| Les données fictives du parcours (Lift Score 54, série de 4 jours, mission, scans) | `src/mock/journey.ts` |
| Le prestataire de paiement | `src/lib/payments/` (point d'intégration, prestataire « demo » uniquement) |

## Structure

```
messages/              textes FR et EN
src/app/[locale]/      un dossier par écran
src/components/        éléments partagés (boutons, anneau de score, navigation…)
src/config/product.ts  réglages produit
src/i18n/              configuration des langues
src/lib/payments/      interface de paiement, indépendante du prestataire
src/mock/              données fictives de l'étape 1
src/proxy.ts           redirection vers /fr ou /en
scripts/               génération de l'aperçu cliquable
preview/               aperçu cliquable généré (ne pas modifier à la main)
docs/briefs/           un brief par étape, à transmettre à un autre agent
docs/vision.md         vision produit en 3 niveaux et ordre de construction
docs/captures/         captures iPhone de chaque écran (dernière version : etape-1.13)
```

Stack : Next.js 16, TypeScript, Tailwind CSS 4, next-intl.
