# Socle mathématique v2 — suite à l'audit du 24 décembre 2026

## Périmètre
25 micro-leçons, 75 exemples résolus originaux et 50 exercices corrigés, répartis dans les six unités F01–F06 du parcours existant. Les 62 leçons CSSC et 514 QCM d'origine, les six QCM historiques du socle, les anciens compléments, les huit MP3 et leurs scripts sont conservés. Les exemples sont fictifs, non des données professionnelles réelles.

| Unité | Micro-leçons | Compétences | Épreuve |
|---|---:|---|---:|
| F01 | 5 | Opérations, unités, décimales, fractions, signes, proportionnalité | 10 |
| F02 | 3 | Variations signées et relatives, points, volumes | 9 |
| F03 | 3 | Tableaux, graphiques et agrégation | 8 |
| F04 | 4 | Moyenne, médiane, mode, dispersion, quartiles et écarts | 9 |
| F05 | 4 | Puissances, racines, équations, variance population/échantillon | 9 |
| F06 | 6 | Probabilités conditionnelles, distributions, échantillonnage, IC et tests | 12 |

Chaque épreuve a sept variantes (nombres modifiés et choix tournants ; certaines réponses numériques peuvent rester identiques entre variantes). 57 questions par série, 399 clés de réponse contrôlées. Validation : au moins 80 % sans aucune erreur sur les questions essentielles. Ne pas répondre au hasard, préparer les calculs sur papier ; correction seulement après soumission complète, nouvelle variante et liens vers les leçons associées aux erreurs. Le test vérifie les réponses, non un raisonnement oral ni une compétence professionnelle certifiée. Les variantes sont déterministes, non un examen surveillé.

Les anciennes validations fondées sur un QCM unique restent dans les données locales (avec l'ancienne étape, réponse et date). Elles ne sont plus comptabilisées comme maîtrise v2. Les statuts d'écoute et d'étude sont indépendants ; la sauvegarde, l'export/import et les révisions existants continuent d'utiliser le même stockage.

Les graphiques et tableaux sont originaux : fractions illustrées, tableaux et barres, courbe chronologique, histogramme à classes égales, points de dispersion, tableau des écarts au carré, arbre de probabilités et distribution discrète.

Les sources sont citées à chaque micro-leçon : OpenStax *Prealgebra 2e* (2020), NIST/SEMATECH e-Handbook (histogramme, position, dispersion, intervalles et tests), MIT OCW 18.05 (printemps 2022). Le cours écrit d'inférence utilise un modèle normal simplifié avec écart-type de population connu, puis un test binomial unilatéral exact ; les chapitres CSSC avancés restent nécessaires.

## Contrôles
- `node qa.cjs` : PASS, 62 leçons, 514 questions, régression des examens et fonctions simulées.
- `node qa_multimodal_unit.cjs` : PASS, 8 MP3, lecture simulée et séparation de progression.
- `python audit_foundations.py` : 68 contrôles numériques historiques, 8 fichiers/durées.
- `node qa_math_v2.cjs` : PASS pour les 399 clés, migration, test incomplet, échec malgré 90 % avec notion essentielle incorrecte, nouvelle variante, historique, validation et révision ciblée. Le lancement Chromium dans l'environnement local est bloqué (exécutable absent) ; la partie navigateur automatisée n'a pas pu être exécutée. Vérification sur GitHub Pages par navigateur distant : sommaire renforcé, F01, illustration des fractions et affichage des 10 champs de l'évaluation ; aucune fausse validation déposée dans la progression de l'utilisateur.
- Les exemples résolus sont conçus et relus mais ces tests n'établissent pas une vérification automatique exhaustive de chaque phrase. Aucun test d'apprentissage réel chez un élève.

## Audio et professeur
Les MP3 existants restent des introductions/synthèses. Aucune modification du script d'un fichier audio existant. Nouveaux enregistrements à réaliser pour les micro-leçons non couvertes dans la matrice ; contrôle auditif exact des anciens fichiers toujours non confirmé. Le contexte transmis manuellement à ChatGPT inclut désormais la micro-leçon courante ; aucune API payante activée. L'architecture optionnelle d'API existante n'a pas été modifiée.

## Capsules complémentaires publiées
- Les décimales et les fractions, vraiment depuis zéro (6 min 12 s) — 15 chapitres, étapes 2, 3 de F01; fichier MP3 décodé et contrôlé sur le plan technique. Script fourni au moteur vocal, pas une transcription vérifiée à l’oreille.
- Nombres négatifs, écarts et ordre des opérations (6 min 49 s) — 16 chapitres, étapes 4 de F01; fichier MP3 décodé et contrôlé sur le plan technique. Script fourni au moteur vocal, pas une transcription vérifiée à l’oreille.

Voir `MATHS_AUDIO_COVERAGE.csv` pour distinguer précisément la couverture écrite et l’audio approfondi. Aucun ancien MP3 remplacé.

### Compléments F01 et F02
- Compter, comprendre les unités et calculer (3 min 51 s) — 10 chapitres, étapes 1 de F01 ; fichier MP3 décodable, contrôle des durées, niveaux et silences.
- Les pourcentages et la règle de trois (4 min 43 s) — 12 chapitres, étapes 5 de F01 ; fichier MP3 décodable, contrôle des durées, niveaux et silences.
- Mesurer une amélioration : écarts, points et taux (6 min 38 s) — 16 chapitres, étapes 1, 2, 3 de F02 ; fichier MP3 décodable, contrôle des durées, niveaux et silences.

Les 8 micro-leçons de F01–F02 ont désormais un approfondissement dédié ; 17 restent à couvrir précisément en F03–F06. Les synthèses précédentes sont conservées et positionnées après les approfondissements de F01 et F02. Chaque épisode a un titre explicite dans le catalogue. Les scripts originaux fournis sont conservés comme référence, l’écoute de vérification des mots et de la voix n’a pas pu être effectuée.

Contrôles du lot : 101 calculs contrôlés (dont 33 nouveaux), 13 fichiers audio et durées, 62 leçons et 514 QCM conservés ; tests multimodaux et tests de maîtrise simulés réussis. Le navigateur Chromium local reste indisponible.

### Compléments F03 et F04
- Lire les tableaux et graphiques sans se tromper (5 min 55 s) — 14 chapitres, étapes 1, 2, 3 de F03 ; MP3 décodé, niveaux et silences contrôlés.
- Moyenne, médiane, mode et dispersion (6 min 49 s) — 16 chapitres, étapes 1, 2, 3, 4 de F04 ; MP3 décodé, niveaux et silences contrôlés.

15 micro-leçons sur 25 sont couvertes par un approfondissement. Les 10 dernières concernent les symboles, la variance, les probabilités et l’inférence. Exemples vérifiés, dont le paradoxe de Simpson (changement de mélange des groupes) ; contrôle auditif non confirmé.

Contrôles du lot F03–F04 : 136 calculs sélectionnés réussis (+35), 15 fichiers audio et durées vérifiés, tests de régression et de navigation simulée réussis. La mise en ligne de F01–F02 (13 épisodes) a été vérifiée sur Pages : les trois nouveaux MP3 ont été chargés par le navigateur sans erreur.


### Compléments F05-puissances-equations, F05-variance-ecart-type
- Puissances, racines et équations : calculer pas à pas (6 min 03 s) — 12 chapitres, micro-leçons 1, 2 de F05 ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal. Script fourni à la génération, non transcription vérifiée à l’oreille.
- Variance et écart-type : population et échantillon (7 min 10 s) — 15 chapitres, micro-leçons 3, 4 de F05 ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal. Script fourni à la génération, non transcription vérifiée à l’oreille.

19/25 micro-leçons approfondies, 17 fichiers audio disponibles ; durée cumulée 96.9 min. Les révisions audio et les cours principaux CSSC restent à produire. Aucun enregistrement précédent modifié.


### Compléments F06-probabilites, F06-distributions-echantillons
- Probabilités, événements et arbres de probabilités (6 min 59 s) — 14 chapitres, micro-leçons 1, 2 de F06 ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal. Script fourni à la génération, non transcription vérifiée à l’oreille.
- Distributions et échantillonnage : comprendre les données et le hasard (7 min 20 s) — 15 chapitres, micro-leçons 3, 4 de F06 ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal. Script fourni à la génération, non transcription vérifiée à l’oreille.

23/25 micro-leçons approfondies, 19 fichiers audio disponibles ; durée cumulée 111.2 min. Les révisions audio et les cours principaux CSSC restent à produire. Aucun enregistrement précédent modifié.


### Compléments F06-intervalles-confiance, F06-tests-hypotheses
- Intervalles de confiance : mesurer l'incertitude d'une moyenne (6 min 16 s) — 13 chapitres, micro-leçons 5 de F06 ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal. Script fourni à la génération, non transcription vérifiée à l’oreille.
- Tests d'hypothèses : p-valeur, seuil et décision (7 min 17 s) — 14 chapitres, micro-leçons 6 de F06 ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal. Script fourni à la génération, non transcription vérifiée à l’oreille.

25/25 micro-leçons approfondies, 21 fichiers audio disponibles ; durée cumulée 124.7 min. Les révisions audio et les cours principaux CSSC restent à produire. Aucun enregistrement précédent modifié.


### Révisions actives et exercices oraux
- Révision active F01 : les outils de calcul (2 min 58 s) — 6 chapitres avec questions, pauses et corrections orales ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal.
- Révision active F02 : comparer taux, volumes et variations (3 min 03 s) — 6 chapitres avec questions, pauses et corrections orales ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal.
- Révision active F03 : lire les données et pondérer (3 min 04 s) — 6 chapitres avec questions, pauses et corrections orales ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal.
- Révision active F04 : moyenne, médiane et dispersion (3 min 04 s) — 6 chapitres avec questions, pauses et corrections orales ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal.
- Révision active F05 : équations, variance et écart-type (3 min 04 s) — 6 chapitres avec questions, pauses et corrections orales ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal.
- Révision active F06 : probabilités et inférence (3 min 46 s) — 7 chapitres avec questions, pauses et corrections orales ; voix originale française identique, MP3 décodable et contrôles de durée, niveau et signal.

6/6 révisions publiées, 25/25 micro-leçons approfondies, 27 fichiers audio disponibles ; durée cumulée 143.7 min. Les scripts ne sont pas des transcriptions vérifiées à l’oreille. Les révisions renforcent les acquis sans remplacer les épreuves de maîtrise. Les introductions distinctes F03–F06 restent à produire ; les six capsules générales existantes assurent déjà une introduction/synthèse. Aucun cours théorique Green Belt ajouté.
