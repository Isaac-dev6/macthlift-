# Brief étape 1.8 : système de design MatchLift

**À transmettre à ton agent IA.**

## Contexte
MatchLift est une app web mobile qui analyse un profil de rencontre (Tinder, Hinge, Bumble) à partir de captures.
- Les étapes 1 à 1.7 sont faites : parcours complet, données fictives, FR et EN.
- Toujours sans compte, sans clé, sans base de données, sans IA et sans paiement réel.
- Branche : `claude/admiring-darwin-8osto0`.

Esprit : « un coach premium dans une poche ».

## 1. Ce qui est fait

### Système de design (`src/app/globals.css`, bloc `@theme` et classes `.ml-*` dans `@layer components`)
- **Couleurs** :
  - fond #0A0A0B, cartes #17181C, surface 2 #1F2126, bordure #26282E ;
  - accent unique lime #C6FF3E ;
  - texte #FFF, texte 2 #9CA3AF, étiquettes #6B7280 ;
  - rouge #FF4D4D seulement pour les erreurs du diagnostic, vert #3DDC84 très rare.
- **Interdits respectés** : aucun dégradé bleu-violet ou multicolore, aucune donnée vide. Le flou n'apparaît que sur la barre du bouton fixe (et sur les cartes verrouillées, volontairement floues).
- **Typo** : Inter 400/600/800, hébergée dans le projet (`src/app/fonts.ts`). Inter Tight et Barlow sont retirées.
  - Score : 96 px.
  - H1 : 34 px / 800.
  - H2 : 20 px / 700.
  - Texte : 15 px.
  - Étiquettes : 11 px en capitales espacées.
- **Formes** : cartes à 24 px, boutons pilule, vignettes à 16 px, marges de 20 px, zones tactiles d'au moins 48 px, quasi aucune ombre.

### Composants (`src/components/`)
- **Bouton principal** : pilule lime de 56 px, 17 px / 700, dans une barre fixe en bas (fond 85 % + flou, bordure haute). Un seul par écran, avec un léger enfoncement au clic.
- **Bouton secondaire** : pilule anthracite.
- **Carte stat** : `StatCard`.
- **Anneau de score** : `ScoreRing`, trait de 10 px, rouge sous 40 et lime au-dessus, chiffre qui compte jusqu'au score en 0,8 s.
- **Ligne de liste avec photo 56 px** : `ListRow` et `Thumb`.
- **Pastilles** : À GARDER (lime), À SUPPRIMER (rouge), N°1 (lime plein).
- **Barre de progression** : 6 px.
- **Barre de navigation** : `BottomNav`, 5 icônes au trait (Accueil, Parcours, Mission, Progrès, Profil). Elle n'apparaît que dans la zone parcours, jamais dans le tunnel d'audit.
- **Carte mission** et **swipe pour valider** : `SwipeConfirm`, utilisé seulement pour la mission.
- **Carte avant/après 42 → 78** : `BeforeAfter`.
- **Graphiques** : `Sparkline` et `AreaChart` dans `Charts.tsx`.
- **Icônes** : au trait de 1,5 px, sans emoji.

### Utilisateur fictif unique
Alex, 26 ans, partout : score 42/100 → 78/100, Lift Score 54, série de 4 jours. Données dans :
- `src/mock/analysis.ts` ;
- `src/mock/journey.ts` (nouveau).

### Écrans
- **Accueil** :
  - grand visuel photo arrondi en bas ;
  - « Ton profil te coûte des matchs. » ;
  - 3 mini cartes stat ;
  - bouton « Voir mon score » ;
  - 3 étapes avec grands numéros fantômes.
- **Questions** :
  - 4 questions, une par écran (« Qui veux-tu rencontrer ? » est retirée) ;
  - on choisit une réponse (bordure lime), puis on appuie sur « Continuer » ;
  - fine barre de progression.
- **Upload** :
  - zone pointillée avec icône appareil photo ;
  - grille de 3 par ligne et compteur « x/9 photos » ;
  - astuce sur les captures d'écran ;
  - bouton « Lancer l'analyse ».
- **Analyse** : anneau qui se remplit par étapes (Lecture des photos, Ordre et variété, Bio et prompts, Calcul du score).
- **Résultat gratuit** :
  - anneau géant 42 et « Ton profil travaille contre toi. » ;
  - exactement 2 erreurs, chacune avec une vignette et une pastille rouge ;
  - carte floutée et verrouillée ;
  - bouton « Débloquer mon diagnostic complet », sans prix.
- **Déblocage** :
  - cartes stat et liste cochée en lime ;
  - « Aucune promesse de matchs : on répare ce qui dépend de toi » ;
  - bouton « Accéder à mon diagnostic » (paiement de démo uniquement).
- **Rapport** :
  - anneau cible 78 « atteignable avec ces corrections » ;
  - photos dans l'ordre, avec leurs pastilles ;
  - bios avec un bouton Copier ;
  - 3 premières phrases ;
  - plan avec une barre par jour ;
  - bouton « Commencer mon parcours ».
- **Parcours** (nouveau) :
  - « Ton profil est réparé. Maintenant, on s'occupe de toi. » ;
  - carte Lift Score (anneau 54 et courbe) ;
  - 3 niveaux : niveau 1 terminé (78), niveau 2 en cours (« Physique et style »), niveau 3 verrouillé ;
  - bouton « Voir ma mission du jour ».
- **Mission** (nouveau) :
  - carte coach (avatar ML, cours de boxe à 19 h) ;
  - mission de 15 min, validée par un swipe ;
  - série « 4 JOURS » avec la semaine ;
  - « Demain » flouté ;
  - « 3/5 missions cette semaine ».
- **Progrès** (nouveau) :
  - avant/après 42 → 78 ;
  - courbe lime du Lift Score ;
  - historique des scans ;
  - bouton « Nouveau re-scan ».

### Mouvement
- Fondu + glissement de 200 ms entre les écrans.
- Chiffres qui comptent, anneaux et barres qui se remplissent.
- Tout est coupé si le téléphone demande moins d'animations.

### Toujours en place
- Consentement à l'upload.
- Notes de confidentialité : photos supprimées après 7 jours, résultats texte après 90 jours.
- Liens « Supprimer mes photos maintenant » et « Supprimer toute mon analyse ».

### Aperçu et captures
- L'aperçu cliquable `preview/index.html` est régénéré. Il couvre aussi les questions avec « Continuer », le swipe de la mission et la navigation du bas.
- Les captures iPhone sont dans `docs/captures/etape-1.8/`.

## 2. Comment tester
```bash
npm install
npm run dev
```
Puis ouvre http://localhost:3000/fr (ou /en). Pour tester sur téléphone, sur le même Wi-Fi : `npm run dev -- -H 0.0.0.0`, puis ouvre l'adresse IP de l'ordinateur suivie de `:3000/fr`.

À vérifier :
1. Accueil → « Voir mon score » → 4 questions (« Continuer » reste grisé tant qu'aucune réponse n'est choisie).
2. Upload : ajoute des photos, coche la case, puis « Lancer l'analyse ».
3. Analyse → résultat 42 avec 2 erreurs → déblocage (e-mail de test, case à cocher) → rapport.
4. « Commencer mon parcours » → parcours → « Voir ma mission du jour » → fais glisser la poignée lime jusqu'au bout : la mission passe à « Fait ».
5. La barre du bas mène vers Progrès (avant/après, courbe, historique).

Contrôles : `npm run lint` et `npm run build` passent sans erreur. Il n'y a aucun débordement horizontal à 390 px et 360 px de large.

Aperçu sans serveur : `npm run preview:build` (le serveur doit tourner sur le port 3000), puis ouvre `preview/index.html`.

## 3. Ce qui reste
- **Photos réalistes** : les visuels sont encore des silhouettes dessinées (SVG). Il faut des photos de banque d'images sous licence ou des images générées. C'est une décision du fondateur, aucun service externe n'a été utilisé.
- **Chiffres de l'accueil** : la mini carte « 42→78 » montre le score d'Alex, pas une moyenne. Il faudra de vrais chiffres avant le lancement, et aucun chiffre inventé ne doit être présenté comme une statistique.
- **Parcours, Mission et Progrès** : ce sont des écrans de concept du niveau 2, avec des données fictives. Aucune logique d'abonnement ni de suivi réel.
- **Entrée « Profil » de la barre du bas** : elle mène au rapport pour l'instant.
- **Décisions attendues avant l'étape 2** :
  - base de données (Supabase en Europe ou locale) ;
  - suivi des visites (identifiant anonyme ou simples totaux) ;
  - validation de l'ordre des étapes : 2 stockage et suppression à 7 jours, 3 IA, 4 paiement de test, 5 re-scan à J+7, 6 conversations.
- **Avant tout encaissement réel** : vérifier les points administratifs et contractuels personnels du fondateur.

Règles inchangées :
- aucun paiement réel ;
- aucune clé secrète ;
- aucun compte externe sans accord ;
- pas d'app native, de communauté, de chat illimité ni de génération de photos en V1.
