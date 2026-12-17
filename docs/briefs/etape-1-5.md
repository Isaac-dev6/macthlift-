# Brief MatchLift : étape 1.5 (refonte design) terminée

## Contexte en une phrase
MatchLift est une application web mobile qui analyse le profil de dating (Tinder, Hinge, Bumble) d'hommes de 20 à 35 ans : score sur 100 et 2 erreurs gratuits, puis diagnostic complet payant. Le squelette de l'étape 1 existe (voir `docs/briefs/etape-1.md`). L'étape 1.5 a refait uniquement le design.

## Ce qui n'a PAS changé
- Le parcours, identique : accueil → 5 questions → upload → analyse → résultat gratuit → avant paiement → résultat complet.
- La logique : toujours des données fictives. Pas de base de données, pas d'upload réel, pas d'IA, pas de paiement, pas de clé.
- FR et EN, mêmes adresses (`/fr/...`, `/en/...`).
- Aucun prix affiché.

## Direction visuelle (à respecter pour la suite)
- Fond noir profond (`#050506`), cartes sombres (`#111113`) avec bordures fines blanches très transparentes.
- Un seul accent : vert lime électrique `#c8ff2e`. Le rouge `#ff5b4f` est réservé aux problèmes (erreurs, « Supprimer »).
- Très grands titres en gras noir (font-black), interlettrage serré, phrases courtes.
- Bouton principal énorme (64 px de haut, lime, ombre lumineuse), fixé en bas quand c'est utile (composant `BottomAction`).
- Icônes en SVG uniquement (`src/components/Icon.tsx`). Aucun emoji comme icône, aucun dégradé violet/bleu, aucune illustration enfantine.
- Police système (SF Pro sur iPhone, Roboto sur Android). Aucune police à télécharger.
- Base de texte 17 px. Rien en dessous de 14 px.

## Ce qui a été fait
- Design system : `src/app/globals.css` (couleurs, animations), `src/components/ui.tsx` (boutons, cartes, titres, badges Garder/Supprimer, barre d'action en bas).
- Nouveaux composants :
  - `ScoreGauge` : jauge en arc de 240°, graduations, repère à 80 (« un bon profil »), animation de remplissage.
  - `FakePhoto` : fausses miniatures photo élégantes (scènes teintées et silhouette), à remplacer par les vraies photos à l'étape 3.
  - `Icon`, `Logo`.
- Accueil, refait selon la structure demandée :
  - titre « Ton profil te coûte des matchs. » ;
  - cartes de profil avant/après (score 54 contre 86, badges) ;
  - bouton « Analyser mon profil » ;
  - preuve « Gratuit pour commencer · Résultat en quelques minutes · Photos supprimées après 7 jours » ;
  - 4 tuiles « Ce que tu vas découvrir » ;
  - exemple de résultat ;
  - bouton final.
- Questions : barre de progression en 5 segments, grandes cartes tactiles, retour discret.
- Upload : grande zone d'ajout en pointillés, miniatures numérotées, guide en 3 tuiles, message de confidentialité court, bouton fixe en bas.
- Analyse : anneau de progression animé avec pourcentage. 4 étapes : photos, ordre, bio, signaux envoyés. Texte : « On regarde ce qu'elle voit en trois secondes. »
- Résultat gratuit :
  - jauge énorme, verdict en rouge et une phrase directe ;
  - 2 erreurs en cartes avec un « impact estimé » (Fort / Moyen) ;
  - aperçu flouté fait de formes vides, avec cadenas ;
  - gros bouton « Débloquer mon diagnostic complet » ;
  - liens de suppression discrets.
- Résultat complet :
  - résumé du score avec sous-scores (barres rouges sous 50) ;
  - photos classées avec miniatures et badges ;
  - ordre recommandé en bande de 5 miniatures (2 « à ajouter » en pointillés) ;
  - bios et 10 premières phrases avec boutons Copier ;
  - plan d'action en cases à cocher (texte barré une fois coché) ;
  - suppression discrète.
- Données fictives (`src/mock/analysis.ts`), nouveaux champs :
  - `verdict` ;
  - `impact` sur chaque erreur ;
  - `scene` sur chaque photo ;
  - `recommendedOrder` est devenu une liste d'objets `{ photoId?, scene, label }`.
- Aperçu cliquable régénéré (`npm run preview:build`), adapté aux 4 étapes d'analyse et aux nouveaux boutons.
- Captures iPhone de chaque écran : `docs/captures/etape-1.5/`.

## Comment tester
- `npm install`, puis `npm run dev`, puis ouvrir http://localhost:3000. Ou ouvrir `preview/index.html` sans rien installer.
- Vérifications passées :
  - `npx tsc --noEmit`, `npm run lint` et `npm run build` sans erreur ;
  - parcours complet automatisé sur iPhone 13 (FR), y compris les erreurs du formulaire de paiement et le passage en anglais ;
  - aucune erreur console ;
  - aucun débordement horizontal à 390 px et à 360 px (petit Android).

## Points d'attention pour la suite
- La phrase « On regarde ce qu'elle voit » suppose une utilisatrice en face. Elle ne convient pas si la personne a répondu « Des hommes » à la question « Qui veux-tu rencontrer ? ». À adapter quand les réponses seront enregistrées (étape 2).
- Le repère « un bon profil : 80 et plus » et l'« impact estimé » sont des éléments de design. Il faudra les calibrer avec la vraie analyse (étape 5).
- Le score « 86 » de la carte « Après » sur l'accueil est marqué « Exemple fictif ». Ne pas le présenter comme une promesse de résultat.

## Ce qui reste
Le plan de `docs/briefs/etape-1.md` est inchangé (étapes 2 à 9). Les décisions attendues avant l'étape 2 sont toujours ouvertes :
1. Base de données : Supabase en région UE au nom du propriétaire, ou base locale pour commencer.
2. Mesure des visites : identifiant anonyme, ou simples totaux par étape.
3. Question « Qui veux-tu rencontrer ? » : on la garde ou non.
