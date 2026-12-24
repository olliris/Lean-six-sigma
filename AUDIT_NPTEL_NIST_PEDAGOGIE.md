# Audit différentiel NPTEL / NIST et pédagogie — 23 décembre 2026

## Périmètre et preuves

Instantané analysé : `course.json` blob 1e871bac0082b36230b89a63388030786c721a30 (62 leçons, 514 questions) et `app.js` blob b40e0f5d4e1c02285d99a43b0202ce245ad1391a (12 compléments, 3 lecteurs MIT intégrables et 11 renvois NPTEL). État des fichiers source, pas de test du déploiement public.

Sources : IIT Kharagpur / NPTEL, Prof. Jitesh J. Thakkar, cours 110105123, [plan officiel 63 leçons](https://archive.nptel.ac.in/content/syllabus_pdf/110105123.pdf), pp. 2–3 ; [édition en ligne](https://www.nptel.ac.in/courses/110105123). NIST/SEMATECH, [e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/), chapitres 1–8, sommaires et sections ciblées, consultés le 23 décembre 2026.

Ce travail est une cartographie thématique et une revue différentielle des explications existantes. Les 63 titres officiels, les huit chapitres NIST et les textes des modules associés ont été confrontés. Les vidéos complètes et leurs transcriptions n'ont pas été accessibles de manière fiable lors de cette passe : aucun visionnage exhaustif n'est revendiqué. La totalité des sous-sections du NIST et les cas détaillés NPTEL ne sont pas validés. Les notions universitaires sont des enrichissements et ne modifient pas la couverture CSSC ou les exigences officielles ASQ/IASSC.

C = sujet principal couvert par au moins une leçon avec théorie et pratique ; P = couverture partielle ou mise en pratique à approfondir ; M = enseignement dédié non repéré (les prérequis peuvent être présents). Statut relatif au plan des cours, pas à l'ensemble de chaque vidéo, sans déduire une probabilité de réussite. Les 63 entrées sont présentées ci-dessous : 42 C, 14 P, 7 M.

## NPTEL — matrice des 63 leçons

| N° | Sujet (reformulé) | Leçon(s) GitHub | Statut | Action / limite |
|---:|---|---|---|---|
| 1 | Introduction au cursus | D01 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 2 | Définir la qualité | D05 D13 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 3 | Historique de l’amélioration | D01 D13 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 4 | Principes Six Sigma I | D01 D08 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 5 | Principes Six Sigma II | D01 D08 D13 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 6 | Domaines d’application | D01 C08 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 7 | Gestion de la qualité | D05 D13 C07 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 8 | Management de la qualité globale | D13 | P | Un exemple supplémentaire de déploiement TQM. |
| 9 | Coût de la qualité | D09 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 10 | Voix du client | D05 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 11 | QFD | D05 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 12 | Outils de planification I | D11 D12 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 13 | Outils de planification II | D11 D12 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 14 | Choisir un projet | D06 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 15 | Charte et suivi | D06 D07 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 16 | Caractériser un processus | D04 M01 M02 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 17 | SIPOC | D04 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 18 | Collecter et résumer I | M01 M02 M03 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 19 | Collecter et résumer II | M01 M02 M03 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 20 | Systèmes de mesure | M08 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 21 | Étude R&R | M09 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 22 | Statistiques élémentaires | M03 M04 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 23 | Probabilités | M04 M12 M15 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 24 | Bases de la capabilité | M10 C02 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 25 | Indicateurs de capabilité | M10 M11 M13 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 26 | Atelier capabilité Minitab | M10 M13 | P | Reproduire atelier logiciel, entrée, sortie, diagnostics. |
| 27 | Capabilité non normale | M10 M04 M14 | P | Cas complet avec quantiles empiriques, ajustement et comparaison. |
| 28 | Bases des tests | A02 A03 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 29 | Test sur une population | A03 A05 A08 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 30 | Comparer deux populations | A04 A05 A08 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 31 | Atelier Minitab à deux populations | A05 | P | Lecture et reproduction des sorties Minitab, pas seulement calculs. |
| 32 | Association et régression | A09 I04 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 33 | Validation d’un modèle | I04 I05 I09 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 34 | ANOVA à un facteur | A06 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 35 | ANOVA à deux facteurs | A06 I06 M09 | P | Table complète avec effets principaux et interaction. |
| 36 | Analyse Multi-Vari | A01 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 37 | AMDEC | M07 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 38 | Introduction aux plans d’expérience | I06 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 39 | Plans randomisés par blocs | I06 | P | Exemple calculé avec effet du bloc et tableau ANOVA. |
| 40 | Atelier Minitab : plan en blocs | I06 | P | Tutoriel logiciel non démontré. |
| 41 | Factoriel complet | I06 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 42 | Atelier Minitab : factoriel | I06 | P | Tutoriel logiciel non démontré. |
| 43 | Factoriel fractionnaire | I06 | P | Construire générateur, relation définissante, alias et résolution. |
| 44 | Atelier Minitab : plan fractionnaire | I06 | P | Tutoriel logiciel non démontré. |
| 45 | Méthode Taguchi : bases | — | M | Introduire robustesse, facteurs de bruit, tableaux orthogonaux. |
| 46 | Méthode Taguchi : application | — | M | Cas original avec interprétation d’un ratio signal/bruit adapté. |
| 47 | Sept outils qualité | M02 M06 A01 A09 C02 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 48 | Bases SPC | C02 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 49 | Cartes continues | C03 C04 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 50 | Courbes de performance des cartes continues | C02 C03 C04 C06 | P | ARL de base présente ; calculer risque de non-détection selon le déplacement. |
| 51 | Cartes attributs | C05 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 52 | Courbes de performance des cartes attributs | C05 C06 | P | Probabilité de signal et ARL selon le taux réel, comparaison exacte. |
| 53 | Atelier Minitab : SPC | C03 C04 C05 C06 | P | Quelques contenus logiciels ; atelier complet non démontré. |
| 54 | Contrôle par échantillonnage des lots | — | M | Distinguer estimation et décision d'acceptation d'un lot. |
| 55 | Plans de réception par attributs I | M04 M12 | M | Appliquer (n,c), risque fournisseur/client et courbe OC. |
| 56 | Plans de réception par attributs II | M15 | M | Plans simples/doubles, risques AQL/LTPD, calculs et limites. |
| 57 | Plans de réception par variables | M10 | M | Cas dédié, hypothèses de distribution et plan contractuel. |
| 58 | Atelier Minitab : réception | — | M | Tutoriel ou équivalent logiciel après le cours écrit. |
| 59 | Conception Six Sigma, variantes DMA | D01 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 60 | Concevoir pour une cible X (DFX) | D01 | P | Expliquer design for reliability, maintainability, etc. |
| 61 | Gestion d’équipe | D07 D11 | C | Conserver ; détail exact de la vidéo non vérifié. |
| 62 | Étude de cas | C08 | C | Cas EAM original équivalent thématique ; cas spécifique NPTEL non vérifié. |
| 63 | Synthèse | D01 C08 | C | Conserver ; détail exact de la vidéo non vérifié. |

## NIST — huit chapitres et écarts prioritaires

| Chapitre | Leçons | Recommandation |
|---|---|---|
| [1 · Exploration des données](https://www.itl.nist.gov/div898/handbook/eda/eda_d.htm) | M02 M03 M04 M12 A01 A13 | Solide sur descriptif, distributions et graphes usuels. Approfondir diagnostic temporel et graphique à quatre vues, autocorrélation et méthode d'examen des valeurs atypiques ; tests supplémentaires uniquement si pertinents. Cas NIST non tous reproduits. |
| [2 · Système de mesure](https://www.itl.nist.gov/div898/handbook/mpc/mpc_d.htm) | M08 M09 M11 | R&R croisé et attribut détaillés, biais et linéarité présents. Manque structuration de l'incertitude type A/B, propagation, budget et incertitude élargie ; approfondir suivi de l'étalon et calibration. Très pertinent pour ARI/metrologie, sans fournir de critères d'acceptation réglementaires. |
| [3 · Caractérisation du processus](https://www.itl.nist.gov/div898/handbook/ppc/ppc_d.htm) | M01 M05 M09 M10 A01 A06 I04 | Plans de collecte, stabilité et capabilité présents. Ajouter étude de caractérisation complète depuis définition de la réponse, sources de variance et diagnostics jusqu'au rapport ; vérifier le choix du modèle. |
| [4 · Modélisation](https://www.itl.nist.gov/div898/handbook/pmd/pmd_d.htm) | I04 I05 I06 I09 | Régression, résidus, interactions, validation hors échantillon présentes. Développer intervalle de prédiction calculé, calibration par régression, cas complet de validation. Modèles non linéaires avancés, moindres carrés pondérés et plans optimaux en approfondissements, selon prérequis. |
| [5 · Amélioration / DOE](https://www.itl.nist.gov/div898/handbook/pri/pri_d.htm) | I06 I07 A06 | Plan factoriel et alias introduits. Approfondir blocs, ANOVA à deux facteurs, fractionnaire construit, confirmation. Taguchi en option NPTEL avancée ; surfaces de réponse, mélanges, plans optimaux hors noyau initial. |
| [6 · Contrôle et surveillance](https://www.itl.nist.gov/div898/handbook/pmc/pmc_d.htm) | M10 C02 C03 C04 C05 C06 M15 | SPC bien couvert au niveau univarié. Ajouter performances OC/ARL et réception par échantillonnage (§6.2) : plans simples, doubles et séquentiels, distinguer de la surveillance. Séries temporelles, ARIMA et multivarié à traiter en option avancée. |
| [7 · Comparaisons de processus](https://www.itl.nist.gov/div898/handbook/prc/prc_d.htm) | A02 A03 A04 A05 A06 A07 A08 A13 | Tests usuels et hypothèses détaillés. Consolider choix des tests, équivalence/IC, proportions rares, valeurs atypiques, tendances et exemples logiciels, ANOVA à plusieurs facteurs. Comparaison de taux de défaillance en passerelle EAM. |
| [8 · Fiabilité](https://www.itl.nist.gov/div898/handbook/apr/apr_d.htm) | M14 M15 A08 I09 | Survie, exponentielle, Weibull et lognormale introduites. Manquent modèle des systèmes réparables, traitement de la censure par méthode de Kaplan-Meier, MTBF/MTTR sous conventions explicites, comparaison de taux et analyse des données de maintenance. Privilégier ce complément EAM, sans le présenter comme obligatoire Green Belt. |

Références détaillées pour les lacunes confirmées : [incertitude type A §2.5.3](https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc53.htm), [type B §2.5.4](https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc54.htm), [plans en blocs §5.3.3.2](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm), [fractionnaires §5.3.3.4](https://www.itl.nist.gov/div898/handbook/pri/section3/pri334.htm), [réception §6.2.1](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm), [choisir un plan §6.2.3](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc23.htm), [modèles de réparation §8.1.7](https://www.itl.nist.gov/div898/handbook/apr/section1/apr17.htm).

## Pédagogie : défaut de dépendances dans le parcours actuel

Le parcours principal suit DMAIC. D01 introduit de nombreuses notions et 9 études de lecture critique ; M04 présente plusieurs lois et tests de normalité dans le même cours ; M10 calcule les indices de capabilité avant le module C02 qui enseigne la stabilité et les cartes ; M09 introduit une décomposition ANOVA avant A06 ; A03 est accessible en Yellow alors que A02 (distribution d'échantillonnage, erreur standard et IC) est uniquement Green. C'est acceptable comme bibliothèque de référence mais moins adapté à une première étude linéaire. Les quiz par leçon, la reprise, les notes et les exercices corrigés sont des éléments à préserver.

Proposition : un **parcours guidé** distinct du catalogue DMAIC et des index CSSC/ASQ/IASSC, sans changer les identifiants de cours ou QCM.

1. Se lever : D01 (introduction seule), D02–D04, M01–M03. Notions brèves ; exemples du même processus ; définitions, valeurs, unités, calcul du centre et de la dispersion, outils de base.
2. Marcher : D05–D10, M04–M05 fractionnés (probabilités, distributions, échantillonnage), M08, A01, C02 (principes de stabilité sans calcul complexe), A02 (l'erreur standard et l'IC en version introductive accessible au Yellow), M10–M11. M09 : version qualitative, puis calcul approfondi après ANOVA.
3. Courir : A03–A09 dans l'ordre des prérequis, I04–I05, C03–C05, puis M09 (calcul R&R), I06 et C06. Modules complémentaires ciblés insérés au moment approprié, pas simplement à la fin.
4. Sprinter : plans d'expériences avancés au besoin, C08 (projet fil rouge), révisions cumulatives, choix de méthode non indiqué dans les énoncés, examens blancs ciblés. Atelier fiabilité NIST adapté à l'EAM en option professionnelle.

Cette séquence est un noyau pédagogique, pas le nouvel index exhaustif des 62 leçons. Avant implémentation, relier chacune des 62 leçons et chaque micro-leçon à ses prérequis; conserver les niveaux d'examen en parallèle. Diviser les sujets denses en unités de 10–20 minutes, avec une seule nouveauté centrale, un exemple résolu, un exercice guidé, un rappel sans aide et un lien de révision. Proposer une voie essentielle et des approfondissements dépliables ; aucune connaissance requise pour le syllabus ne doit être reléguée dans une option facultative. Introduire les vidéos seulement après les prérequis si elles sont techniques. Réserver le parcours par thème pour les recherches et les révisions. Ne pas dupliquer les cours existants.

## Priorités de reprise

1. Reconfigurer le parcours guidé et les prérequis sans régression de la sauvegarde ; distinguer progression de lecture, performance récente et maîtrise différée.
2. Combler les lacunes communes NPTEL / NIST : réception statistique, performances des cartes, ANOVA deux facteurs et blocs, plans fractionnaires.
3. Compléter les exemples d'incertitude et fiabilité (forte utilité EAM) et les manipulations logicielles. Étudier Taguchi/DFX en enrichissement universitaire, prioriser selon référentiels officiels.
4. Consulter et valider les transcriptions/vidéos une par une lorsqu'elles sont disponibles ; ajouter les liens et exercices qui ne répètent pas les connaissances déjà acquises. Poursuivre la relecture NIST par section, commencer par §6.2, §2.5, §5.3.3 et §8.1/8.4. Consigner sections effectivement lues et limitations.

Aucune modification pédagogique du site n'est effectuée par ce rapport : le but est de permettre une évolution ciblée sans refaire les audits CSSC déjà validés.
