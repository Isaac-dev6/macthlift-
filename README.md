# MatchLift

Application web mobile qui analyse et répare un profil de dating (Tinder, Hinge, Bumble).

**État actuel : étape 2, le stockage réel.** Tous les écrans existent, en français et en anglais. Avec Supabase branché, les photos et les réponses sont stockées pour de vrai (photos nettoyées, suppression automatique) et le résultat gratuit s'ouvre avec un lien secret. Le **résultat reste fictif** (pas encore d'IA) et le **paiement reste en démo**. Sans Supabase, l'app tourne en mode démo : rien n'est envoyé ni stocké.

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

### Stockage réel en local (étape 2)

Il faut Docker. Tout tourne sur ta machine : aucun compte, aucune clé réelle.

```bash
npx supabase start                            # base, stockage, fonctions (Docker), schéma appliqué
cp supabase/functions/.env.example supabase/functions/.env
npx supabase stop && npx supabase start       # recharge la fonction avec son secret local
npx supabase status                           # affiche API_URL et SECRET_KEY
```

Crée `.env.local` (jamais commité, modèle dans `.env.example`) :

```
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_SECRET_KEY=<SECRET_KEY affichée par supabase status>
```

Puis `npm run build && npm start`. Le tableau de bord local est sur http://127.0.0.1:54323.

Tests (l'app doit tourner sur le port 3000) :

```bash
npm run test:storage   # parcours complet + contrôles en base, droits d'accès, suppression immédiate
npm run test:purge     # preuve de la suppression programmée (dates forcées dans le passé)
```

Résultats de la dernière exécution : `docs/preuves/`.

### Données et confidentialité (étape 2)

| Quoi | Où | Combien de temps |
|---|---|---|
| Photos (1600 px max, JPEG ré-encodé, sans EXIF ni GPS) | bucket privé `photos` | 7 jours, puis suppression automatique |
| Réponses, consentement 18+, résultat gratuit et complet | table `analyses` | 90 jours, puis suppression automatique |
| Paiements (étape 4, table vide pour l'instant) | table `payments` | supprimés avec l'analyse |
| Mesure des visites : totaux par jour, langue et étape | table `events` | totaux anonymes, sans limite |

- Aucune lecture publique : sécurité au niveau ligne activée sans aucune règle d'accès, droits retirés à la clé publique, bucket privé. Seules les routes serveur de l'app (clé secrète) lisent et écrivent.
- Le lien du résultat est `/fr/r/<secret>` (ou `/en/r/<secret>`). Seule l'empreinte SHA-256 du secret est stockée. Les photos s'affichent via des URL signées valables 10 minutes.
- Suppression immédiate : boutons « Supprimer mes photos maintenant » et « Supprimer toute mon analyse » sur le résultat.
- Suppression programmée : toutes les heures (minute 17), pg_cron appelle la fonction `purge-expired` (`supabase/functions/purge-expired/`), qui efface les fichiers par l'API Storage puis les lignes expirées.
- Le diagnostic complet n'est jamais lu par les pages publiques : seuls le score, le verdict, les 3 piliers et les 2 erreurs partent au navigateur.

### Mise en ligne du stockage (actions à faire sur ton compte)

1. Créer le projet Supabase, région UE (par exemple Frankfurt `eu-central-1` ou Paris `eu-west-3`).
2. Lier et envoyer le schéma : `npx supabase login`, `npx supabase link --project-ref <ref>`, `npx supabase db push`.
3. Envoyer la fonction : `npx supabase functions deploy purge-expired --no-verify-jwt`.
4. Choisir un secret de purge aléatoire (par exemple `openssl rand -base64 32`) et le déclarer deux fois :
   - `npx supabase secrets set PURGE_SECRET=<valeur>` ;
   - dans l'éditeur SQL du projet :
     `select vault.create_secret('https://<ref>.supabase.co', 'matchlift_project_url');`
     `select vault.create_secret('<valeur>', 'matchlift_purge_secret');`
5. Copier l'URL du projet et la clé secrète (`sb_secret_…`) dans les variables d'environnement de l'hébergeur de l'app (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`).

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
| Analyse en cours | `/fr/analyzing` (démo) ou `/fr/r/<secret>/analyzing` (réel) |
| Résultat gratuit | `/fr/result` (démo) ou `/fr/r/<secret>` (réel, lien secret) |
| Avant paiement, depuis un vrai résultat | `/fr/r/<secret>/unlock` |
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
| Le schéma de la base, les droits, le bucket, la tâche planifiée | `supabase/migrations/` |
| La suppression programmée | `supabase/functions/purge-expired/index.ts` |
| L'accès aux données côté serveur (analyses, photos, mesure) | `src/lib/storage/` |
| Le traitement des photos (taille, métadonnées) | `src/lib/storage/photos.ts` |
| Le résultat fictif stocké en attendant l'IA (étape 3) | `src/lib/storage/placeholder-result.ts` |
| Les questions et leurs réponses autorisées | `src/config/questions.ts` |

## Structure

```
messages/              textes FR et EN
src/app/[locale]/      un dossier par écran
src/components/        éléments partagés (boutons, anneau de score, navigation…)
src/config/product.ts  réglages produit
src/i18n/              configuration des langues
src/lib/payments/      interface de paiement, indépendante du prestataire
src/lib/storage/       accès Supabase côté serveur (jamais côté navigateur)
src/app/api/           réception des photos (analyses) et des totaux de visite (events)
supabase/              schéma (migrations), fonction de suppression, config locale
src/mock/              données fictives de l'étape 1
src/proxy.ts           redirection vers /fr ou /en
scripts/               aperçu cliquable, tests du stockage et de la suppression
preview/               aperçu cliquable généré (ne pas modifier à la main)
docs/briefs/           un brief par étape, à transmettre à un autre agent
docs/vision.md         vision produit en 3 niveaux et ordre de construction
docs/preuves/          résultats des tests de l'étape 2
docs/captures/         captures iPhone de chaque écran (dernière version : etape-1.13)
```

Stack : Next.js 16, TypeScript, Tailwind CSS 4, next-intl, Supabase (Postgres, Storage, Edge Functions, pg_cron), sharp.
