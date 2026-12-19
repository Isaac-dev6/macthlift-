# Brief étape 1.12 : composants des références complémentaires

1. FAIT
- Sources : pages BoardUI (Stat Cards, Activity Rings, Meter, Segmented Control, Chip, Carousel), Scrolltide (« Copy, paste, launch »), 3 captures Linear Mobile. La page Inspora bloque les robots : appliquée d'après la description du prompt. Structure reprise, toujours dans notre palette (aucune couleur claire de BoardUI).
- Résultat : carte « Tes 3 piliers » avec 3 anneaux concentriques (photos 38, bio 30, prompts 61) et une mini-tuile par pilier.
- Rapport :
  - sélecteur segmenté « Aujourd'hui / Après corrections » qui bascule l'anneau entre 42 et 78 ;
  - pied de chaque carte de catégorie séparé par un filet, avec la note après corrections et une pastille de variation lime (+43, +46, +11) ;
  - note de chaque photo en jauge à tirets, libellé à gauche et valeur à droite (lime à garder, rouge à supprimer).
- Écran photo :
  - photos voisines qui dépassent sur les côtés, flèches rondes semi-transparentes sur l'image ;
  - dock en pilule sous la photo : précédente, points de pagination + « 1 / 7 », suivante ;
  - chips de métadonnées sous le titre (statut, position, note) ;
  - « Critères relevés » en chips : qualités cochées en lime, défauts avec une croix rouge, à toucher une fois corrigés (la chip devient lime).
- Navigation : pilule des onglets et bouton profil rond détaché à droite (comme Linear).
- Mission : liste de la semaine dense (micro-icônes colorées, texte blanc/gris) ; chips sous le titre de la mission (15 min, Aujourd'hui, Nouvelle photo).
- Parcours : onglets segmentés « Tous / En cours / À venir » ; badges ronds 01/02/03 et grands numéros fantômes sur les cartes de niveau.
- Accueil : grain très léger, halo lime diffus derrière le titre, bandeau de 3 chiffres séparés par des filets, badges ronds 01/02/03 sur les étapes.
- Tout marche sans JavaScript (aussi dans l'aperçu). Aperçu régénéré (40 écrans). Captures dans docs/captures/etape-1.12/.

2. COMMENT TESTER
npm install
npm run dev
Ouvrir en vue mobile : /fr, /fr/result, /fr/report (toucher « Aujourd'hui »), /fr/photos (flèches, points, chips), /fr/mission, /fr/parcours (onglets).
Contrôles : npm run lint et npm run build.

3. CE QUI RESTE
- Plein écran de la photo (geste Inspora) : pas fait, la carte photo ne s'ouvre pas encore en grand.
- Les notes après corrections par catégorie (81, 76, 72) sont fictives, comme le reste.
- Même personne sur toutes les photos (images IA ou shooting).
- À décider avant l'étape 2 : la base de données, le suivi des visites et l'ordre des étapes.
