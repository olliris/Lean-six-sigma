# Lean Six Sigma · Rapport d’audit du 18 décembre 2026

## 3.5 · 18 décembre 2026 · [Ouvrir la formation](https://olliris.github.io/Lean-six-sigma/)

| Programme CSSC | Objectifs revus | Reste |
|---|---|---|
| Yellow | 149/149 (100.00 %) | 0 |
| Green incluant Yellow | 253/253 (100.00 %) | 0 |

[SYLLABUS.csv](SYLLABUS.csv) relie les puces du Body of Knowledge à la leçon, à la preuve pédagogique et au QCM. Une étude peut exercer plusieurs savoir-faire. La validation porte sur l'explication, l’application et la correction, sans étalonnage officiel. La colonne scope de QUESTIONS.csv distingue les preuves directes, les renvois au niveau de la leçon et les applications transversales. Les comptages par puce ne certifient pas chaque détail du manuel. [MANUAL.csv](MANUAL.csv) distingue le repérage typographique de la relecture par chapitre. La colonne des preuves pour les chapitres ajoutés regroupe les études du chapitre, sans prétendre à une correspondance individuelle entre chaque figure et chaque exercice.

**Lot depuis la version 3.2** · 232 nouvelles entrées vérifiées. 88 études ajoutées dans les 62 leçons. Le manuel Green v2.0 d’août 2026 a été relu du chapitre 2 au chapitre 25 après le chapitre 1. La page 22 inclut le chapitre 4 dans les lectures Yellow et Green. Les sujets IA peuvent entrer dans les simulations CSSC sans pondération imposée. Ils restent distincts des référentiels ASQ et PeopleCert. Les études Green associées à des leçons communes permettent d’approfondir le niveau Yellow.

**Corrections et limites** · p. 56–57 valorisation des minutes sans arrondi anticipé, p. 78 cumul de Pareto, p. 86–87 traitement des reprises, p. 92 pourcentage, p. 135–138 conversions et pondération, p. 181–184 distinction entre comptages et variables continues, p. 187 inversion d’une relation de mesure, p. 189 accord par pièce ou par jugement, p. 196 contrôle de la médiane des douze taux. Voir les études et check_math.py. Les chiffres historiques externes, la totalité du NIST et les manipulations dans les logiciels natifs ne sont pas certifiés.

Les études des chapitres 15–25 détaillent aussi les corrections sur le cumul de Pareto (p. 205–206), la valeur p (p. 212 et 357), le délai de récupération (p. 219), la densité (p. 287), la dépendance sans corrélation linéaire (p. 293), les bornes discrètes (p. 338), le risque alpha (p. 367), le dimensionnement (p. 373–377), les étendues mobiles (p. 398) et les tests multiples (p. 428). Les nouvelles études des chapitres 18–19 remplacent la réserve antérieure sur les données du test d’ajustement des pages 286–287. Vérifier la masse dans les queues et les effectifs attendus avant d’interpréter la valeur p.

**Questions** · [QUESTIONS.csv](QUESTIONS.csv) · 514/514 contrôlées individuellement dont 498 dans cette passe. 451 → 514 questions. Tous les identifiants et indices de réponse antérieurs sont conservés. Reprendre la comparaison transversale au NIST/SEMATECH §1.1 en distinguant les approfondissements du programme CSSC.

**Contrôle final des questions** · Les 441 questions d’origine, les 10 ajouts de la version 3.2 et les 63 ajouts suivants sont tracés. Les 161 calculs LSS-128 à LSS-288 sont recalculés à partir des données des questions. Des variantes numériques d’une même méthode restent regroupées pour l’entraînement. Les réponses aux distracteurs précisent l’erreur de raisonnement. La vérification ne mesure pas la difficulté psychométrique. Les manipulations natives Excel et Minitab restent à reproduire.

**Tests** · audit_check.py, check_math.py, node --check app.js et node qa.cjs. Contrôle du JSON embarqué, des identifiants, des liens, de chaque option de réponse et de son score, des justifications, des niveaux, des sauvegardes et des six simulations en environnement simulé. Aucun essai physique sur iOS. Les résultats des versions précédentes ci-dessous sont historiques.


## 3.2 · Registre de vérification du 17 décembre 2026

Dans [la formation](https://olliris.github.io/Lean-six-sigma/), ouvrir **Étudier par objectif CSSC**, puis B001 et les quatre études numérotées de D01. Le score de l’index porte sur la leçon. Les chiffres des audits plus anciens ci-dessous restent historiques.

| Périmètre | Contrôlé avec explication, application et correction | Reste à vérifier |
|---|---:|---:|
| CSSC Yellow | 21/149 (14,09 %) | 128 |
| CSSC Green, Yellow inclus | 21/253 (8,30 %) | 232 |
| Manuel Green, chapitres relus en entier | 1/25 (4 %) | 24 |
| Questions existantes | 6/441 | 435 |
| Questions originales ajoutées | 10/10 | 0 |

Le [Body of Knowledge CSSC](https://www.sixsigmacouncil.org/6-sigma-body-of-knowlege/) consulté énumère 149 puces Yellow reprises dans les 253 Green. Les codes B suivent leur ordre, hors titres et préambules. Les libellés français sont pédagogiques. B246–253 concernent la communication et renvoient au chapitre 25. Le chapitre 4 du manuel sur l’IA reste complémentaire dans cette correspondance. Ces ratios mesurent le travail vérifié au nouveau niveau de contrôle. Ils ne mesurent ni la probabilité de réussite ni la pondération à l’examen. Les 21 premières entrées ont été confrontées aux pages 1–11, avec des applications parfois communes. La profondeur de chaque autre entrée reste à établir. Aucune entrée identifiée comme absente ou insuffisante ne reste ouverte dans ce premier groupe après correction. Les totaux globaux sont inconnus.

**Recalcul du manuel Green v2.0, août 2026.** Deux incohérences numériques expliquées dans D01. Page 3, 233 DPMO donnent 99,9767 % et non le taux affiché de 99,97 % pris à la lettre. Sur le volume annuel de vols obtenu par 28 537 × 365, cela donne 2 426,929165 événements attendus. À 3,4 DPMO, 51,4 millions donnent 174,76. Ces calculs contrôlent l’arithmétique, sans valider les volumes historiques ni les gains d’entreprise cités page 10. Page 4, les coûts ont été recalculés pour les six niveaux à partir des taux fournis. Page 5, le rendement de 99,534 % donne 4 660 DPMO au lieu des 4 550 imprimés. Le modèle continu décalé à 4,1 donne environ 4 661. Les autres petits écarts de table sont documentés par les calculs de check_math.py. Voir aussi [NIST/SEMATECH §1.3.6.6.1](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm) pour la loi normale. Le décalage est une convention CSSC.

**Banque et reprise.** 62 leçons conservées, 441 → 451 QCM. Cinq anciens items reformulés avec justification par choix, aucun changement de clé ou d’identifiant. Aucune mauvaise clé constatée dans les six anciens QCM examinés. [QUESTIONS.csv](QUESTIONS.csv) couvre tous les identifiants avec clé à partir de 1 et empreintes des contenus. Réouvrir tout contrôle si la leçon ou la question change. 164 questions sans justification séparée par option. Aucun doublon exact après normalisation de la casse et de la ponctuation. La revue des ressemblances sémantiques entre leçons reste ouverte.

Reprendre [SYLLABUS.csv](SYLLABUS.csv) à B022, chapitre 2, pages 12–22, D13 et D07. [MANUAL.csv](MANUAL.csv) reprend à H022. Les 464 repères typographiques incluent des titres coupés, des titres de chapitres et des regroupements. Ils ne forment pas le dénominateur des notions. Ajouter les figures et tableaux au fil des pages. La chaîne de valeur p. 7–8 est traitée en B010 même sans titre isolé. Le pourcentage exhaustif par notion du manuel et du NIST demeure indéterminé. Les études antérieures restent disponibles. Les tutoriels Excel et Minitab ne sont pas tous reproduits.

**Examens.** Les pages CSSC Standard et ASQ CBT citées ci-dessous confirment les formats conservés. [OTHER_EXAMS.csv](OTHER_EXAMS.csv) reprend séparément 79 lignes PeopleCert et 42 Yellow et 66 Green ASQ du précédent relevé. Ces regroupements restent à contrôler. Les PDF PeopleCert antérieurs n’ont pas pu être relus lors de cette passe. Modalités actuelles de ces deux simulations non reconfirmées. Aucun étalonnage officiel de difficulté.

**Tests réussis** avec python audit_check.py, python check_math.py, node --check app.js et node qa.cjs. Cohérence des données, liens par niveau, 30 études, justifications des 16 items examinés, six modes chronométrés, scores et restauration en navigateur simulé. Aucun essai physique iOS.



## 3.1 · Lecture critique du manuel

Dans Accueil ou Cours, ouvre **Exercices du manuel et lecture critique**. Green affiche les 26 études, réparties dans 24 leçons. Chaque entrée ouvre une étude originale avec sa question et sa correction. Les 62 leçons, 441 QCM et identifiants précédents sont conservés.

Le contrôle s’appuie sur le PDF fourni du Council for Six Sigma Certification, Lean Six Sigma Green Belt, v2.0, août 2026. Les pages sont celles imprimées sur les feuilles. Le repérage des titres sur le fichier complet a guidé une comparaison ciblée du contenu des leçons avec les passages du tableau. Les renvois incluent chacun des 25 chapitres, parfois dans une étude transversale. Ce résultat ne certifie pas la maîtrise de toutes les sous-sections. Les matrices précédentes décrivent la situation antérieure. Les commandes et sorties Excel ou Minitab ne sont pas toutes reproduites ni testées dans les logiciels natifs.

### Écarts et précautions

- Pages 249–255. Identifier si la colonne contient des lectures ou des moyennes avant de déterminer les limites. Distinguer estimation interne et dispersion globale.
- Pages 286–287. Le calcul à partir de χ² = 16,7333 et de 11 degrés de liberté restitue p ≈ 0,116016. Les données brutes n’ont pas été reconstruites. La conclusion est un non-rejet sous les hypothèses du test. Les 50 observations pour 14 classes imposent de vérifier la qualité de l’approximation.
- Page 350. Le test classique exact du χ² pour une variance suppose la normalité. Le passage sur les données non normales ne peut pas servir de règle générale.
- Pages 413–414. Séparer la carte à trois composantes, la carte individuelle I-MR et la statistique à mémoire EWMA.
- Page 428. Un décompte des résultats convergents ne remplace ni le critère principal, ni la vérification des hypothèses et du risque de comparaisons multiples.

Les tests Node sur navigateur simulé vérifient les 26 liens et corrigés, les niveaux, la sauvegarde et les six simulations. Les calculs Python complémentaires portent notamment sur les queues de loi χ², les quartiles, la régression, la puissance, les risques multiples et la VAN. Aucun essai physique iOS.


| ID | Étude | Passage vérifié |
|---|---|---|
| D08 | Relire le rendement du premier chapitre avec deux dénominateurs | CSSC v2, ch. 1, pp. 5–7 |
| D07 | Attribuer les rôles sans confondre niveau de Belt et autorité | CSSC v2, ch. 2, pp. 19–21 |
| D13 | Scrum, CEM et JumpStart face à un même incident | CSSC v2, ch. 3, pp. 26–31 |
| D14 | Décider où l’IA apporte une aide mesurable dans DMAIC | CSSC v2, ch. 4, pp. 34–49 |
| D02 | Séparer les deux formes de muda avant de supprimer une étape | CSSC v2, ch. 5, pp. 51–66 |
| D05 | De l’entretien à l’arbre CTQ et à l’échelle de Likert | CSSC v2, ch. 6, pp. 80–84 et ch. 9, pp. 115–119 |
| D06 | Fixer les frontières et tenir le jalon Define | CSSC v2, ch. 7, pp. 92–96 et ch. 13, pp. 166–176 |
| D04 | Décrire un processus automatisé à quatre niveaux | CSSC v2, ch. 8, pp. 98–111 |
| D09 | Reconstruire le coût de la qualité sans compter deux fois | CSSC v2, ch. 9, pp. 120–126 |
| D06 | Évaluer la viabilité avant de lancer un DMAIC | CSSC v2, ch. 10, pp. 127–140, notamment 132–135 |
| D07 | Faire fonctionner les réunions sans diluer les responsabilités | CSSC v2, ch. 11, pp. 142–153 |
| D01 | Fermer un DMADV et découper un projet trop vaste | CSSC v2, ch. 12, pp. 154–165 |
| M01 | Constituer une série chronologique avant les cartes de contrôle | CSSC v2, ch. 14, pp. 181–199 |
| A01 | Lire une boîte à moustaches et enquêter sur un point isolé | CSSC v2, ch. 15, pp. 207–212 · NIST §1.3.3.7 |
| A10 | Rédiger la matrice de vérification des causes | CSSC v2, ch. 15, pp. 203–205 et 214 |
| I01 | Séparer retour sur investissement et délai de récupération | CSSC v2, ch. 16, pp. 215–223 |
| C01 | Réviser l’AMDEC avant de transmettre le contrôle | CSSC v2, ch. 17, pp. 224–231 |
| C04 | Quelle dispersion doit alimenter une carte X̄ ? | CSSC v2, ch. 18, pp. 249–255 et ch. 24, pp. 382–396 · NIST §6.3.2.1 |
| M02 | Construire le bon graphique à partir d’une même table | CSSC v2, ch. 18, pp. 233–249 et 255–259 |
| A13 | Lecture critique du manuel, l’exemple de normalité | CSSC v2, ch. 19, pp. 275–287 · NIST §§1.3.5.15 et 7.1.3 |
| I04 | Vérifier une régression Excel à la main | CSSC v2, ch. 20, pp. 294–308 · Microsoft Support, COEFFICIENT.CORRELATION |
| M15 | Calculer une probabilité de troisième succès | CSSC v2, ch. 21, pp. 327–341 |
| A05 | Trois emplois du χ² et une limite importante du manuel | CSSC v2, ch. 22, pp. 348–351 · NIST §1.3.5.8 · Minitab, 1 Variance |
| A03 | Préparer une analyse de puissance pour une proportion | CSSC v2, ch. 23, pp. 364–381 |
| C06 | Lire les trois graphiques I-MR-R/S et distinguer EWMA | CSSC v2, ch. 24, pp. 413–414 · Minitab I-MR-R/S · NIST §6.3.2.4 |
| C07 | Quand plusieurs analyses racontent des histoires différentes | CSSC v2, ch. 25, pp. 415–428 · NIST §7.4.7.3 |


- [NIST/SEMATECH §1.3.3.7](https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm)
- [NIST/SEMATECH §1.3.5.8](https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm)
- [NIST/SEMATECH §7.1.3](https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm)
- [NIST/SEMATECH §6.3.2.1](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm)
- [NIST/SEMATECH §6.3.2.4](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm)
- [NIST/SEMATECH §7.4.7.3](https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm)
- [Microsoft · COEFFICIENT.CORRELATION](https://support.microsoft.com/fr-FR/Excel/correl-function)
- [Microsoft · Régression](https://support.microsoft.com/fr-fr/excel/perform-a-regression-analysis)
- [Minitab · 1 Variance](https://support.minitab.com/en-us/minitab/help-and-how-to/statistics/basic-statistics/how-to/1-variance/before-you-start/data-considerations/)
- [Minitab · I-MR-R/S](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/control-charts/how-to/variables-charts-for-subgroups/i-mr-r-s-chart/before-you-start/overview/)


## Parcours guidé · 3.0

Choisis Yellow ou Green sur l’accueil. La reprise mémorise la dernière leçon ouverte par niveau. Dans Cours, cherche une notion ou utilise le guide CSSC. Le sommaire de phase, Aa et l’étoile permettent de naviguer, agrandir et enregistrer une leçon. Réviser ouvre les notes et le QCM. Bilan détaillé donne accès au plan de révision et aux erreurs. Les notes sont locales et incluses dans l’export via Historique. Utilise des données fictives.

Les 62 chapitres et 441 QCM antérieurs sont conservés. Chaque chapitre reçoit un approfondissement et un exercice corrigé. Cinq simulations portent sur l’attente, la capabilité, l’échantillon, le choix multicritère et la carte u. Le guide relie les 25 chapitres du manuel CSSC Lean Green Belt v2.0, août 2026, aux leçons. Les pages indiquent le début du chapitre. Les renvois servent à retrouver les thèmes. Les cas et hypothèses pédagogiques sont originaux.

Les anciennes matrices ci-dessous restent des évaluations historiques. Chaque ligne précédemment partielle renvoie désormais à au moins un chapitre enrichi. Il reste à vérifier les sous-sections du manuel une à une, la reproduction des manipulations Excel et Minitab selon version, les variantes logicielles des tests et l’équivalence de difficulté des épreuves. Les limites des corrections QCM de la v2.2 restent applicables.

Les commandes `node qa.cjs` et `python3 check_math.py` vérifient le rendu simulé, les niveaux, les sauvegardes, les examens et une sélection de calculs. Aucun test physique iOS ni validation exhaustive des affirmations ne se déduit de ces contrôles.


Contrôles exécutés avec succès. Les 62 leçons, 441 QCM, formules, ateliers et cartes antérieurs restent intacts. Le test simulé parcourt les deux niveaux, la recherche, la reprise, la saisie et la restauration des notes, les favoris, les curseurs, les six formats d’examen et l’expiration. Les scripts Python incluent désormais des contrôles complémentaires sur la taille des échantillons, les fréquences, les distributions et les cartes. La matrice historique conserve ses appréciations antérieures.

| ID | Approfondissement | Référence |
|---|---|---|
| D01 | Suivre un projet du problème au transfert | CSSC 2026, ch. 1 et 12 · ASQ Green I.C.1 |
| D13 | Situer les écoles de pensée et choisir le bon niveau d’action | CSSC 2026, ch. 2–3 · PeopleCert Green 1.1.2 et 1.4.2 |
| D04 | Du SIPOC à la carte des attentes | CSSC ch. 8 · ASQ Green I.B.2 et III.A |
| D05 | Traduire une plainte en critère mesurable | CSSC ch. 6 et 9 · ASQ Green II.B.2 |
| D06 | Sélectionner un projet et borner sa charte | CSSC ch. 10 et 13 · ASQ Green II.A.3 |
| D07 | Constituer une équipe et traiter un désaccord | CSSC ch. 2, 8, 11 et 13 · ASQ Yellow I.D et II.B · Green II.F |
| D09 | Utiliser les outils qualité dans un ordre utile | CSSC ch. 6 et 9 · ASQ Yellow I.E.1 |
| D11 | Choisir parmi les sept outils de management | ASQ Green II.D |
| D12 | Piloter calendrier, dépenses et modifications | CSSC ch. 11 · ASQ Green II.C.6–8 |
| D14 | Évaluer un assistant de classement des ordres | CSSC 2026 ch. 4, p. 32 et suivantes · exemple construit |
| D15 | Construire un tableau de bord qui déclenche une décision | ASQ Green I.A.3 |
| M01 | Comparer ce qui est écrit, observé et enregistré | CSSC ch. 14 · ASQ Green III.A |
| M02 | Construire un graphique reproductible dans un tableur | CSSC ch. 18, p. 232 s. · ASQ Green III.D.4 |
| M04 | Vérifier si une loi normale est un modèle défendable | CSSC ch. 19 · NIST §1.3.3.21 |
| M05 | Dimensionner une collecte représentative | CSSC ch. 14 et 23 · NIST §3.3.3.3 |
| M06 | Passer d’une cause plausible à une hypothèse réfutable | CSSC ch. 7 et 15 · ASQ Yellow IV.B |
| M07 | Choisir entre AMDEC de conception et de processus | CSSC ch. 14 · ASQ Green I.C.3 et II.C.7 |
| M09 | Pourquoi séparer la variation des pièces de celle des mesures ? | CSSC ch. 14 · NIST §2.4 · PeopleCert 2.3.3–4 |
| M11 | Maintenir une référence exploitable après le projet | PeopleCert 2.4.4 · CSSC ch. 17 et 24 |
| M13 | Décoder une conversion en niveau sigma | ASQ Green III.F.4 · CSSC ch. 1 |
| M14 | Identifier le mécanisme avant de choisir une loi continue | CSSC ch. 21, p. 312 s. · NIST §8.1.6.2 |
| M15 | Savoir ce qui reste fixe dans une expérience discrète | CSSC ch. 21 |
| A01 | Décomposer la variation avec une étude Multi-Vari | PeopleCert 3.1.1 · ASQ Green IV.A.1 |
| A03 | Prévoir la puissance avant de collecter | CSSC ch. 22–23 · NIST §7.2.2.2 |
| A05 | Lire un résultat de test sans surinterpréter la valeur p | CSSC ch. 22 · ASQ Green IV.B.2 |
| A06 | Après le test global, choisir une comparaison défendable | NIST §7.4.3.3 · CSSC ch. 22–23 |
| A07 | Mood, Kruskal-Wallis, Friedman ou Wilcoxon ? | PeopleCert Green 3.5.2–6 · NIST Dataplot, Median Test, Friedman, Signed Rank |
| A08 | Lire une table de contingence à partir du mode de collecte | CSSC ch. 22 · NIST §7.4.5 |
| A10 | Décider si une cause est assez étayée pour lancer un pilote | CSSC ch. 15 |
| A12 | Distinguer correction, confinement et prévention de récidive | CSSC ch. 15–17 · ASQ Yellow IV.B, IV.D et V.B.4 |
| A13 | Ajuster un modèle sans confondre deux usages du khi-deux | CSSC ch. 19 · NIST §1.3.5.15 |
| I02 | Conduire un Kaizen sans déplacer la file | CSSC ch. 5 et 16 · ASQ Green V.C.3 |
| I03 | Relier la TPM aux pertes de disponibilité, vitesse et qualité | ASQ Green VI.C.1 · CSSC ch. 5 |
| I04 | Diagnostiquer une droite avant d’utiliser ses prévisions | CSSC ch. 20 · NIST §4.1.3.2 |
| I05 | Distinguer courbure, interaction et colinéarité | PeopleCert Green 4.2.1–5 · NIST §4.4.5.2 |
| I06 | Calculer une interaction dans un plan factoriel | ASQ Green V.A.2 |
| I07 | Décider avant l’essai de ce qui autorise la généralisation | CSSC ch. 16 · ASQ Green V.B |
| I08 | Dérouler une simulation de file à la main | ASQ Green V.B |
| C03 | Construire une carte individuelle sans perdre la chronologie | CSSC ch. 24 · ASQ Green VI.A.3 |
| C04 | Choisir ce que la variation interne doit représenter | CSSC ch. 18 et 24 · ASQ Green VI.A.3 |
| C05 | Choisir la carte à partir du dénominateur | CSSC ch. 24 · ASQ Green VI.A.3 |
| C06 | Calibrer la mémoire d’une carte de contrôle | NIST §§6.3.2.3–4 · CSSC ch. 24 |
| C07 | Présenter la preuve et remettre les clés au propriétaire | CSSC ch. 17 et 25 · ASQ Green II.C.8 |
| C10 | Former au standard et auditer son application | ASQ Green VI.A.3 et VI.B.3–4 |
| D02 | Observer le flux depuis la demande initiale | CSSC ch. 5 |
| D03 | Faire durer le 5S après la première semaine | CSSC ch. 5 |
| D08 | Passer du défaut à la probabilité de traverser sans reprise | CSSC ch. 6 |
| D10 | Calculer le rythme demandé et localiser la contrainte | CSSC ch. 5 et 8 |
| M03 | Calculer la dispersion avec des données brutes | CSSC ch. 6 et 19 |
| M08 | Séparer biais, linéarité et stabilité | NIST §2.4 · ASQ Green III.E |
| M10 | Pourquoi une grande capabilité potentielle peut cacher un problème | NIST §6.1.6 · PeopleCert Green 2.4 |
| M12 | Pourquoi rencontre-t-on les lois t, χ² et F ? | CSSC ch. 22 · NIST §7.4.3.3 |
| A02 | Comprendre ce qui varie entre deux échantillons | CSSC ch. 22–23 |
| A04 | Construire le raisonnement avant de sélectionner le test | CSSC ch. 22 · ASQ Green IV.B.2 |
| A09 | Distinguer association globale et effet à charge égale | CSSC ch. 20 |
| A11 | Relier un écart cible à des chemins de défaillance | ASQ Green IV · exercice complémentaire |
| I01 | Sélectionner une solution sans laisser le score décider seul | CSSC ch. 16 |
| I09 | Présenter une prévision qui résiste au temps | CSSC ch. 20 et 25 |
| C01 | Écrire un plan de réaction exploitable pendant un shift | CSSC ch. 17 |
| C02 | Décider si une intervention locale est justifiée | CSSC ch. 17 et 24 |
| C08 | Défendre un projet DMAIC complet en revue | CSSC ch. 13–17 et 25 · projet fictif |
| C09 | Relier le signal visuel à une action mesurable | CSSC ch. 5 et 17 |


## Guide du manuel CSSC

- CSSC · Ch. 1 · p. 1 · Y+G · Principes et résultats → D01, M13, D08
- CSSC · Ch. 2 · p. 12 · Y+G · Origines, acteurs et fonctions → D13, D07
- CSSC · Ch. 3 · p. 23 · Y+G · Autres démarches qualité → D13
- CSSC · Ch. 4 · p. 32 · Manuel · IA et décision humaine → D14
- CSSC · Ch. 5 · p. 51 · Y+G · Flux et gaspillages → D02, D03, I02
- CSSC · Ch. 6 · p. 67 · Y+G · Statistiques, Pareto, VOC et rendement → M03, D09, D05, D08
- CSSC · Ch. 7 · p. 88 · Y+G · Problème et causes → D06, M06
- CSSC · Ch. 8 · p. 97 · Y+G · Modélisation et responsabilités → D04, D07
- CSSC · Ch. 9 · p. 114 · Y+G · Coûts et exigences → D05, D09
- CSSC · Ch. 10 · p. 127 · Y+G · Sélection et viabilité → D06
- CSSC · Ch. 11 · p. 141 · Y+G · Équipe, calendrier et budget → D07, D12
- CSSC · Ch. 12 · p. 154 · Y+G · DMAIC et conception → D01
- CSSC · Ch. 13 · p. 166 · G · Charte et limites → D06, D07
- CSSC · Ch. 14 · p. 178 · G · Mesure, analyse des risques et référence → M01, M05, M07, M09
- CSSC · Ch. 15 · p. 200 · G · Vérification causale → M06, A10, A01
- CSSC · Ch. 16 · p. 215 · G · Choix et essai → I01, I07, C07
- CSSC · Ch. 17 · p. 224 · G · Transfert et pilotage → C01, C02, C07
- CSSC · Ch. 18 · p. 232 · G · Graphiques et tableur → M02, C04
- CSSC · Ch. 19 · p. 260 · G · Normale et ajustement → M04, A13
- CSSC · Ch. 20 · p. 289 · G · Corrélation et prédiction → A09, I04
- CSSC · Ch. 21 · p. 312 · G · Autres lois → M04, M14, M15
- CSSC · Ch. 22 · p. 343 · G · Inférence → A03, A04, A05, A06, A07, A08
- CSSC · Ch. 23 · p. 364 · G · Dimensionnement → M05, A03, A06
- CSSC · Ch. 24 · p. 382 · G · Cartes et signaux → C03, C04, C05, C06
- CSSC · Ch. 25 · p. 415 · G · Communication des résultats → C07, I09


**Validation partielle.** La correspondance avec les programmes situe les notions et les exercices. Elle ne démontre ni l’équivalence de difficulté ni la réussite à l’examen. Révision initiale 2f2ee300c452cb242b2e670e1172742155180bf8.

## Deuxième passe · v2.2

431 → 441 QCM. 13 anciens QCM révisés et 10 nouveaux calculs Green. 273 corrections par choix ou communes pour les questions binaires. 253/441 réponses correctes parmi les plus longues, égalités incluses. Les chiffres ci-dessous décrivent la première passe.

Dix études supplémentaires accessibles par la recherche du cours. M09 couvre l’accord, A06 les carrés moyens, A07 les rangs indépendants, bloqués et appariés, A08 les effectifs attendus, I04 la prévision, I05 Box-Cox et C06 les deux cartes à mémoire. Chaque étude renvoie à une lecture. Les données et variantes sont fictives. Les exercices de calcul avancés sont réservés au niveau Green dans les examens. Les statuts P restent prudents, en particulier pour les ex æquo, les données manquantes, le choix de λ, Mood et le calibrage des cartes.

Tests de cette passe avec Node sur DOM simulé et Python. Vérification des dix nouveaux résultats de QCM, affichage des études et régression des simulations. Aucun essai physique iOS. Les anciennes tentatives gardent leurs indices, mais leur correction affiche le texte révisé.

## Lacunes et interventions

- 54 → 62 chapitres, 342 → 431 questions, 63 → 111 cartes, 34 → 42 formules. Conservation des huit ateliers et des huit calculateurs. Les anciens identifiants et les positions des réponses correctes restent stables. Les historiques réaffichent les textes actuels.
- Le programme CSSC et le Yellow ASQ étaient insuffisamment distingués. Ajout des formats standard CSSC et du CBT Yellow ASQ. Les questions à deux options sont réservées aux entraînements et aux simulations CSSC. La banque reste indépendante.
- D13–D15, M14–M15, A12–A13 et I09 abordent histoire, comparaison des méthodes, IA, chaîne logistique, durée de vie, attente discrète, 8D, adéquation et prévision hors échantillon. Renforcement des sondages, calculs de puissance, graphiques et applications au tableur. Les objectifs et exercices sont visibles dans les leçons.
- Les 89 ajouts et les 161 QCM de la série de calcul disposent d’une justification par choix ou commune aux deux branches d’un vrai/faux. Les autres questions ont une correction globale. Certaines explications numériques contrôlent l’écart plutôt que d’identifier la faute exacte. Le bon choix était parmi les plus longs dans 218/342 questions, désormais 253/431. Ce biais subsiste.
- Le tirage réduit la répétition des variantes et des derniers examens, sans garantir des épreuves disjointes. L’accès aux cours est limité pendant les simulations PeopleCert. La recherche, le retour aux erreurs par chapitre, la lecture tactile et les graphiques ont été renforcés.

## Modalités et limites du modèle

| Épreuve | Questions | Durée | Notation et documentation |
|---|---|---|---|
| PeopleCert IASSC Yellow | 60 | 120 min | 42/60, document fourni uniquement. D/M/C 48,5/40/11,5 %, approximation 29/24/7 |
| PeopleCert IASSC Green | 100 | 180 min | 70/100, document fourni uniquement. D/M/A/I/C 19/32/22/8/19 |
| ASQ Yellow CBT | 90 | 138 min | 80 notées, domaines 20/14/15/17/14. Anglais, documentation reliée |
| ASQ Green CBT | 110 | 258 min | 100 notées, domaines 11/20/20/18/16/15. Anglais, documentation reliée |
| CSSC Lean Yellow standard | 50 | 60 min | 140/200, livre ouvert |
| CSSC Lean Green standard | 100 | 120 min | 280/400, livre ouvert |

PeopleCert v1.0, juin 2021, §§4.3, 5 et 6, p. 6–9 selon le niveau. Option de simulation du temps additionnel de 30/45 minutes. Confirmer l’éligibilité avec l’organisme. Le document de référence fourni à l’examen n’est pas reproduit. Les modes ASQ restent en français et donnent un score brut, sans seuil inventé. Le classement disciplinaire des questions reste pédagogique. CSSC ne fournit pas sur les pages consultées de quotas précis par chapitre ni de proportion QCM/vrai-faux. Quatre points par question est une convention de simulation. Le parcours CSSC par séries de chapitres est distinct.

## Lecture des matrices

A = absent, I = insuffisamment développé, P = partiellement couvert, C = correctement couvert pour la compétence citée, E = difficulté d’examen établie. C demande une explication, une condition ou limite, une application et une correction. P signale notamment un manque de pratique autonome ou une couverture incomplète du sous-objectif. Les évaluations sont pédagogiques. Faute de calibration indépendante, aucun E n’est attribué. Les références aux chapitres sont des pistes de travail et ne garantissent pas qu’un QCM distinct mesure chaque sous-compétence.


## PeopleCert · programme détaillé §5 · Y Yellow, G Green

| Objectif | Travail demandé | Leçons | État |
|---|---|---|---|
| 1.1.1 Y+G | Finalité | D01 | C |
| 1.1.2 Y+G | Évolution | D13 | P |
| 1.1.3 Y+G | Livrables | D01 | P |
| 1.1.4 Y+G | Mécanisme X-Y | D01 | C |
| 1.1.5 Y+G | Voix et besoins | D05 | P |
| 1.1.6 Y+G | Responsabilités | D07 | C |
| 1.2.1 Y+G | Frontières | D04 | C |
| 1.2.2 Y+G | CTQ | D05 | C |
| 1.2.3 Y+G | Coût des défauts | D09 | C |
| 1.2.4 Y+G | Pareto | D09 | C |
| 1.2.5 Y+G | Rendements et défauts | D08 | C |
| 1.3.1 Y+G | Charte | D06 | C |
| 1.3.2 Y+G | Mesures | D06 | C |
| 1.3.3 Y+G | Gains | D09,C07 | C |
| 1.4.1 Y+G | Flux | D02 | C |
| 1.4.2 Y+G | Origines Lean | D13 | P |
| 1.4.3 Y+G | Complémentarité | D01 | C |
| 1.4.4 Y+G | Gaspillages | D02 | C |
| 1.4.5 Y+G | 5S | D03 | C |
| 2.1.1 Y+G | Causes | M06 | C |
| 2.1.2 Y+G | SIPOC et VSM | D04 | P |
| 2.1.3 Y+G | Matrice X-Y | M06 | C |
| 2.1.4 Y+G | AMDEC | M07 | C |
| 2.2.1 Y+G | Statistiques | M03 | C |
| 2.2.2 Y+G | Dispersion | M03 | C |
| 2.2.3 Y+G | Normalité | M04,A13 | P |
| 2.2.4 Y+G | Graphiques | M02 | C |
| 2.3.1 Y+G | Justesse et fidélité | M08 | C |
| 2.3.2 Y+G | Biais linéarité stabilité | M08 | C |
| 2.3.3 Y+G | Répétabilité reproductibilité | M09 | P |
| 2.3.4 Y+G | MSA attributs et variables | M09 | P |
| 2.4.1 Y+G | Capabilité | M10 | C |
| 2.4.2 Y+G | Stabilité | M10,C02 | C |
| 2.4.3 Y+G | Résultats discrets | M11 | C |
| 2.4.4 Y+G | Suivi | M11,C02 | P |
| 3.1.1 G | Multi-Vari | A01 | P |
| 3.1.2 G | Familles de lois | M04,M14,M15 | C |
| 3.2.1 G | Inférence | A02 | C |
| 3.2.2 G | Échantillons | M05 | C |
| 3.2.3 G | TCL | A02 | C |
| 3.3.1 G | Hypothèses | A03 | C |
| 3.3.2 G | Effet utile | A03 | C |
| 3.3.3 G | Risques | A03 | C |
| 3.3.4 G | Choix du test | A04 | C |
| 3.4.1 G | Tests t | A05 | C |
| 3.4.2 G | Variance | A05 | C |
| 3.4.3 G | ANOVA et hypothèses | A06 | P |
| 3.5.1 G | Mann-Whitney | A07 | C |
| 3.5.2 G | Kruskal-Wallis | A07 | P |
| 3.5.3 G | Mood | A07 | P |
| 3.5.4 G | Friedman | A07 | P |
| 3.5.5 G | Signe | A07 | C |
| 3.5.6 G | Wilcoxon | A07 | P |
| 3.5.7 G | Proportions | A08 | C |
| 3.5.8 G | Contingence | A08 | P |
| 4.1.1 G | Corrélation | A09,I04 | C |
| 4.1.2 G | Pente et constante | I04 | C |
| 4.1.3 G | Résidus | I04 | P |
| 4.2.1 G | Modèle non linéaire | I05 | P |
| 4.2.2 G | Régression multiple | I05 | P |
| 4.2.3 G | IC et prédiction | I04 | P |
| 4.2.4 G | Diagnostic | I05 | P |
| 4.2.5 G | Box-Cox | I05 | P |
| 5.1.1 Y+G | Maintien 5S | D03,C09 | C |
| 5.1.2 Y+G | Kanban | I02 | C |
| 5.1.3 Y+G | Poka-yoke | C01 | C |
| 5.2.1 G | Collecte SPC | C02 | C |
| 5.2.2 G | I-MR | C03 | C |
| 5.2.3 G | Xbar-R | C04 | C |
| 5.2.4 G | u | C05 | C |
| 5.2.5 G | p | C05 | C |
| 5.2.6 G | np | C05 | C |
| 5.2.7 G | Xbar-S | C04 | C |
| 5.2.8 G | CUSUM | C06 | P |
| 5.2.9 G | EWMA | C06 | P |
| 5.2.10 G | Réaction | C07 | C |
| 5.3.1 Y+G | Coût et gain | C07 | C |
| 5.3.2 Y+G | Plan de contrôle | C07 | C |
| 5.3.3 Y+G | Plan de réponse | C01,C07 | C |


## ASQ · CSSYB 2022 p. 7–11

| Objectif | Travail demandé | Leçons | État |
|---|---|---|---|
| I.A | Fondations | D01 | C |
| I.B | Principes Lean | D02 | C |
| I.C | Rôles | D01,D07 | C |
| I.D.1 | Types équipes | D07 | P |
| I.D.2 | Étapes | D07 | C |
| I.D.3 | Décision | D07,D11 | C |
| I.D.4 | Communication | D07 | P |
| I.E.1 | Outils qualité | D09,M02,M06 | P |
| I.E.2 | Indicateurs | D08,D10 | C |
| II.A.1 | VOC | D05 | C |
| II.A.2 | Sélection | D06 | C |
| II.A.3 | Acteurs | D07 | P |
| II.A.4 | Entrées sorties | D04 | C |
| II.A.5 | Chaîne logistique | D15 | C |
| II.B.1 | Mandat | D06 | C |
| II.B.2 | Communication | D07 | P |
| II.B.3 | Planification | D12 | C |
| II.B.4 | Outils projet | D12 | P |
| II.B.5 | Jalons | D06,D12 | P |
| III.A | Statistiques | M03 | C |
| III.B.1 | Collecte | M01 | C |
| III.B.2 | Types | M02 | C |
| III.B.3 | Techniques | M05 | P |
| III.C.1 | Erreurs de mesure | M08 | C |
| III.C.2 | GRR | M09 | C |
| IV.A.1 | Lean | D02,D03 | C |
| IV.A.2 | AMDEC | M07 | C |
| IV.B | Causes et 8D | M06,A12 | P |
| IV.C | Action corrective | A12 | C |
| IV.D | Prévention | A12,C01 | P |
| IV.E.1 | Lois | M04 | C |
| IV.E.2 | Causes communes et spéciales | C02 | C |
| IV.F.1 | Corrélation | A09 | C |
| IV.F.2 | Régression | I04 | C |
| IV.G | Hypothèses | A03 | C |
| V.A.1 | Kaizen | I02 | P |
| V.A.2 | PDCA | C07 | C |
| V.A.3 | Bilan | C07 | C |
| V.B.1 | Contrôle | C07 | C |
| V.B.2 | Cartes | C02 | C |
| V.B.3 | Versions | C10 | C |
| V.B.4 | SOP | A12 | P |


## ASQ · CSSGB 2022 p. 4–9

| Objectif | Travail demandé | Leçons | État |
|---|---|---|---|
| I.A.1 | Valeur | D01 | C |
| I.A.2 | Alignement | D06 | C |
| I.A.3 | Tableau de bord | D15 | P |
| I.B.1 | Lean | D02 | C |
| I.B.2 | VSM | D04 | P |
| I.C.1 | DMADV IDOV | D01 | P |
| I.C.2 | AMDEC | M07 | C |
| I.C.3 | Produit ou processus | M07 | P |
| II.A.1 | Sélection | D06 | C |
| II.A.2 | Processus | D04 | C |
| II.A.3 | Benchmark | D06 | P |
| II.A.4 | Variables | D04 | C |
| II.A.5 | Propriétaire | D07 | C |
| II.B.1 | Clients | D05 | C |
| II.B.2 | Collecte VOC | D05 | P |
| II.B.3 | Exigences QFD | D05 | C |
| II.C.1 | Méthode | D01 | C |
| II.C.2 | Charte | D06 | C |
| II.C.3 | Périmètre | D06 | C |
| II.C.4 | Indicateurs | D08 | C |
| II.C.5 | Calendrier | D12 | C |
| II.C.6 | Documentation | D12 | P |
| II.C.7 | Risques | D12,M07 | P |
| II.C.8 | Clôture | C07 | P |
| II.D | Outils de management | D11 | P |
| II.E.1 | Performance | D08,M10,M13 | C |
| II.E.2 | Communication | D07,C07 | C |
| II.F.1 | Évolution | D07 | P |
| II.F.2 | RACI | D07 | C |
| II.F.3 | Facilitation | D11 | C |
| II.F.4 | Échanges | D07 | P |
| III.A | Comparer procédure et pratique | D04,M01 | P |
| III.B.1 | Probabilités | M04,M12 | C |
| III.B.2 | TCL | A02 | C |
| III.C | Lois | M04,M12 | C |
| III.D.1 | Échelles | M02 | C |
| III.D.2 | Échantillonnage | M05 | C |
| III.D.3 | Descriptif | M03 | C |
| III.D.4 | Graphiques | M02 | P |
| III.E | Système de mesure | M08,M09 | P |
| III.F.1 | Spécifications | M10 | C |
| III.F.2 | Étude de capabilité | M10 | C |
| III.F.3 | Indices | M10,M13 | C |
| III.F.4 | Décalage sigma | M13 | P |
| IV.A.1 | Multi-Vari | A01 | P |
| IV.A.2 | Corrélation et droite | A09,I04 | C |
| IV.B.1 | Hypothèses | A03 | C |
| IV.B.2 | Tests | A05,A06,A08 | P |
| IV.C.1 | Écart | A11 | C |
| IV.C.2 | Causes | M06,A11 | C |
| V.A.1 | Vocabulaire DOE | I06 | C |
| V.A.2 | Interactions | I06 | P |
| V.B | Pilote et simulation | I07,I08 | P |
| V.C.1 | Flux | I02,C01 | C |
| V.C.2 | Changement de série | I03 | C |
| V.C.3 | Kaizen | I02 | P |
| VI.A.1 | SPC | C02 | C |
| VI.A.2 | Sous-groupes | C04 | C |
| VI.A.3 | Construction des cartes | C03,C04,C05,C10 | P |
| VI.B.1 | Plan | C07 | C |
| VI.B.2 | Documentation | C10 | C |
| VI.B.3 | Formation | C10 | P |
| VI.B.4 | Audit | C10 | P |
| VI.B.5 | PDCA | C07 | C |
| VI.C.1 | TPM | I03 | P |
| VI.C.2 | Visuel | C09 | C |


## CSSC · manuel Lean v2.0 août 2026 et rubriques du Body of Knowledge

| Chapitre | Page initiale | Portée | Application | Leçons | État |
|---|---|---|---|---|---|
| 1 | 1 | Y+G | Principes et résultats | D01,M13 | C |
| 2 | 12 | Y+G | Origines, acteurs et fonctions | D13,D07 | P |
| 3 | 23 | Y+G | Autres démarches qualité | D13 | P |
| 4 | 32 | Manuel | IA et décision humaine | D14 | P |
| 5 | 51 | Y+G | Flux et gaspillages | D02,D03,I02 | C |
| 6 | 67 | Y+G | Statistiques, Pareto, VOC et rendement | M03,D09,D05,D08 | C |
| 7 | 88 | Y+G | Problème et causes | D06,M06 | C |
| 8 | 97 | Y+G | Modélisation et responsabilités | D04,D07 | P |
| 9 | 114 | Y+G | Coûts et exigences | D05,D09 | C |
| 10 | 127 | Y+G | Sélection et viabilité | D06 | P |
| 11 | 141 | Y+G | Équipe, calendrier et budget | D07,D12 | P |
| 12 | 154 | Y+G | DMAIC et conception | D01 | C |
| 13 | 166 | G | Charte et limites | D06,D07 | P |
| 14 | 178 | G | Mesure, analyse des risques et référence | M01,M05,M07,M09 | P |
| 15 | 200 | G | Vérification causale | M06,A10 | P |
| 16 | 215 | G | Choix et essai | I01,I07,C07 | C |
| 17 | 224 | G | Transfert et pilotage | C01,C02,C07 | C |
| 18 | 232 | G | Graphiques et tableur | M02,C04 | P |
| 19 | 260 | G | Normale et ajustement | M04,A13 | P |
| 20 | 289 | G | Corrélation et prédiction | A09,I04 | C |
| 21 | 312 | G | Autres lois | M04,M14,M15 | P |
| 22 | 343 | G | Inférence | A03,A04,A05,A06,A07,A08 | P |
| 23 | 364 | G | Dimensionnement | M05,A03,A06 | P |
| 24 | 382 | G | Cartes et signaux | C03,C04,C05,C06 | P |
| 25 | 415 | G | Communication des résultats | C07,I09 | P |

Le sommaire du manuel 2026 ajoute l’IA au chapitre 4. Elle ne figure pas comme rubrique indépendante dans le Body of Knowledge public consulté. Le site l’enseigne sans la compter comme objectif d’examen assuré. La matrice CSSC évalue les rubriques principales, pas chaque puce de démonstration logicielle. La version Yellow a été comparée au niveau du sommaire. Les chapitres 1–12 du manuel Green constituent la référence commune de travail.

## Seconde passe et limites

- **P** pour la MSA croisée sur données brutes (M09, modèle additif contrôlé en Python). **I** pour les études imbriquées sur mesures destructives et la construction autonome de quelques cartes spécialisées. **P** pour les comparaisons multiples, diagnostics de régression et effets d’interaction avec incertitude. **A** pour un parcours guidé dans une installation Minitab réelle et la validation de toutes les manipulations Excel selon les langues et versions. Les calculs manuels et exemples de formules ne sont pas un test de ces logiciels.
- Les simulations et compléments peuvent être plus détaillés que l’objectif Yellow. La présence d’un cours commun ne rend pas toutes ses méthodes exigibles à tous les examens. Les résultats d’entraînement ne sont pas étalonnés. Un tirage répété peut exposer des variantes très proches, surtout en calcul.
- Tests exécutés avec succès via `node qa.cjs` et `python3 check_math.py`. JSON embarqué identique à la base, navigation des vues et des chapitres, huit calculateurs avec entrées par défaut, réponse unique en entraînement, favoris, sauvegarde/export et import, reprise et expiration, effectifs et scores des six formats, dix questions hors score par ASQ et deux extensions de temps. Vérification numérique de 161 questions à partir de l’énoncé, de 49 réponses de cas avec des calculs dédiés et d’un résultat principal par atelier. Ces contrôles ne valident pas chaque chiffre de la prose ni chaque distracteur ancien.
- Node simule le DOM et le stockage. La feuille de style prévoit le repli des contenus, les cibles tactiles et le défilement des tableaux. Chromium local indisponible. Aucun test visuel réel d’iPhone, d’iPad ou d’ordinateur et aucune validation du déploiement Pages. Les données restent locales au navigateur.

## Sources

- [ASQ Certified Six Sigma Green Belt — Body of Knowledge (2022), pages 4–9](https://www.asq.org/cert/resource/pdf/certification/cssgb-cert-insert.pdf)
- [ASQ Certified Six Sigma Green Belt — modalités](https://www.asq.org/cert/six-sigma-green-belt)
- [ASQ Certified Six Sigma Yellow Belt](https://www.asq.org/cert/six-sigma-yellow-belt)
- [PeopleCert/IASSC Green Belt syllabus v1.0, juin 2021, pages 6–9](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertgbsyllabusenv11.pdf)
- [PeopleCert/IASSC Yellow Belt syllabus v1.0, juin 2021, pages 6–8](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertybsyllabusenv11.pdf)
- [NIST/SEMATECH e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/)
- [NIST — Process capability](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm)
- [NIST — Statistical Process Control](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc12.htm)
- [CSSC · Lean Six Sigma Green Belt v2.0, août 2026](https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_LSS_GreenBelt_Certification_Training_Manual.pdf)
- [CSSC · Ressources par niveau](https://www.sixsigmacouncil.org/six-sigma-training-material/)
- [CSSC · Standard Yellow](https://www.sixsigmacouncil.org/lean-six-sigma-yellow-belt-certification/)
- [CSSC · Standard Green](https://www.sixsigmacouncil.org/lean-six-sigma-green-belt-certification-standard/)
- [ASQ · CSSYB Body of Knowledge 2022](https://www.asq.org/cert/resource/pdf/certification/cssyb-cert-insert.pdf)
- [CSSC · Lean Yellow Belt 2026](https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_LSS_YellowBelt_Certification_Training_Manual.pdf)
- [CSSC · Body of Knowledge](https://www.sixsigmacouncil.org/6-sigma-body-of-knowlege/)
- [NIST · Weibull §8.1.6.2](https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm)
- [NIST · Khi-deux §1.3.5.15](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm)
