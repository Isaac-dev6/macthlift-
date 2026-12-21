# Brief étape 2 : stockage réel

1. FAIT
- Base Supabase : 4 tables (`analyses`, `images`, `payments`, `events`), schéma dans `supabase/migrations/`. Aucune lecture ni écriture publique : sécurité au niveau ligne activée sans aucune règle, droits retirés à la clé publique. Tout passe par les routes serveur de l'app (clé secrète). Testé : la clé publique est refusée sur les 4 tables, en lecture comme en écriture.
- Photos : bucket privé `photos`. Chaque photo est redressée, réduite à 1600 px maximum et ré-encodée en JPEG sans aucune métadonnée (EXIF, GPS, appareil) avant d'être stockée. Affichage par URL signée valable 10 minutes. Testé avec des photos de 3000×2000 contenant une position GPS : stockées en 1600×1067, sans EXIF ni GPS.
- Lien secret : `/fr/r/<secret>` (ou `/en/r/<secret>`), dans le chemin, jamais en paramètre. Il marche dans les deux langues, et le bouton de langue garde le lien. Seule l'empreinte SHA-256 du secret est en base. Pages privées : non indexées, aucun Referer envoyé.
- Parcours branché : questions → upload (photos + réponses + case « 18 ans et mes propres photos ») → analyse en cours → résultat gratuit via le lien secret → écran de déblocage. La case 18+ est aussi exigée par le serveur, et l'heure du consentement est enregistrée.
- Le résultat reste fictif (Alex, 42/100) mais il est stocké pour de vrai, en français et en anglais. Seuls le score, le verdict, les 3 piliers et les 2 erreurs partent au navigateur ; le diagnostic complet reste en base. La première erreur montre la vraie première photo de l'utilisateur.
- Mesure des visites : totaux par jour, langue et étape uniquement (visites, analyses commencées, envois terminés, résultats gratuits vus, clics de déblocage). Pas d'identifiant, pas de cookie, pas d'IP.
- Suppression immédiate : les boutons « Supprimer mes photos maintenant » et « Supprimer toute mon analyse » marchent pour de vrai (fichiers et lignes effacés, le lien ne marche plus).
- Suppression programmée : toutes les heures, pg_cron appelle la fonction `purge-expired`. Elle efface les photos de plus de 7 jours, puis les analyses de plus de 90 jours avec leurs paiements. Prouvé avec des dates forcées (`docs/preuves/etape-2-test-suppression.txt`) :
  - photos de 8 jours effacées, résultat gardé ;
  - analyse de 91 jours effacée avec sa photo et son paiement ;
  - analyse du jour intacte ;
  - pg_cron déclenche bien la tâche tout seul.
- La question « Qui veux-tu rencontrer ? » n'existait plus dans le questionnaire ni dans les traductions : rien à retirer.
- Design inchangé. Seuls quelques textes ont été corrigés pour dire vrai : note d'envoi des photos, messages d'erreur, phrase « garde ce lien », et « métadonnées retirées avant le stockage » sur la page Confidentialité.
- Sans Supabase configuré, l'app reste en mode démo comme avant (l'aperçu cliquable est généré ainsi).
- Vérifié : `npm run lint` et `npm run build` OK ; `npm run test:storage` 36/36 et `npm run test:purge` 9/9 en local (`docs/preuves/`) ; aperçu régénéré (40 écrans), tests de l'aperçu OK.

2. COMMENT TESTER
Il faut Docker.
npm install
npx supabase start
cp supabase/functions/.env.example supabase/functions/.env
npx supabase stop && npx supabase start
npx supabase status   (noter API_URL et SECRET_KEY)
Créer .env.local avec SUPABASE_URL=http://127.0.0.1:54321 et SUPABASE_SECRET_KEY=<SECRET_KEY>
npm run build && npm start
Puis dans un autre terminal : npm run test:storage et npm run test:purge
À la main : /fr → questions → ajouter des photos → cocher la case → « Lancer l'analyse ». Le résultat s'ouvre sur /fr/r/<secret>. Tableau de bord local : http://127.0.0.1:54323.

3. CE QUI RESTE
Actions à faire toi-même sur ton compte (je n'ai rien créé) :
- Créer le projet Supabase, région UE (Frankfurt ou Paris), dans ton organisation.
- Lier et envoyer le schéma : npx supabase login, npx supabase link --project-ref <ref>, npx supabase db push.
- Déployer la fonction : npx supabase functions deploy purge-expired --no-verify-jwt.
- Choisir un secret de purge aléatoire, puis le déclarer avec npx supabase secrets set PURGE_SECRET=<valeur> et dans le Vault (2 lignes SQL, détaillées dans le README).
- Mettre SUPABASE_URL et la clé secrète (sb_secret_…) dans les variables de l'hébergeur de l'app (hébergeur pas encore choisi).
Ensuite :
- Étape 3 : l'analyse IA remplace le résultat fictif (src/lib/storage/placeholder-result.ts).
- Étape 4 : paiement de test. Aujourd'hui, le déblocage depuis un vrai résultat mène encore au diagnostic de démo (Alex).
- Pas encore de limite de débit sur l'envoi de photos et sur la mesure : à ajouter avant la mise en ligne publique.
- Un lien inconnu ou supprimé affiche « Page introuvable », mais la page répond 200 (contenu envoyé en flux). Elle n'est jamais indexée.
- Le bandeau « Démo : toutes les données sont fictives » reste tant que le résultat est fictif.
