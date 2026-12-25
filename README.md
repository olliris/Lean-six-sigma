# Lean Six Sigma Study Lab — Yellow & Green Belt

## Formation multimodale · 24 décembre 2026 · premier lot

Deux introductions audio pilotes F01 et F02 et six capsules principales du socle mathématique F01–F06 (voix identique, contrôle auditif à confirmer), parcours podcast synchronisé, mathématiques renforcées, projet DMAIC fil rouge et aide contextualisée vers ChatGPT. Le professeur OpenAI direct est préparé en backend, non déployé. Voir [audit de livraison](MULTIMODAL_AUDIT.md), [matrice](MULTIMODAL_COVERAGE.csv), [plan de production](AUDIO_PLAN.csv) et [intégration sécurisée](tutor-worker/README.md). L’interface redesign, les contenus, QCM et sauvegardes antérieurs sont préservés. Les 25 micro-leçons mathématiques ont des approfondissements audio. 6/6 révisions actives sont disponibles. Voir [état du socle mathématique](MATHS_V2.md) et [couverture audio](MATHS_AUDIO_COVERAGE.csv). Les cours théoriques CSSC D01, D02 et D04 sont publiés : cours principaux en parties enchaînables, introductions et révisions. Suivre la progression dans [le journal de production audio](AUDIO_THEORY_LOG.md), [le registre de reprise](AUDIO_PRODUCTION.md), [l’inventaire par épisode](AUDIO_EPISODES_REGISTER.csv) et [la configuration vocale](AUDIO_VOICE_CONFIG.json).


## Parcours guidé et ressources universitaires · 23 décembre 2026

La branche publiée `redesign` intègre le parcours de 68 unités (6 remises à niveau et 62 leçons existantes), en 9 paliers, et les 12 compléments MIT/NPTEL/NIST. L’interface de tableau de bord, les figures, les 514 QCM, les notes et les résultats antérieurs restent accessibles. Le parcours guidé est accessible depuis l’accueil et la navigation mobile. Son suivi est distinct du cours complet DMAIC, avec validation pédagogique à 80 % des dernières réponses correctes et toutes les questions traitées. Le contenu original du cours et ses identifiants sont inchangés.


## 4.0 · 18 décembre 2026 · Refonte de l'interface (branche `redesign`)

Nouvelle interface « Study Lab » partagée avec l'app IAM : barre latérale sur ordinateur, barre d'onglets et menu « Plus » sur iPhone, mode clair et sombre, recherche globale (leçons, notes et glossaire). Le tableau de bord affiche la reprise exacte, la progression, les points faibles, les derniers examens, la réussite par phase et l'historique d'apprentissage. Les leçons sont découpées en blocs (objectif, exemple professionnel, exercice à correction masquée, consolidation) avec un sommaire et des boutons précédent et suivant. Les approfondissements et les études du manuel sont repliés et marqués « Facultatif ». Huit schémas exacts, générés par figures_build.py à partir des exemples des leçons : DMAIC, SIPOC et ligne de temps, Pareto, Ishikawa, loi normale, capabilité, carte I et régression. Les examens gardent le chronomètre, la marque « à revoir » et l'absence de correction avant soumission. Après chaque session, un bouton permet de refaire uniquement les erreurs.

Aucune donnée pédagogique n'a été modifiée : course.json et le JSON embarqué sont identiques, et les identifiants de leçons et de questions sont conservés. La clé de stockage `lss-study-lab-v1` est inchangée. Un champ facultatif `log` (historique) y a été ajouté, et le thème est enregistré séparément sous `study-lab-theme`. Contrôles réussis : node qa.cjs, avec en plus les schémas, l'historique et la reprise des erreurs ; audit_check.py ; check_math.py ; comparaison du texte rendu avant et après pour les 62 leçons, les 9 pages et les 514 questions ; rendu Chrome à 320, 375, 768 et 1280 px sans défilement horizontal ; cibles tactiles d'au moins 44 px et contrastes AA en clair et en sombre. Aucun essai sur un iPhone réel.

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


## Parcours guidé · 3.0

Choisis Yellow ou Green sur l’accueil. La reprise mémorise la dernière leçon ouverte par niveau. Dans Cours, cherche une notion ou utilise le guide CSSC. Le sommaire de phase, Aa et l’étoile permettent de naviguer, agrandir et enregistrer une leçon. Réviser ouvre les notes et le QCM. Bilan détaillé donne accès au plan de révision et aux erreurs. Les notes sont locales et incluses dans l’export via Historique. Utilise des données fictives.

Les 62 chapitres et 441 QCM antérieurs sont conservés. Chaque chapitre reçoit un approfondissement et un exercice corrigé. Cinq simulations portent sur l’attente, la capabilité, l’échantillon, le choix multicritère et la carte u. Le guide relie les 25 chapitres du manuel CSSC Lean Green Belt v2.0, août 2026, aux leçons. Les pages indiquent le début du chapitre. Les renvois servent à retrouver les thèmes. Les cas et hypothèses pédagogiques sont originaux.

Les anciennes matrices ci-dessous restent des évaluations historiques. Chaque ligne précédemment partielle renvoie désormais à au moins un chapitre enrichi. Il reste à vérifier les sous-sections du manuel une à une, la reproduction des manipulations Excel et Minitab selon version, les variantes logicielles des tests et l’équivalence de difficulté des épreuves. Les limites des corrections QCM de la v2.2 restent applicables.

Les commandes `node qa.cjs` et `python3 check_math.py` vérifient le rendu simulé, les niveaux, les sauvegardes, les examens et une sélection de calculs. Aucun test physique iOS ni validation exhaustive des affirmations ne se déduit de ces contrôles.


Site d'apprentissage autonome en français. Aucune dépendance externe ni compte utilisateur. Les exemples sont fictifs, les QCM originaux ; il ne s'agit pas d'une formation accréditée ni d'une banque d'examen officielle.

[Audit, matrices et tests](AUDIT_REPORT.md) · [Notes](study_notes.md)

## Contenu

- 62 chapitres avec théorie, exemples et exercices corrigés.
- 441 questions et 10 études quantitatives supplémentaires et 62 cas de synthèse corrigés en complément des exercices initiaux.
- 8 ateliers approfondis, 111 cartes de vocabulaire, 42 formules et 8 calculateurs.
- Progression locale, favoris, questions ratées, historique, export/import JSON.
- CSSC standard Yellow et Green, ASQ Yellow CBT et Green CBT, PeopleCert IASSC Yellow et Green. Les quatre points par réponse CSSC sont une convention de simulation.
- Examens blancs IASSC Yellow (60, 120 min), Green (100, 180 min) et entraînement de type ASQ Green (100 notées + 10 non notées, 258 min). Questions en français ; l'examen ASQ Green réel est en anglais et son score est calculé selon les règles de l'organisme. Le mode ASQ du site fournit un score brut, pas un verdict de certification.
- Jeu CSV synthétique pour travailler le nettoyage, les comparaisons avant/après, les effets de mix et les tableaux de bord. Ce jeu est un exercice indépendant ; ses données ne représentent pas un employeur réel ni nécessairement les chiffres de tous les ateliers.

## Révision

Le plan de révision dans Bilan détaillé indique les chapitres lus et les questions réussies à la dernière tentative. Les références sont des rapprochements pédagogiques PeopleCert Green 2021 / ASQ CSSGB 2022. Certains chapitres communs dépassent le niveau Yellow.

Résous les cas sur papier avant de déplier la correction. Reprends les calculs avec un tableur, indique les hypothèses, puis explique la décision que tu prendrais. Les simulations diversifient les chapitres avant de reprendre une deuxième question du même chapitre. Le mode ASQ sépare les 11 questions générales des 20 de Define. Les classements des questions entre domaines restent approximatifs.

## GitHub Pages
Settings → Pages → Deploy from a branch → main → / (root) → Save.
Ouvrir index.html dans un navigateur. Toutes les données du site sont intégrées dans index.html ; course.json est la copie éditable. Si tu modifies les cours, synchronise le JSON du script dataset dans index.html.

## Références
- [ASQ Certified Six Sigma Green Belt — Body of Knowledge (2022), pages 4–9](https://www.asq.org/cert/resource/pdf/certification/cssgb-cert-insert.pdf) — Référentiel de couverture ; consulter l'édition en vigueur avant inscription.
- [ASQ Certified Six Sigma Green Belt — modalités](https://www.asq.org/cert/six-sigma-green-belt) — 110 questions, 258 minutes, open book, 100 notées et 10 non notées ; conditions d'expérience.
- [ASQ Certified Six Sigma Yellow Belt](https://www.asq.org/cert/six-sigma-yellow-belt) — Vérifier le référentiel et les conditions propres à ASQ.
- [PeopleCert/IASSC Green Belt syllabus v1.0, juin 2021, pages 6–9](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertgbsyllabusenv11.pdf) — 100 QCM, 180 minutes, 70%; pondération 19/32/22/8/19.
- [PeopleCert/IASSC Yellow Belt syllabus v1.0, juin 2021, pages 6–8](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertybsyllabusenv11.pdf) — 60 questions, 120 minutes, 70%; Define 48,5%, Measure 40%, Control 11,5%.
- [NIST/SEMATECH e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/) — Référence pour statistiques, MSA, capabilité, DOE, SPC.
- [NIST — Process capability](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm) — Indices et hypothèses de capabilité.
- [NIST — Statistical Process Control](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc12.htm) — Principes du contrôle statistique.

## Limites
Les supports sont indépendants et ne remplacent pas les lectures officielles ni les exercices pratiques. Les formules et seuils doivent être appliqués avec leurs hypothèses. Toute intervention sur un système critique nécessite les validations et autorisations appropriées. Les informations de certification doivent être vérifiées à l'inscription. La progression reste sur le navigateur et n'est pas synchronisée automatiquement.
