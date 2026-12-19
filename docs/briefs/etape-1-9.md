# Brief étape 1.9 : vraies photos à la place des silhouettes

**À transmettre à ton agent IA.**

## Contexte
MatchLift est une app web mobile qui analyse un profil de rencontre. Les étapes 1 à 1.8 sont faites : parcours complet, système de design, données fictives d'« Alex, 26 ans ». Branche : `claude/admiring-darwin-8osto0`.

## 1. Ce qui est fait
- **Photos** : les silhouettes dessinées (SVG) sont remplacées par de vraies photos Unsplash, libres de droits (licence Unsplash : usage commercial autorisé, sans attribution obligatoire).
  - Les fichiers sont dans `public/photos/`, en WebP recadré de 6 à 85 Ko.
  - Les sources sont listées dans `docs/credits-photos.md`.
- **Composant** : `src/components/Photo.tsx` remplace `FakePhoto.tsx`, qui est supprimé.
- **Accueil** : grand portrait en extérieur avec « Alex, 26 » et « 78/100 ».
- **Résultat et rapport** : vignettes réelles.
  - À garder : portrait (N°1), cuisine, salle de sport.
  - À ajouter : photo en pied.
  - À supprimer : groupe de dos, gros plan sur un verre, bar flou.
- **Choix volontaire** : les photos « à supprimer » ne montrent personne de reconnaissable, pour ne critiquer aucune vraie personne.
  - La 1re erreur gratuite devient « Ta première photo est une photo de groupe » (au lieu du selfie miroir, sans photo libre adaptée).
  - Le selfie miroir est remplacé par « Gros plan sur ton verre ».
  - Le plan du jour 1 est adapté, en FR et en EN.
- **Aperçu cliquable** : `preview/index.html` est régénéré. Chaque photo y est intégrée une seule fois, le fichier fait 583 Ko.
- **Captures** : `docs/captures/etape-1.9/`.

## 2. Comment tester
```bash
npm install
npm run dev
```
Ouvre http://localhost:3000/fr, puis regarde l'accueil, /fr/result et /fr/report.
Contrôles : `npm run lint` et `npm run build` passent sans erreur.

## 3. Ce qui reste
- **Même personne partout** : les photos « à garder » montrent des hommes différents. Pour un Alex unique, il faudra des images générées (crédits Higgsfield à recharger, environ 1 crédit par image) ou un shooting.
- **Vérification de licence** : avant le lancement public, vérifier chaque photo sur sa page Unsplash (photographe et licence).
- **Décisions toujours attendues avant l'étape 2** :
  - base de données ;
  - suivi des visites ;
  - validation de l'ordre des étapes.
