# Brief étape 1.7 : direction visuelle de la maquette (design uniquement)

**À transmettre à ton agent IA.**

## Contexte
MatchLift, app web mobile qui analyse un profil de rencontre (Tinder, Hinge, Bumble) à partir de captures. Étapes 1 à 1.6 faites : parcours complet avec données fictives, FR et EN, sans compte, sans clé, sans paiement réel. Branche : `claude/admiring-darwin-8osto0`.

## Ce qui a été fait (design uniquement)
On a appliqué sur tous les écrans la direction de la maquette à 3 téléphones. Aucun texte, aucune étape du parcours et aucune logique n'ont changé.
- **Fond** : noir profond uni #0A0A0B. On a retiré la grille, les points et le grain. Il reste seulement une lueur lime très légère en haut.
- **Polices** : Inter Tight pour tout le texte. Barlow Condensed pour le score géant. Les deux sont hébergées dans le projet, sans appel à Google.
- **Titres** : très grands, gras, serrés. La 2e ligne est en lime.
- **Accueil** : titre aligné à gauche, le dernier mot (« matchs. ») est en lime et souligné.
- **Logo** : « Match » en blanc, « Lift » en lime, avec une petite flèche ↗.
- **Étiquettes** : petites capitales espacées, comme « TON SCORE ».
- **Score** : énorme chiffre lime condensé « 54/100 », avec une barre et un repère à 80. Il apparaît sur l'accueil (exemple), le résultat et le rapport. L'écran d'analyse affiche aussi un pourcentage lime condensé.
- **Bouton principal** : lime plein, ~64 px de haut, coins arrondis à 18 px, texte foncé gras et flèche →.
  - Il est fixé en bas de l'écran sur l'accueil (jusqu'à sa place dans la page), l'upload, le résultat et la page avant paiement.
  - Le cercle lumineux qui tournait a été retiré.
- **Rouge #FF4D4D** : seulement pour les erreurs (libellés, « ! » cerclés, badges « à supprimer », score faible).
- **Cartes** : #16181D, coins de 22 px, bordure fine, sans halo coloré.
- **Résultat** : chaque erreur affiche une vignette à gauche (fausse photo barrée de rouge ou icône texte), le titre et un « ! » rouge cerclé. La partie verrouillée porte un cadenas cerclé de lime.
- **Accueil, avant/après** : une grande carte de profil « Avant » floutée avec des badges rouges, et une petite carte « Après » qui la chevauche (score 86, « Garder »).
- **Accueil, preuves** : les 3 preuves sont sur une ligne de 3 colonnes avec icônes (éclair, horloge, bouclier).
- **Cases à cocher** : rondes, lime une fois cochées.
- **Aperçu** : correction d'un défaut où les fausses photos s'affichaient grises (identifiants SVG en double entre écrans).

## Fichiers principaux
- `src/app/fonts.ts`
- `src/app/globals.css` (classes `.ml-*`, nouvelles `.ml-num`, `.ml-swoosh`, `.ml-alert`, `.ml-check`)
- `src/components/ScoreGauge.tsx` (réécrit) et `Logo.tsx`
- `src/components/ui.tsx`
- Pages : accueil, résultat, rapport, analyse
- `scripts/build-preview.mjs`
- Petit champ `scene` (vignette, design seulement) dans les erreurs gratuites de `src/mock/analysis.ts`

## Vérifications faites
- TypeScript, lint et build passent.
- Aucun débordement horizontal à 390 px et à 360 px (FR et EN), aucune erreur console.
- Parcours complet testé :
  - bouton bloqué tant que la case n'est pas cochée ;
  - passage FR/EN ;
  - page 404.
- Aperçu testé :
  - compteur d'images, suppression et erreurs du formulaire ;
  - les 13 boutons copier ;
  - polices chargées.
- Captures : `docs/captures/etape-1.7/`.

## Comment tester
- `npm run dev`, puis ouvrir `http://localhost:3000/fr` sur téléphone ou en vue mobile.
- Ou ouvrir l'aperçu cliquable (lien artifact).

## Ce qui reste / limites connues
- Sur l'upload, au chargement, le bouton fixé en bas cache encore le bas de la zone de dépôt (comme avant).
- Toujours en attente avant l'étape 2 :
  1. base de données : Supabase UE ou locale ;
  2. suivi des visites : identifiant anonyme ou simples totaux ;
  3. garder ou non la question « Qui veux-tu rencontrer ? ».
- À confirmer : la phrase « Erreurs : rouge #FF4D4D, utilisé, » était coupée. On l'a comprise comme « rouge uniquement pour les erreurs ».
- Ne pas commencer l'étape 2 sans validation. Ne brancher aucun paiement réel et n'utiliser aucune clé secrète sans demander.
