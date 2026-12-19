# Brief étape 1.11 : finition sur les 6 écarts avec les captures de référence

1. FAIT
- Densité : texte plus petit (corps 14 px, titres 28 px), listes serrées, bouton principal 52 px.
- Cartes : léger dégradé éclairé par le haut, fin liseré, textures (grille de points, mosaïque de pixels), lueur colorée en bas des cartes de catégorie.
- Listes : vignettes rondes avec la pastille de statut posée dessus, une ligne de détail, score et petite jauge segmentée à droite.
- Boutons dans les cartes : tuiles avec l'icône au-dessus du texte (« C'est parti », « Version courte »).
- Haut d'écran : barre propre aux écrans de l'app (photo d'Alex cerclée de lime ou retour, nom de l'écran en pilule avec icône, langue). Le logo reste sur l'accueil et le tunnel.
- Coach : carte claire au texte sombre, marque du coach à nous (disque lime, double chevron vers le haut) posée sur la carte mission, actions rapides dans une carte claire avec boutons lecture noirs.
- Anneaux de score : relief, lueur et petit repère blanc en fin d'arc ; valeurs voisines estompées autour des anneaux de catégorie.
- iPhone : police système d'Apple (SF Pro) en premier, comme une app iOS ; Inter ailleurs. Barre du bas en verre dépoli.
- Toujours pas copié : chiffres en points, mascotte et logo de l'app de référence.
- Aperçu régénéré (40 écrans). Captures dans docs/captures/etape-1.11/.

2. COMMENT TESTER
npm install
npm run dev
Ouvrir sur iPhone ou en vue mobile : http://localhost:3000/fr/result, /fr/report, /fr/photos, /fr/mission, /fr/progres, /fr/parcours.
Contrôles : npm run lint et npm run build.

3. CE QUI RESTE
- Même personne sur toutes les photos (images IA ou shooting).
- Écran « carte à collectionner » (optionnel).
- À décider avant l'étape 2 : la base de données, le suivi des visites et l'ordre des étapes.
