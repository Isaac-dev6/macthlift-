# Brief : vision MatchLift en 3 niveaux enregistrée

**À transmettre à ton agent IA.**

## Ce qui a été fait
- La vision produit d'Isaac est enregistrée dans `docs/vision.md` et liée dans le README.
- C'est la référence pour toutes les étapes suivantes.
- Aucun code n'a changé.

## Résumé de la vision
- **Promesse :** « MatchLift te rend plus attirant, en ligne et en vrai. »
- **Niveau 1, ton profil :** la V1 actuelle, plus un re-scan gratuit à J+7. Ce re-scan est la boucle virale : l'écran 42 → 78 se partage.
- **Niveau 2, toi :** un abonnement avec un Lift Score hebdo, une mission du jour (5 à 15 min), un coach du jour, un streak et un bilan hebdo. Un seul chantier à la fois : physique et style, puis aisance sociale, puis régularité.
- **Niveau 3, les vraies rencontres :** plus tard, et seulement si l'audience suit. Pas de réseau social ni de matching entre inconnus : des missions sociales réelles, des défis à deux et des recommandations d'événements.
- **Interdits :** aucune promesse de matchs, aucune notation du physique, jamais tout en même temps.

## Ce que ça change pour le plan
- **V1 :** la V1 gagne deux éléments.
  - Un re-scan à J+7.
  - Un module conversations (aide à répondre aux matchs), juste après les premiers paiements.
- **V1.5 :** les écrans du niveau 2 en données fictives (parcours, mission du jour, coach du jour), pour valider le concept.
- **Règles qui ne bougent pas :**
  - pas de compte ;
  - images supprimées à 7 jours, résultats à 90 jours ;
  - prix décidés plus tard ;
  - aucun paiement réel ni aucune clé secrète sans demander.

## En attente avant l'étape 2
1. Base de données : Supabase UE ou locale.
2. Suivi des visites : identifiant anonyme ou simples totaux.
3. Garder ou non la question « Qui veux-tu rencontrer ? ».
4. Nouveau point : où placer le re-scan J+7 et le module conversations dans les étapes (proposition ci-dessous).

## Proposition d'ordre (à valider)
- **Étape 2 :** stockage réel (selon le choix de base de données) et suppression des images à 7 jours.
- **Étape 3 :** vraie analyse IA.
- **Étape 4 :** paiement de test.
- **Étape 5 :** re-scan J+7 avec l'écran de progression partageable. Il réutilise le lien secret : pas besoin de compte.
- **Étape 6 :** module conversations.
- **Puis V1.5 :** écrans fictifs du niveau 2.
