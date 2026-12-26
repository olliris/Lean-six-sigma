# Audit comparatif de la voix de référence F01 — 26 décembre 2026

**Statut : production suspendue. Audit acoustique de triage terminé ; aucune validation auditive ni qualification de locuteur. Aucun MP3 modifié.**

Référence choisie par Olivier : voix masculine du début de [F01 — Comprendre les nombres et les pourcentages](https://olliris.github.io/Lean-six-sigma/audio/F01-introduction.mp3#t=0,12). Les 12 premières secondes sont prises comme étalon opérationnel (choix de fenêtre pour cette analyse, non validation par Olivier de chaque seconde). Le segment Sound d’origine dure 22 s et correspond au fichier public. Les 43 MP3 locaux correspondaient aux objets Git de la branche redesign avant l’analyse.

## Résultats

- **43/43 MP3 analysés**, dont 42 avec au moins une fenêtre prioritaire.
- **2941 fenêtres** de 5 s ou dernière fenêtre d'au moins 2,5 s ; 2895 mesurables, 46 sans assez de trames voisées.
- **764 fenêtres prioritaires (26,4 % des mesurables)** ; 444 autres alertes (15,3 %), 1687 sans alerte (58,3 %). Il ne s'agit pas de pourcentages de locuteurs différents, de mots erronés ni de temps à régénérer.
- D04-intro est le seul fichier sans fenêtre prioritaire, mais présente trois autres alertes ; il n'est pas validé vocalement.
- Le F01 d’origine présente lui-même un écart marqué vers 0:20–0:25 (F0 médiane ≈ 250 Hz contre 140 Hz pour les 12 premières secondes). Cela correspond approximativement à la fin du premier segment de 22 s, mais la cause et l'identité des voix ne peuvent pas être établies par ces mesures.

## Synthèse par module

| Module | MP3 analysés | MP3 avec priorité | Fenêtres mesurables | Prioritaires | Autres alertes | Sans alerte |
|---|---:|---:|---:|---:|---:|---:|
| F01 | 7 | 7 | 385 | 152 (39,5 %) | 64 | 169 |
| F02 | 4 | 4 | 206 | 96 (46,6 %) | 22 | 88 |
| F03 | 3 | 3 | 176 | 53 (30,1 %) | 30 | 93 |
| F04 | 3 | 3 | 187 | 53 (28,3 %) | 36 | 98 |
| F05 | 4 | 4 | 285 | 34 (11,9 %) | 46 | 205 |
| F06 | 6 | 6 | 454 | 64 (14,1 %) | 74 | 316 |
| D01 | 6 | 6 | 475 | 116 (24,4 %) | 75 | 284 |
| D02 | 5 | 5 | 363 | 122 (33,6 %) | 49 | 192 |
| D04 | 5 | 4 | 364 | 74 (20,3 %) | 48 | 242 |

## Priorité d’écoute par fichier

Ordre selon la proportion de fenêtres prioritaires (ce n’est pas un classement de probabilité de changement de narrateur). Les liens pointent vers le fichier audio public et, si le navigateur gère les fragments temporels, vers la fenêtre signalée ; sinon, utiliser l’horodatage. L’enregistrement complet reste à écouter, y compris les fenêtres sans alerte.

| Podcast | Prioritaires / mesurables | Autres alertes | Extrait à vérifier |
|---|---:|---:|---|
| Compter, comprendre les unités et calculer (F01-operations.mp3) | 34/45 (75,6 %) | 3 | [0:10–0:15](https://olliris.github.io/Lean-six-sigma/audio/F01-operations.mp3#t=10,15.0) — 286 Hz (priority) |
| Les pourcentages et la règle de trois (F01-proportion.mp3) | 41/57 (71,9 %) | 7 | [3:10–3:15](https://olliris.github.io/Lean-six-sigma/audio/F01-proportion.mp3#t=190,195.0) — 254 Hz (priority) |
| Mesurer une amélioration : écarts, points et taux (F02-variations.mp3) | 57/80 (71,2 %) | 13 | [5:25–5:30](https://olliris.github.io/Lean-six-sigma/audio/F02-variations.mp3#t=325,330.0) — 276 Hz (priority) |
| Révision active D04 — Exercices et corrigés (D04-revision.mp3) | 19/33 (57,6 %) | 7 | [1:10–1:15](https://olliris.github.io/Lean-six-sigma/audio/D04-revision.mp3#t=70,75.0) — 267 Hz (priority) |
| Révision active D01 — choisir, mesurer, tester et maîtriser (D01-revision.mp3) | 31/55 (56,4 %) | 6 | [3:30–3:35](https://olliris.github.io/Lean-six-sigma/audio/D01-revision.mp3#t=210,215.0) — 242 Hz (priority) |
| Moyenne, médiane, mode et dispersion (F04-position-dispersion.mp3) | 41/80 (51,2 %) | 16 | [2:35–2:40](https://olliris.github.io/Lean-six-sigma/audio/F04-position-dispersion.mp3#t=155,160.0) — 276 Hz (priority) |
| Lire les tableaux et graphiques sans se tromper (F03-tableaux-graphiques.mp3) | 34/71 (47,9 %) | 13 | [4:25–4:30](https://olliris.github.io/Lean-six-sigma/audio/F03-tableaux-graphiques.mp3#t=265,270.0) — 267 Hz (priority) |
| Révision active F01 : les outils de calcul (F01-revision.mp3) | 15/34 (44,1 %) | 8 | [0:55–1:00](https://olliris.github.io/Lean-six-sigma/audio/F01-revision.mp3#t=55,60.0) — 267 Hz (priority) |
| D02 · Partie 2 — Mesurer les pertes et observer le Gemba (D02-main-02.mp3) | 40/101 (39,6 %) | 4 | [4:30–4:35](https://olliris.github.io/Lean-six-sigma/audio/D02-main-02.mp3#t=270,275.0) — 286 Hz (priority) |
| Introduction D02 — Reconnaître la valeur et les pertes (D02-intro.mp3) | 5/13 (38,5 %) | 1 | [0:05–0:10](https://olliris.github.io/Lean-six-sigma/audio/D02-intro.mp3#t=5,10.0) — 242 Hz (priority) |
| Calculer sans peur : opérations, fractions et pourcentages (F01-capsule.mp3) | 27/74 (36,5 %) | 16 | [2:15–2:20](https://olliris.github.io/Lean-six-sigma/audio/F01-capsule.mp3#t=135,140.0) — 235 Hz (priority) |
| Comparer avant et après : points, taux et réduction relative (F02-capsule.mp3) | 26/74 (35,1 %) | 6 | [1:00–1:05](https://olliris.github.io/Lean-six-sigma/audio/F02-capsule.mp3#t=60,65.0) — 239 Hz (priority) |
| D02 · Partie 3 — Flux, juste-à-temps et théorie des contraintes (D02-main-03.mp3) | 32/95 (33,7 %) | 19 | [3:15–3:20](https://olliris.github.io/Lean-six-sigma/audio/D02-main-03.mp3#t=195,200.0) — 286 Hz (priority) |
| Les décimales et les fractions, vraiment depuis zéro (F01-fractions.mp3) | 24/73 (32,9 %) | 15 | [2:25–2:30](https://olliris.github.io/Lean-six-sigma/audio/F01-fractions.mp3#t=145,150.0) — 239 Hz (priority) |
| Révision active D02 — Classer, mesurer et améliorer les pertes (D02-revision.mp3) | 18/55 (32,7 %) | 9 | [4:05–4:10](https://olliris.github.io/Lean-six-sigma/audio/D02-revision.mp3#t=245,250.0) — 242 Hz (priority) |
| Probabilité, distributions et échantillonnage : raisonner sur l'incertitude (F06-capsule.mp3) | 25/82 (30,5 %) | 15 | [5:05–5:10](https://olliris.github.io/Lean-six-sigma/audio/F06-capsule.mp3#t=305,310.0) — 222 Hz (priority) |
| Révision active F02 : comparer taux, volumes et variations (F02-revision.mp3) | 10/33 (30,3 %) | 2 | [1:25–1:30](https://olliris.github.io/Lean-six-sigma/audio/F02-revision.mp3#t=85,90.0) — 267 Hz (priority) |
| D01 · Partie 1 — Fondamentaux et choix de méthode (D01-main.mp3) | 29/99 (29,3 %) | 12 | [5:05–5:10](https://olliris.github.io/Lean-six-sigma/audio/D01-main.mp3#t=305,310.0) — 229 Hz (priority) |
| D01 · Partie 4 — Responsabilités, DMADV et pérennisation (D01-main-04.mp3) | 21/73 (28,8 %) | 17 | [0:05–0:10](https://olliris.github.io/Lean-six-sigma/audio/D01-main-04.mp3#t=5,10.0) — 262 Hz (priority) |
| D02 · Partie 1 — Valeur et familles de gaspillage (D02-main.mp3) | 27/99 (27,3 %) | 16 | [7:40–7:45](https://olliris.github.io/Lean-six-sigma/audio/D02-main.mp3#t=460,465.0) — 267 Hz (priority) |
| D04 · Partie 3 — Mesurer et améliorer le flux (D04-main-03.mp3) | 29/120 (24,2 %) | 13 | [2:35–2:40](https://olliris.github.io/Lean-six-sigma/audio/D04-main-03.mp3#t=155,160.0) — 262 Hz (priority) |
| Lire les données : tableaux, graphiques et taux globaux (F03-capsule.mp3) | 15/70 (21,4 %) | 11 | [4:35–4:40](https://olliris.github.io/Lean-six-sigma/audio/F03-capsule.mp3#t=275,280.0) — 258 Hz (priority) |
| D01 · Partie 3 — DPMO, niveau sigma et sélection de projet (D01-main-03.mp3) | 24/116 (20,7 %) | 30 | [3:20–3:25](https://olliris.github.io/Lean-six-sigma/audio/D01-main-03.mp3#t=200,205.0) — 235 Hz (priority) |
| Puissances, racines et équations : calculer pas à pas (F05-puissances-equations.mp3) | 14/69 (20,3 %) | 11 | [5:35–5:40](https://olliris.github.io/Lean-six-sigma/audio/F05-puissances-equations.mp3#t=335,340.0) — 250 Hz (priority) |
| Introduction D01 — comprendre le but de Lean Six Sigma (D01-intro.mp3) | 4/20 (20,0 %) | 3 | [0:35–0:40](https://olliris.github.io/Lean-six-sigma/audio/D01-intro.mp3#t=35,40.0) — 267 Hz (priority) |
| D04 · Partie 1 — Comprendre et délimiter le processus (D04-main.mp3) | 18/102 (17,6 %) | 12 | [6:55–7:00](https://olliris.github.io/Lean-six-sigma/audio/D04-main.mp3#t=415,420.0) — 320 Hz (priority) |
| Révision active F06 : probabilités et inférence (F06-revision.mp3) | 7/44 (15,9 %) | 9 | [2:40–2:45](https://olliris.github.io/Lean-six-sigma/audio/F06-revision.mp3#t=160,165.0) — 235 Hz (priority) |
| Points de pourcentage et réduction relative (F02-introduction.mp3) | 3/19 (15,8 %) | 1 | [0:45–0:50](https://olliris.github.io/Lean-six-sigma/audio/F02-introduction.mp3#t=45,50.0) — 235 Hz (priority) |
| Moyenne, médiane, mode : comprendre le centre et la dispersion (F04-capsule.mp3) | 10/70 (14,3 %) | 14 | [0:25–0:30](https://olliris.github.io/Lean-six-sigma/audio/F04-capsule.mp3#t=25,30.0) — 242 Hz (priority) |
| Probabilités, événements et arbres de probabilités (F06-probabilites.mp3) | 11/79 (13,9 %) | 13 | [2:00–2:05](https://olliris.github.io/Lean-six-sigma/audio/F06-probabilites.mp3#t=120,125.0) — 267 Hz (priority) |
| Tests d'hypothèses : p-valeur, seuil et décision (F06-tests-hypotheses.mp3) | 11/87 (12,6 %) | 13 | [3:05–3:10](https://olliris.github.io/Lean-six-sigma/audio/F06-tests-hypotheses.mp3#t=185,190.0) — 246 Hz (priority) |
| Comprendre les nombres et les pourcentages (F01-introduction.mp3) | 3/24 (12,5 %) | 3 | [0:20–0:25](https://olliris.github.io/Lean-six-sigma/audio/F01-introduction.mp3#t=20,25.0) — 250 Hz (priority) |
| Des équations à la variance et à l'écart-type (F05-capsule.mp3) | 12/97 (12,4 %) | 13 | [5:55–6:00](https://olliris.github.io/Lean-six-sigma/audio/F05-capsule.mp3#t=355,360.0) — 211 Hz (priority) |
| Révision active F03 : lire les données et pondérer (F03-revision.mp3) | 4/35 (11,4 %) | 6 | [2:50–2:55](https://olliris.github.io/Lean-six-sigma/audio/F03-revision.mp3#t=170,175.0) — 333 Hz (priority) |
| Nombres négatifs, écarts et ordre des opérations (F01-signs.mp3) | 8/78 (10,3 %) | 12 | [0:50–0:55](https://olliris.github.io/Lean-six-sigma/audio/F01-signs.mp3#t=50,55.0) — 242 Hz (priority) |
| Distributions et échantillonnage : comprendre les données et le hasard (F06-distributions-echantillons.mp3) | 8/88 (9,1 %) | 13 | [6:50–6:55](https://olliris.github.io/Lean-six-sigma/audio/F06-distributions-echantillons.mp3#t=410,415.0) — 211 Hz (priority) |
| D04 · Partie 2 — Construire un SIPOC et choisir la bonne carte (D04-main-02.mp3) | 8/94 (8,5 %) | 13 | [7:45–7:50](https://olliris.github.io/Lean-six-sigma/audio/D04-main-02.mp3#t=465,470.0) — 267 Hz (priority) |
| Variance et écart-type : population et échantillon (F05-variance-ecart-type.mp3) | 6/85 (7,1 %) | 17 | [3:45–3:50](https://olliris.github.io/Lean-six-sigma/audio/F05-variance-ecart-type.mp3#t=225,230.0) — 235 Hz (priority) |
| D01 · Partie 2 — DMAIC, mesure, preuve et causalité (D01-main-02.mp3) | 7/112 (6,2 %) | 7 | [2:25–2:30](https://olliris.github.io/Lean-six-sigma/audio/D01-main-02.mp3#t=145,150.0) — 276 Hz (priority) |
| Révision active F05 : équations, variance et écart-type (F05-revision.mp3) | 2/34 (5,9 %) | 5 | [0:00–0:05](https://olliris.github.io/Lean-six-sigma/audio/F05-revision.mp3#t=0,5.0) — 250 Hz (priority) |
| Révision active F04 : moyenne, médiane et dispersion (F04-revision.mp3) | 2/37 (5,4 %) | 6 | [2:35–2:40](https://olliris.github.io/Lean-six-sigma/audio/F04-revision.mp3#t=155,160.0) — 229 Hz (priority) |
| Intervalles de confiance : mesurer l'incertitude d'une moyenne (F06-intervalles-confiance.mp3) | 2/74 (2,7 %) | 11 | [5:45–5:50](https://olliris.github.io/Lean-six-sigma/audio/F06-intervalles-confiance.mp3#t=345,350.0) — 211 Hz (priority) |
| Introduction D04 — Du gaspillage au processus (D04-intro.mp3) | 0/15 (0,0 %) | 3 | [0:05–0:10](https://olliris.github.io/Lean-six-sigma/audio/D04-intro.mp3#t=5,10.0) — 108 Hz (review) |

## Méthode et limites

- Décodeur FFmpeg : mono 8 kHz, filtrage 70–3300 Hz. Trames 50 ms, pas 40 ms ; détection de périodicité par autocorrélation normalisée, sélection du pic suffisamment fort (seuil 0,65, 88 % du maximum), exclusion des faibles niveaux.
- Comparaison de la hauteur fondamentale F0 médiane et des changements entre fenêtres successives, et de l’enveloppe spectrale (12 coefficients MFCC sans énergie, médianes et écarts interquartiles des trames voisées, distance normalisée sur l’étalon). 18 trames voisées minimum par fenêtre = 0,72 s de trames échantillonnées, pas une durée parlée continue.
- Étendue des médianes F0 des huit fenêtres de référence chevauchantes : 108.1 à 153.8 Hz ; médiane de l’étalon 140.4 Hz. Les fenêtres chevauchantes ne sont pas indépendantes.
- Règles heuristiques : alerte hauteur hors plage des fenêtres de référence élargie de 3,5 demi-tons (Δ médian < -8.02 ou > 5.09 demi-tons), alerte spectrale si distance > 0.45, alerte saut entre fenêtres de 5 demi-tons ou plus. Priorité si hauteur et spectre signalés ensemble, ou |Δ médian| ≥ 7 demi-tons, ou saut conjoint avec l'une des deux alertes. Sinon revue si au moins une alerte.
- Ces seuils sont des règles de triage internes, non validées scientifiquement pour la reconnaissance de locuteur. L’accent, les mots et voyelles prononcés, la prosodie, le micro, les artefacts et les erreurs d’octave peuvent fausser les mesures. Une fenêtre sans alerte n’établit pas une voix identique. Un écart n’établit pas le genre ou l’identité d’un locuteur.
- L’environnement ne permet pas l’écoute audio directe ; aucun passage n’a été validé à l’oreille. Il n’existe pas ici de modèle de vérification de locuteur calibré. Les conclusions portent exclusivement sur des écarts de signal.

## Fichiers de traçabilité

- [Inventaire par MP3](AUDIO_VOICE_REFERENCE_SUMMARY.csv) : 43 lignes de données, avec trois horodatages par fichier.
- [Fenêtres acoustiques](AUDIO_VOICE_REFERENCE_WINDOWS.csv) : 2 941 lignes de données, dont fenêtres non mesurables.
- [Mesures et paramètres de référence](AUDIO_VOICE_REFERENCE_METRICS.json).
- [Script d’analyse reproductible](audit_voice_reference.py).
- [Configuration vocale](AUDIO_VOICE_CONFIG.json), [journal vocal](AUDIO_VOICE_AUDIT.md), [registre des épisodes](AUDIO_EPISODES_REGISTER.csv).

## Suite

Prioriser les enregistrements à nombreuses fenêtres signalées, en commençant par F01-operations, F01-proportion et F02-variations, mais conserver tous les fichiers actuels et les manuscrits. L’essai de qualification par continuation originale a été bloqué le 26 décembre 2026 par Sound. Ne pas lancer un nouvel essai pour contourner ce blocage, ne pas utiliser une nouvelle voix, ne pas reprendre D05. Une vérification auditive comparative à partir d’une méthode autorisée et constante reste indispensable avant correction et validation.
