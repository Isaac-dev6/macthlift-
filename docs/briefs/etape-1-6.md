# Brief MatchLift : étape 1.6 (couleurs imposées + composants WIT) terminée

## Contexte en une phrase
MatchLift est une application web mobile qui analyse le profil de dating (Tinder, Hinge, Bumble) d'hommes de 20 à 35 ans : score sur 100 et 2 erreurs gratuits, puis diagnostic complet payant. Les étapes 1 et 1.5 sont décrites dans `docs/briefs/`. L'étape 1.6 remplace le design de l'étape 1.5.

## Demande du propriétaire
1. Utiliser exactement ces couleurs :
   - fond `#0A0A0B` ;
   - cartes `#16181D` ;
   - accent lime `#C6FF3E` ;
   - texte `#FFFFFF` ;
   - texte secondaire `#9CA3AF` ;
   - erreurs `#FF4D4D`.
2. Reprendre les composants et la structure du site wit-immobilier.fr (un site du propriétaire), adaptés à MatchLift. Seuls le style et la structure ont été repris : aucun logo, nom ni contenu de WIT dans MatchLift.

## Ce qui n'a PAS changé
- Le parcours : accueil → 5 questions → upload → analyse → résultat gratuit → avant paiement → résultat complet.
- La logique : données fictives uniquement. Pas de base de données, pas d'upload réel, pas d'IA, pas de paiement, pas de clé.
- FR et EN. Aucun prix affiché.

## Composants repris de WIT (version sombre, accent lime)
Ils sont tous dans `src/app/globals.css` (classes `.ml-*`) et `src/components/ui.tsx`.
- Typographie : Montserrat pour tout le texte, Geist Mono pour les petits libellés en majuscules (`.ml-mono`, jamais sous 13 px). Les deux sont hébergées dans le projet (`src/app/fonts.ts`, paquets `@fontsource-variable`), sans appel à Google.
- `Tag` (`.ml-tag`) : étiquette de section en pilule en relief dans un rail creusé. Exemples : « Diagnostic gratuit », « Photos ».
- `Title` / `SectionHead` (`.ml-title`) : titre en deux tons, première ligne blanche et deuxième ligne grise, avec un point final. Exemple : « Tes photos, classées. / De la meilleure à la pire. »
- `CtaLink`, `ctaClass` + `CtaLayers` (`.ml-cta`) : bouton pilule avec dégradé lime, ombres en couches, anneau de lumière qui tourne et flèche ↗. Variantes `dark` et `light`. Le texte du bouton est dans `<span data-label>` (le script de l'aperçu s'en sert).
- `Card` (`.ml-card`) : carte arrondie à 28 px, bordure fine, ombre douce. `Panel` (`.ml-panel`) : carte avec halo lime, ou rouge (`tone="bad"`).
- `.ml-pill` : petite puce (compteurs « 01 / 04 », boutons Copier). `.ml-round` : bouton rond de 44 px (langue, retour, statut).
- `.ml-rail` : carrousel horizontal de cartes, avec la mention « Glisse les cartes ».
- `.ml-dots` : trame de points. `.ml-hero-bg` : grille en perspective avec une lueur lime. `.ml-grain` : grain de film sur toute la page.
- Accordéon de FAQ (`details`/`summary`, bouton + qui pivote) : pages Confidentialité et CGV.
- Pied de page en grande carte arrondie, avec des titres en mono.

## Écrans
- Accueil :
  - titre en majuscules centré sur la grille en perspective ;
  - cartes de profil avant/après sur la trame de points ;
  - bouton ;
  - preuve en mono ;
  - carrousel « Ce que tu vas découvrir » (4 cartes illustrées) ;
  - exemple de résultat dans un panneau lumineux (jauge et erreurs séparées par des filets) ;
  - carte finale avec bouton.
- Questions : compteur mono « 01 / 05 », barre en 5 segments, réponses en grandes cartes avec bouton rond.
- Upload : bouton retour rond et tag sur la même ligne, titre en deux tons, zone d'ajout en panneau lumineux, guide en 3 cartes, bouton fixe en bas.
- Analyse : grille en perspective, anneau animé, étapes dans une seule carte à filets (numéro mono, statut rond).
- Résultat gratuit :
  - jauge, puis le verdict en titre deux tons (« Profil sous-exploité. » en rouge) ;
  - erreurs en panneaux rouges : « ERREUR 01 » en mono et « IMPACT ESTIMÉ · FORT » à droite ;
  - liste verrouillée numérotée ;
  - bouton fixe sans prix ;
  - suppression discrète.
- Avant paiement : liste des inclus dans un panneau, champ e-mail en pilule, bouton pilule.
- Résultat complet :
  - résumé du score avec sous-scores ;
  - carrousel des photos classées ;
  - ordre recommandé ;
  - bios avec bouton Copier ;
  - 10 premières phrases dans une seule carte à filets ;
  - plan d'action à cocher.

## Comment tester
- `npm install`, puis `npm run dev`, puis ouvrir http://localhost:3000. Ou ouvrir `preview/index.html`, qui contient les polices.
- Captures iPhone : `docs/captures/etape-1.6/`.
- Vérifications passées :
  - `npx tsc --noEmit`, `npm run lint` et `npm run build` sans erreur ;
  - parcours complet automatisé sur iPhone 13 ;
  - aperçu cliquable testé de bout en bout ;
  - aucune erreur console ;
  - aucun débordement horizontal à 390 px et à 360 px.

## Points d'attention
- Sur l'écran d'upload, la barre du bouton fixé en bas passe par-dessus le bas de la zone d'ajout tant qu'on n'a pas fait défiler la page.
- La phrase « On regarde ce qu'elle voit » ne convient pas si la personne a répondu « Des hommes » à la question « Qui veux-tu rencontrer ? ». À adapter à l'étape 2.
- Le repère « 80 et plus » et l'« impact estimé » sont des éléments de design. Ils seront calibrés avec la vraie analyse (étape 5).

## Ce qui reste
Le plan est inchangé (étapes 2 à 9, voir `docs/briefs/etape-1.md`). Décisions attendues avant l'étape 2 :
1. Base de données : Supabase UE au nom du propriétaire, ou base locale pour commencer.
2. Mesure des visites : identifiant anonyme, ou simples totaux par étape.
3. Question « Qui veux-tu rencontrer ? » : on la garde ou non.
