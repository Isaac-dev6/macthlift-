# Brief étape 1.10 : finition d'après des captures d'app réelles

**À transmettre à ton agent IA.**

## Contexte
MatchLift est une app web mobile qui analyse un profil de rencontre.
- Étapes 1 à 1.9 faites : parcours complet, système de design, vraies photos d'exemple, utilisateur fictif « Alex, 26 ans » (42 → 78).
- Branche : `claude/admiring-darwin-8osto0`.
- Le fondateur a fourni 14 captures d'une app de coaching sportif comme référence de finition.
- Ces captures restent hors du dépôt : elles ne sont pas à nous.
- On a repris les principes de composants, adaptés à notre palette (noir, lime #C6FF3E, rouge seulement pour les erreurs), sans copier leurs images, leur logo ni leurs chiffres « en matrice de points ».

## 1. Ce qui est fait

### Navigation du bas (zone parcours seulement)
- Pilule sombre flottante, détachée des bords.
- L'onglet actif est une pilule blanche avec son nom, les autres sont des icônes seules.
- À droite, la photo ronde d'Alex mène au profil.
- La barre est sortie de l'écran animé : avant, l'animation d'entrée cassait sa position fixe.

### Résultat gratuit
- Anneau géant 42, puis l'étiquette « TON SCORE » dessous et une fine vague lime décorative.
- Carte de verdict avec un bouton pilule sombre et une icône ronde, « Voir mes 2 erreurs », qui fait défiler jusqu'aux erreurs.
- Deux mini cartes avec un gros chiffre : qualité photos 38, bio 30.

### Rapport complet
- 3 grandes cartes par catégorie (Photos 38, Bio 30, Prompts 61), chacune avec un anneau et une phrase dont le mot-clé est dans une pilule : « Tes [photos] sont à revoir ».
- Chaque photo affiche :
  - une vignette et le problème ;
  - à droite, une pastille ronde : coche lime, « 1 », croix rouge ou « + » pointillé ;
  - un mot de statut en couleur et un gros score ;
  - une barre segmentée de 24 segments, lime ou rouge.
- Un lien « Voir mon ordre idéal en grand » ouvre le nouvel écran.

### Nouvel écran `/fr/photos` (ordre idéal et détail d'une photo)
- La photo en grand (4:5, coins arrondis à 24 px).
- Les constats de l'analyse sont posés dessus en pilules sombres (point lime = bon, point rouge = problème), reliés par un fil fin à un point sur l'image. Exemples : « Visage net », « Floue », « De dos ».
- Statut en bas à gauche de la photo, titre et ligne d'info, deux boutons pilules blancs Précédente / Suivante.
- Un carrousel de vignettes dans l'ordre recommandé ; la photo choisie a un épais contour blanc.
- Tout marche sans JavaScript (boutons radio + CSS), donc aussi dans l'aperçu.

### Mission (concept niveau 2)
- En haut : la flamme de série avec le compteur « 4 », et un petit anneau lumineux « 3/5 ».
- Grand titre « On fait quoi, Alex ? ».
- Conversation :
  - la question d'Alex en bulle ;
  - la réponse du coach en carte, avec les mots importants en gras ;
  - deux boutons : « C'est parti » (défile jusqu'à la mission) et « Version courte » (bascule le texte).
- La mission avec son swipe.
- « Cette semaine » : 5 lignes avec une coche lime quand c'est fait, la mission du jour entourée, celle de demain floutée avec un cadenas, puis une barre épaisse et lumineuse.
- Actions rapides : vignette, titre et bouton lecture rond.

### Progrès
Les deux anneaux de l'avant/après sont reliés par un connecteur « +36 ».

### Données fictives
Toujours les mêmes, dans `src/mock/analysis.ts` et `src/mock/journey.ts` :
- un score par photo ;
- les constats et leur position sur chaque photo ;
- les catégories ;
- la semaine de missions et le texte du coach.

### Aperçu et captures
- Aperçu cliquable régénéré : 40 écrans, 1,26 Mo.
- Captures dans `docs/captures/etape-1.10/`.

## 2. Comment tester
```bash
npm install
npm run dev
```
Ouvre http://localhost:3000/fr/result, puis /fr/report, /fr/photos, /fr/mission, /fr/progres et /fr/parcours.

À vérifier :
- Sur /fr/photos : touche une vignette, puis Suivante / Précédente.
- Sur /fr/mission : « Version courte », « C'est parti », puis le swipe.

Contrôles : `npm run lint` et `npm run build` passent sans erreur, sans débordement à 390 px et 360 px.

## 3. Ce qui reste
- **Même personne partout** : les photos « à garder » montrent encore des hommes différents. Il faudra des images générées ou un shooting.
- **Écran de révélation façon « carte à collectionner »** : idée optionnelle de la référence, pas faite.
- **Scores par photo, constats et catégories** : fictifs. Ils viendront de l'analyse IA (étape 3).
- **Décisions attendues avant l'étape 2** :
  - base de données ;
  - suivi des visites ;
  - validation de l'ordre des étapes.
- **Règles inchangées** : aucun prix affiché, aucun paiement réel, aucune clé, aucune base ni IA branchée.
