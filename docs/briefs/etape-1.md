# Brief MatchLift : étape 1 terminée

## Le projet en une phrase
MatchLift est une application web mobile (pas d'app native) qui analyse le profil de dating (Tinder, Hinge, Bumble) d'hommes de 20 à 35 ans en France et aux États-Unis : score sur 100 et 2 erreurs gratuits, puis diagnostic complet payant.

## Parcours utilisateur (figé)
accueil → questions → upload → analyse → résultat gratuit → écran avant paiement → résultat complet.

## Décisions déjà prises
- **Langues** : français et anglais dès la V1, un seul produit. Les textes sont dans des fichiers de traduction.
- **Comptes** : aucun compte en V1. Accès par lien secret, e-mail collecté au moment du paiement.
- **Score** : évalue l'exécution du profil (qualité et ordre des photos, variété, bio). Jamais le physique ni l'attractivité du visage.
- **Ton** : coach direct, franc mais jamais humiliant (« Cette photo te coûte des matchs », pas « tu es moche »).
- **Conservation** : images supprimées automatiquement après 7 jours, résultats texte après 90 jours, suppression immédiate possible par l'utilisateur.
- **Modèle IA** : tester d'abord le modèle le plus qualitatif, puis comparer avec le moins cher sur un jeu de profils de test.
- **Mesure** : 6 étapes à suivre (visite, début d'analyse, upload terminé, résultat vu, paiement commencé, paiement réussi).

## Pas encore décidé : ne rien figer
- **Prix** : aucun prix dans le produit. Libellé neutre « Débloquer mon diagnostic complet ». Le prix se règle via `unlockPriceLabel` dans `src/config/product.ts` (actuellement `null`, donc rien n'est affiché).
- **Prestataire de paiement et entité juridique** : rien de branché. Ne pas s'enfermer dans Stripe, Paddle ou Lemon Squeezy.
- **Nom de domaine** : pas acheté. « MatchLift » est un nom de travail.

## Règles de travail
- Petites étapes. Après chaque étape : ce qui est fait, comment tester, ce qui reste, plus un brief comme celui-ci.
- Ne créer aucun compte externe et n'utiliser aucune clé secrète sans l'accord explicite du propriétaire.
- Pas d'app native, pas de communauté, pas de chat illimité, pas de génération de photos en V1.

## Ce qui a été fait à l'étape 1
Le squelette mobile de l'application, avec **uniquement des données fictives** : pas de base de données, pas d'upload réel, pas d'IA, pas de paiement, pas de clé.
- **Stack** : Next.js 16.5 (App Router, `cacheComponents` activé), TypeScript, Tailwind CSS 4, next-intl 4.
- **Écrans, tous reliés** : accueil, 5 questions (une par écran), upload, analyse en cours, résultat gratuit, avant paiement, résultat complet, confidentialité, CGV/mentions légales, 404 et erreur.
- **Adresses** : `/fr/...` et `/en/...`. La racine `/` redirige selon la langue du navigateur.
- **Questions posées** : application, tranche d'âge, qui la personne veut rencontrer, ce qu'elle cherche, nombre de matchs par semaine.
- **Paiement** : un point d'intégration indépendant du prestataire (`src/lib/payments/`, interface `PaymentProvider`). Le seul prestataire branché est « demo », qui ne prend aucun argent.
- **Aperçu cliquable** : un fichier unique, `preview/index.html`, généré depuis la vraie app par `npm run preview:build`. Il permet de voir l'app sur téléphone sans rien installer.

## Carte des fichiers
| Quoi | Où |
|---|---|
| Textes FR / EN | `messages/fr.json`, `messages/en.json` (accueil = bloc `home`, textes provisoires) |
| Réglages produit (démo, prix, conservation, limites) | `src/config/product.ts` |
| Écrans | `src/app/[locale]/<écran>/page.tsx` |
| Composants partagés | `src/components/` |
| Données fictives | `src/mock/analysis.ts` |
| Paiement | `src/lib/payments/` et `src/app/[locale]/unlock/actions.ts` |
| Langues | `src/i18n/`, `src/proxy.ts` |
| Couleurs | bloc `@theme` dans `src/app/globals.css` |

## Points techniques à connaître
- **Next.js 16.5 diffère des versions plus anciennes.** Avant d'écrire du code, lire la doc dans `node_modules/next/dist/docs/` (voir `AGENTS.md`) :
  - le fichier `middleware` s'appelle maintenant `proxy` ;
  - `error.tsx` reçoit `retry` ;
  - les types `PageProps` et `LayoutProps` sont globaux.
- **Chaque page commence par `await resolveLocale(params)`** (`src/i18n/locale-param.ts`), pour valider la langue et permettre le rendu statique.
- **Une clé de traduction manquante fait échouer la compilation** (typage dans `src/global.d.ts`).
- **Ne jamais envoyer de contenu payant au navigateur avant le paiement.** L'aperçu flouté du résultat gratuit est fait de formes vides, pas du vrai contenu.
- **Les champs du formulaire de paiement sont contrôlés.** React 19 vide les champs non contrôlés après chaque action de formulaire, ce qui effaçait l'e-mail en cas d'erreur.

## Comment tester
- **Avec Node.js 20 ou plus** : `npm install`, puis `npm run dev`, puis ouvrir http://localhost:3000.
- **Vérifications** : `npm run lint` et `npm run build` passent sans erreur.
- **Sans rien installer** : ouvrir `preview/index.html`, ou la version créée dans Claude.

## Ce qui reste (plan)
1. **Étape 2** : enregistrer le questionnaire et les événements de mesure en base. Mettre le lien secret dans le chemin de l'adresse (ex. `/fr/report/<lien>`) et non après un « ? » : aujourd'hui le changement de langue efface la partie après le « ? », donc un lien secret placé là serait perdu.
2. **Étape 3** : upload réel (compression, suppression des métadonnées EXIF dont le GPS, stockage privé, limites).
3. **Étape 4** : fausse analyse reliée au vrai flux (statut d'avancement interrogé régulièrement).
4. **Étape 5** : vraie analyse IA. Le score est calculé par le code à partir de critères notés par l'IA. À régler sur 15 à 20 profils de test. Nécessite une clé API, avec accord.
5. **Étape 6** : paiement en mode test, avec le prestataire choisi.
6. **Étape 7** : génération payante (bios, premières phrases, plan d'action).
7. **Étape 8** : suppression automatique et manuelle, pages légales finales, limite d'analyses gratuites par adresse IP.
8. **Étape 9** : tableau de l'entonnoir de conversion et tests mobiles.

## Décisions attendues avant l'étape 2
1. **Base de données** : projet Supabase en région UE au nom du propriétaire, ou base locale sans compte pour commencer.
2. **Mesure des visites** : identifiant anonyme sans consentement (cadre d'exemption de la CNIL, à vérifier), ou simples totaux par étape.
3. **Question « Qui veux-tu rencontrer ? »** : on la garde ou non.
