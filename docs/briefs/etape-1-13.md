# Brief étape 1.13 : refonte au style de l'app Upgrade

1. FAIT
- Palette reprise des écrans Upgrade : fond noir pur, cartes #111113 à trame de points fins, tuiles #1F1F21, accent vert d'eau (#3DE3A6) à la place du lime, bleu (#3D63F0) et violet (#6947CE) en couleurs secondaires. Bouton principal blanc à texte noir.
- Composants refaits sur le modèle Upgrade :
  - en-tête pleine largeur : avatar dans un anneau bleu à gauche, icône + titre au centre, langue à droite ;
  - barre d'onglets : une seule pilule grise en verre, onglet actif en pilule blanche, avatar dans la pilule ;
  - anneaux de score : bord sombre, piste grise, dégradé lumineux, aiguille blanche, petite légende en italique ;
  - chiffres en points (score 42 sur l'écran résultat) et onde lumineuse sous le score ;
  - pastille du coach : boule bleu-violet ;
  - titre chromé (dégradé argent) et bouton pilule sombre.
- Résultat : grand 42 en points, onde, carte verdict avec « Voir mes 2 erreurs », carte « Tes 3 piliers » (barre violette, courbe, 3 tuiles dont la plus faible en violet), 2 cartes chiffres.
- Rapport : en-tête profil (photo d'Alex dans un anneau, nom + score chromé, « DIAGNOSTIC COMPLET »), onglets soulignés « Après corrections / Aujourd'hui », cartes de catégorie avec lueur en bas (violet, vert, bleu), carte « Détail du score » (5 barres), cartes « performance » des photos.
- Mission : bande des jours avec dates (L 14 … D 20, aujourd'hui en surbrillance), question en bulle claire, réponse du coach en carte sombre, mission sans carte (« ● MISSION DU JOUR » + 0 %, très grand titre, chips grises), swipe en verre avec poignée blanche, liste de la semaine en lignes à vignette.
- Progrès : « RE-SCAN J+7 » et « +36 » chromés sur une mosaïque de pixels, accolade qui se sépare vers 2 anneaux (Avant 42 en bleu, Après 78 en vert), phrase et bouton « Parler à ton coach ».
- Pas repris, volontairement : la mascotte d'Upgrade, son logo et sa marque (« 50% », « UPGRADE ») et ses images (corps 3D, exercices, photos). Nos photos restent celles de la banque gratuite.
- Vérifié : lint et build OK, aucun débordement à 390 et 360 px (FR et EN), tests de l'aperçu OK. Aperçu régénéré (40 écrans). Captures dans docs/captures/etape-1.13/.

2. COMMENT TESTER
npm install
npm run dev
Ouvrir en vue mobile : /fr/result, /fr/report (toucher « Aujourd'hui »), /fr/mission (glisser pour valider), /fr/progres, /fr/parcours, /fr/photos.
Contrôles : npm run lint et npm run build.

3. CE QUI RESTE
- Police : sur iPhone, c'est la police système d'Apple (comme Upgrade) ; les captures sont faites sous Linux avec Inter, d'où un rendu un peu différent.
- Plein écran de la photo : pas fait.
- Même personne sur toutes les photos (images IA ou shooting).
- À décider avant l'étape 2 : la base de données, le suivi des visites et l'ordre des étapes.
