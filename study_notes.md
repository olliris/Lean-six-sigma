# Lean Six Sigma — Yellow & Green Belt

Formation indépendante non agréée ; exemples et QCM originaux, données fictives. Ne remplace pas un cours certifiant ni la documentation officielle. Toute modification d'un processus de sécurité exige les autorisations et validations applicables.

## Méthode de travail

Lire le chapitre, refaire l'exemple, résoudre l'exercice sans regarder la correction, puis répondre au QCM. Refaire les exercices chiffrés avec un tableur ou à la main. Utiliser le référentiel officiel pour vérifier les exigences de la certification choisie. Les statistiques supposent une mesure fiable et un plan approprié.

## D01 — Lean, Six Sigma et choix de méthode (Tronc commun)

Lean vise la valeur et la fluidité du travail ; Six Sigma vise la réduction des défauts et de la variabilité. Les deux approches sont complémentaires. Le contrôle statistique de Shewhart, les travaux de Deming et Juran, le système Toyota et le développement de Six Sigma chez Motorola ont contribué à leur évolution. Un projet ne consiste pas simplement à supprimer des coûts ou à utiliser des outils statistiques.

DMAIC signifie Define, Measure, Analyze, Improve, Control. Define fixe le problème et la cible, Measure construit une mesure fiable, Analyze vérifie les causes, Improve teste les solutions et Control maintient le résultat. Un tollgate est une revue de phase où le sponsor vérifie les preuves et décide de poursuivre. DMADV (Define, Measure, Analyze, Design, Verify) et IDOV (Identify, Design, Optimize, Verify) sont des méthodes de conception lorsque le processus n'existe pas ou doit être redessiné. Une correction directe suffit parfois si la cause et la solution sont établies. La maîtrise d'un danger immédiat précède toujours le projet.

Y=f(X) indique qu'un résultat dépend de facteurs d'entrée. Il faut tester ces facteurs : une hypothèse ou une corrélation ne prouve pas une cause.

**Exemple :** Dans un atelier fictif, les ordres de travail sont souvent retournés pour données manquantes et ont un délai très variable. Lean examine les attentes et transmissions, Six Sigma identifie les facteurs associés aux défauts et à la dispersion.

**Exercice :** Choisis une méthode : erreur connue dans un formulaire, délais chroniques de cause inconnue, nouveau service à concevoir.

**Correction :** Correction directe, DMAIC, puis DMADV ou méthode de conception adaptée.

## D02 — Valeur, gaspillage, Gemba et flux (Tronc commun)

La valeur dépend des exigences du client interne ou externe, du service et des obligations. Une activité qui transforme utilement le résultat et est bien réalisée peut être à valeur ajoutée. Certaines activités sans valeur directe sont indispensables : sécurité, conformité, traçabilité. Les supprimer sans analyse serait dangereux.

Les gaspillages sont transport, inventaire, mouvements, attente, surproduction, surtraitement et défauts ; le potentiel humain inutilisé est souvent ajouté (TIMWOODS). Muda désigne le gaspillage, mura les irrégularités, muri la surcharge. Au Gemba, observe le travail réel et écoute les opérateurs : les cartes théoriques omettent fréquemment exceptions et reprises. Un spaghetti diagram trace les déplacements. Le flux tiré (pull) déclenche le travail selon le besoin plutôt que d'empiler des dossiers. Le flux continu limite les lots quand les contraintes le permettent.

La théorie des contraintes identifie le goulot, exploite sa capacité sans sacrifier la qualité, subordonne les autres activités, puis augmente la capacité si nécessaire. Mesure le système entier : améliorer une étape non contrainte ne garantit pas davantage de débit.

**Exemple :** Un équipement attend deux jours un emplacement ou une validation alors que le traitement actif dure vingt minutes. Sépare attentes évitables et contrôles obligatoires.

**Exercice :** Classe une attente de signature, un dossier refait, un déplacement inutile et un contrôle obligatoire.

**Correction :** Attente ; défaut/reprise ; mouvement ; activité nécessaire sans valeur directe, à optimiser sans supprimer l'exigence.

## D03 — 5S, management visuel et standard work (Tronc commun)

5S organise le travail pour faciliter l'exécution et détecter les écarts. Sort : trier ce qui est nécessaire et traiter le surplus selon les règles. Set in order : déterminer une place, quantité et accès logique. Shine : nettoyer et inspecter pour révéler les anomalies. Standardize : définir repères, responsabilités et critères. Sustain : intégrer formation, audits et correction des écarts aux routines. Ce n'est pas un rangement ponctuel.

Le management visuel rend une situation anormale visible rapidement : emplacement vide, stock sous seuil, statut d'un équipement, attente d'autorisation. Le standard work décrit la meilleure méthode actuelle connue, avec séquence, conditions, points de qualité et réaction aux anomalies. Il est révisable après une amélioration validée. Dans un processus répétitif, il peut inclure le takt, la séquence et le stock standard ; dans un service, les décisions et interfaces.

Mesure temps de recherche, erreurs, distances et sécurité avant/après ; une belle photo n'est pas une preuve d'amélioration.

**Exemple :** Trois références visuellement proches sont rangées dans des emplacements identifiés, avec contrôle de réapprovisionnement et validation des références.

**Exercice :** Construis une démarche 5S pour une armoire de pièces ; comment vérifier la durabilité ?

**Correction :** Inventaire, tri autorisé, emplacements, nettoyage/inspection, standard, propriétaire, audits ; comparer temps de recherche et erreurs sur plusieurs mois.

## D04 — Processus, SIPOC, cartographie et VSM (Tronc commun)

Définis le processus par son début, sa fin, ses clients, sa population et ses exclusions. Le SIPOC (Suppliers, Inputs, Process, Outputs, Customers) fournit une vue macro de quelques étapes et interfaces. Une carte détaillée (flowchart) décrit séquence et décisions ; une swimlane sépare les rôles et transmissions. Observe le processus réel (as-is), exceptions incluses.

La Value Stream Map (VSM) représente flux de dossiers ou de matière et flux d'information. Elle distingue traitement, attente, stock en cours, disponibilité et déclenchement. À partir de l'état actuel, élabore un futur état faisable. Le lead time mesure le délai de bout en bout ; cycle time doit être défini (cadence ou durée de traitement), touch time désigne le temps actif. Process cycle efficiency = temps à valeur ajoutée / délai total, unités cohérentes. Les contrôles obligatoires doivent apparaître.

Little's Law : dans un système stable en moyenne, WIP = throughput × lead time, avec même périmètre et unités. Diminuer le WIP sans dégrader le débit peut diminuer le délai.

**Exemple :** Un ordre passe demande, validation, préparation, intervention, vérification, clôture ; 45 min actives sur 15 heures ouvrées.

**Exercice :** 60 dossiers en cours, 12 terminés/jour : estime le délai moyen.

**Correction :** 60/12 = 5 jours selon Little, sous hypothèse de stabilité moyenne.

## D05 — VOC, VOB, VOE, CTQ et Kano (Tronc commun)

Voice of Customer (VOC) recueille besoins et attentes ; Voice of Business (VOB) concerne stratégie, coût et obligations ; Voice of Employee (VOE) les difficultés et conditions du travail. Recueille les informations par entretiens, observation, sondage ou analyse des réclamations, en évitant les questions orientées et les échantillons biaisés. Segmente les attentes si nécessaire.

Traduis une demande vague en Critical to Quality (CTQ) : besoin → facteur déterminant → exigence observable, seuil, unité, population et mesure. CTX étend la logique au coût, délai ou sécurité. Kano distingue exigences de base, attributs de performance et facteurs d'enchantement. QFD relie les attentes aux caractéristiques techniques via une matrice pondérée. Ces outils aident à arbitrer, sans remplacer la réglementation.

Valide les CTQ avec les parties concernées et traduis-les en indicateurs. Si les attentes sont contradictoires, explicite le compromis et les contraintes non négociables.

**Exemple :** « Je veux mes équipements plus vite » devient « 90% des dossiers en moins de 24 h ouvrées entre réception et remise à disposition, sans baisse de conformité ».

**Exercice :** Traduis « données EAM fiables » en deux CTQ.

**Correction :** Identifiants uniques vérifiés pour 99% des actifs critiques ; concordance de 98% des enregistrements de test avec les preuves dans un échantillon défini. Seuils à valider.

## D06 — Charte, sélection du projet et business case (Tronc commun)

Évalue un projet selon impact client, stratégie, coût, risque, données, périmètre, soutien et ressources. Évite de partir d'une solution déjà imposée. Le benchmarking interne, concurrentiel ou fonctionnel exige des conditions et définitions comparables.

La project charter contient problème, justification, périmètre et exclusions, baseline ou plan de mesure, objectif SMART, indicateur principal et indicateurs d'équilibre, ressources, équipe, calendrier, risques et sponsor. Le problème décrit l'écart, le lieu, la période et son ampleur sans présumer la cause. L'objectif fixe la cible et la date sans imposer la solution. Le business case distingue réduction de coût, capacité libérée, service et risque évité.

Un Green Belt peut diriger une amélioration locale significative. Le scope creep se gère par une décision explicite et l'approbation du sponsor. Prévois des jalons, des livrables et des critères de poursuite.

**Exemple :** Au T3, 90 ordres sur 500 sont retournés pour données manquantes. Cible : 5% maximum d'ici fin T1, sans dégrader le délai ou la conformité.

**Exercice :** Rédige une charte pour réduire les retards de maintenance.

**Correction :** Périmètre, baseline vérifiée, objectif sur taux de retard, sponsor et owner, exclusions, conformité comme garde-fou, calendrier DMAIC.

## D07 — Rôles, équipe, RACI et planification (Tronc commun)

Le sponsor fournit autorité et ressources. Le process owner assure le fonctionnement durable après le projet. Le champion soutient la démarche. Le Green Belt anime les projets à son niveau ; le Yellow Belt contribue et collecte des données ; les experts métier et fonctions de contrôle éclairent les décisions. RACI distingue Responsible (exécute), Accountable (rend compte et décide), Consulted et Informed. Évite les responsabilités finales ambiguës.

Cartographie les parties prenantes selon impact et influence. Utilise réunions structurées, registre d'actions, décisions documentées, communication et feedback. Les phases de Tuckman (forming, storming, norming, performing, adjourning) décrivent des évolutions possibles d'équipe.

Gantt, WBS et dépendances aident à planifier ; le chemin critique détermine la durée minimale d'un réseau de tâches sous hypothèses données. Une démarche agile utilise des incréments et du feedback mais ne supprime pas les contrôles. Le sponsor valide les tollgates et les changements de portée.

**Exemple :** Pour modifier un workflow EAM : owner approuve, administrateur autorisé configure, utilisateurs testent, sponsor arbitre, sécurité valide les exigences concernées.

**Exercice :** A=3 jours, B=5 jours démarrent ensemble ; C=2 jours attend A et B. Durée minimale ?

**Correction :** max(3,5)+2=7 jours. B-C est critique.

## D08 — DPU, DPO, DPMO, FTY et RTY (Tronc commun)

Un défaut est une non-conformité ; une unité défectueuse possède au moins un défaut et peut en avoir plusieurs. Définis les opportunités réellement pertinentes et comparables. DPU = défauts/unités ; DPO = défauts/opportunités totales ; DPMO = DPO × 1 000 000. Le taux d'unités défectueuses utilise les unités non conformes. FTY (first time yield) mesure le passage correct du premier coup, sans retouche. RTY (rolled throughput yield) est le produit des rendements conditionnels de chaque étape d'un parcours cohérent. Un rendement final élevé peut masquer des reprises.

Le niveau sigma standardise la performance. La convention Six Sigma de long terme avec décalage 1,5 sigma associe environ 3,4 DPMO à six sigma ; sans ce décalage, le résultat théorique d'une normale centrée à ±6 sigma diffère. Ne confonds pas convention et risque réel.

Compare des périodes de même périmètre, documente les changements de mix et protège les indicateurs d'équilibre.

**Exemple :** 200 dossiers, 4 opportunités chacun, 24 défauts sur 18 dossiers : DPU=0,12 ; DPMO=30 000 ; unités défectueuses=9%. Trois étapes à 95%,90%,98% donnent RTY≈83,79%.

**Exercice :** 500 unités, 3 opportunités chacune, 30 défauts sur 25 unités : calcule DPU, DPMO et taux défectueux.

**Correction :** 0,06 ; 20 000 ; 5%.

## D09 — COPQ, Pareto et bénéfices financiers (Tronc commun)

Le coût de la qualité comprend prévention, évaluation (appraisal), défaillances internes et externes. Le COPQ se limite souvent aux défaillances, selon la convention : reprises, rebuts, garanties, retours, service perdu. Quantifie le temps et la capacité sans double comptage.

Un Pareto classe les catégories par importance décroissante et présente le cumul. 80/20 est une heuristique, pas une loi. Choisis la métrique selon l'objectif : fréquence, coût, délai ou risque. Un défaut rare mais critique doit être maîtrisé même s'il est peu visible dans un Pareto des fréquences. Stratifie par site, famille, période et mix.

Les bénéfices comparent le scénario amélioré à la baseline ajustée au volume, incluent mise en œuvre et coûts récurrents, et distinguent économies de trésorerie et capacité libérée. Payback = investissement / économies annuelles nettes constantes ; NPV actualise les flux. La finance valide les hypothèses et résultats.

**Exemple :** 1 200 reprises/an × 15 min × 50 CHF/h = 15 000 CHF de capacité mobilisée, pas nécessairement d'économies cash.

**Exercice :** Défauts 40,30,20,10 ; coûts unitaires 1,2,20,5. Quel Pareto de coût ?

**Correction :** Coûts 40,60,400,50 : troisième catégorie domine. Les deux premières représentent 70% des fréquences.

## D10 — Takt, débit, capacité et contraintes (Tronc commun)

Takt time = temps net disponible / demande sur la même période. Il indique le rythme nécessaire, pas le temps réel d'une opération. Le débit mesure les unités conformes par période. La capacité effective tient compte de disponibilité, mix, interruptions et compétences. Compare les ressources au takt et identifie le goulot.

Le WIP absorbe parfois la variabilité mais augmente souvent les délais. Un système proche de saturation avec des arrivées variables peut développer de longues files. Le pull, le lissage (heijunka), la réduction des lots et FIFO améliorent le flux si les contraintes sont comprises. JIT n'implique pas zéro stock de pièces critiques : le niveau de réserve dépend de la fiabilité et des conséquences.

Mesure ensemble délai de bout en bout, débit, défauts, charge et disponibilité. Préserve les ressources nécessaires aux vérifications autorisées et au service de secours. Une optimisation locale n'est utile que si elle contribue au résultat global.

**Exemple :** 420 min nettes/jour ; demande 60 dossiers : takt 7 min. Une étape dure 9 min avec une seule ressource : goulot potentiel.

**Exercice :** 360 min/jour, demande 45 unités, étape séquentielle 10 min : takt et capacité ?

**Correction :** Takt=8 min ; capacité théorique=36 unités/jour avant pertes. Écart de capacité.

## D11 — Les sept outils de management et la facilitation d'équipe (Green Belt)

Les outils de management structurent un problème complexe avant qu'il devienne quantifiable. Un diagramme d'affinités regroupe des idées par thèmes sans imposer de catégories dès le départ. Un diagramme de relations (interrelationship digraph) représente les influences supposées entre facteurs et aide à repérer ceux qui ont beaucoup de conséquences. Un arbre décompose un objectif en moyens et actions. Une matrice représente les liens entre deux ensembles (besoins et caractéristiques, causes et CTQ) ; une matrice de priorisation compare des alternatives selon critères. Un PDPC (process decision program chart) explore ce qui pourrait échouer dans un plan et prévoit des contre-mesures. Un réseau d'activités représente dépendances et délais ; un SWOT distingue forces/faiblesses internes et opportunités/menaces externes.

En réunion, le brainstorming génère des idées sans jugement immédiat. La nominal group technique fait réfléchir individuellement, partager à tour de rôle, clarifier puis classer ; le multivoting réduit une longue liste à quelques priorités. Un vote sélectionne des pistes, ne démontre pas une cause. Le facilitateur veille aux voix moins représentées, demande des preuves, limite domination, groupthink et digressions. Les communications descendantes transmettent décisions ; ascendantes remontent alertes et feedback ; horizontales coordonnent interfaces.

**Exemple :** Une équipe veut digitaliser une procédure. Affinités pour regrouper besoins ; arbre pour décomposer objectifs ; PDPC pour anticiper panne réseau et erreurs ; matrice pour comparer options ; réseau pour planifier tests et formation.

**Exercice :** Quel outil utiliser pour anticiper les défaillances d'un plan de migration et préparer les réponses ?

**Correction :** PDPC, complété par un registre de risques et des tests selon criticité.

## D12 — PERT, chemin critique, risques et dossier de projet (Green Belt)

Un WBS décompose le travail en livrables et lots gérables. Le Gantt représente durée et calendrier ; le réseau d'activités représente dépendances. Pour le CPM, calcule dates au plus tôt par parcours avant, au plus tard par parcours arrière, puis marge totale (date tardive−date précoce). Le chemin critique a une marge nulle selon le réseau et fixe la durée minimale sous hypothèses ; les contraintes de ressources peuvent changer le calendrier réel. PERT utilise trois estimations : optimiste a, la plus probable m, pessimiste b. Durée attendue ≈(a+4m+b)/6 et variance ≈[(b−a)/6]², dans la convention classique. Ces estimations ne sont pas des garanties.

Un registre de risques de projet identifie événement, cause, conséquence sur objectif, échéance, coût, personnes ou continuité, probabilité, gravité, réponse et propriétaire. Sépare les risques du projet des risques du processus amélioré. Une revue de phase examine critères, résultats, ressources, obstacles, décisions et actions. Utilise un storyboard avec charte, données, analyses, décisions et preuves ; conserve la traçabilité des versions et accords. La clôture compare les résultats à la charte, transfère les contrôles, documente les leçons et partage les améliorations pertinentes.

**Exemple :** Un pilote de deux semaines dépend de la validation des exigences et d'un environnement de test. L'absence de disponibilité d'un spécialiste est un risque de calendrier et de qualité. Prévois une réponse et une date d'escalade.

**Exercice :** PERT : a=2 jours, m=5, b=14. Durée attendue et variance ?

**Correction :** (2+20+14)/6=6 jours ; variance=(12/6)²=4 jours².

## M01 — Plan de collecte et définition opérationnelle (Tronc commun)

Une mesure est exploitable si deux personnes appliquant la même règle obtiennent un résultat comparable. Définis la population, l'unité d'observation, le début et la fin, les exclusions, la période, la source, le responsable, la fréquence et le traitement des valeurs manquantes. Pour une donnée continue, précise unité, résolution et arrondi ; pour un attribut, donne la règle de classement et des exemples limites.

Un export EAM peut contenir des changements de statut tardifs, des dates manuelles, des annulations et des doublons. Vérifie la signification métier avant le calcul. Ne supprime pas les valeurs extrêmes sans justification : elles peuvent révéler une cause spéciale. Trace les corrections. Stratifie par classe d'actif, équipe, type d'intervention, urgence ou période. Ne mélange pas des processus différents sans examiner le mix. Collecte le minimum nécessaire avec les autorisations appropriées.

**Exemple :** Pour le délai d'un ordre, début = réception de la demande validée ; fin = acceptation technique documentée. Analyse les ordres ouverts séparément pour éviter le biais des seuls clôturés.

**Exercice :** Définis le taux de PM dans les délais.

**Correction :** PM exigibles pendant la période et techniquement terminées avant ou à l'échéance / toutes les PM exigibles selon les règles de périmètre ; source et contrôles de dates documentés.

## M02 — Types de données, échelles et graphiques (Tronc commun)

Une variable nominale décrit des catégories sans ordre (type de panne) ; ordinale a un ordre sans intervalle nécessairement égal (gravité). Une quantitative discrète compte des événements, une continue mesure une grandeur. L'échelle d'intervalle a des différences interprétables sans zéro absolu (Celsius) ; celle de rapport a un zéro significatif (durée). Le type de donnée oriente graphique et test.

Histogramme : distribution quantitative par classes ; bar chart : catégories ; boxplot : médiane, quartiles et points atypiques ; run chart : évolution chronologique ; scatter plot : relation entre deux variables ; Pareto : catégories ordonnées et cumul. L'ordre temporel est perdu dans un histogramme.

Choisis axes, unités et classes explicites. Une valeur atypique peut être réelle, une erreur de mesure ou un cas hors périmètre ; investigue avant exclusion. La règle 1,5 IQR signale des points à examiner, pas des erreurs certaines.

**Exemple :** Délai continu, nombre d'erreurs discret, classe nominale, priorité ordinale. Utilise histogramme pour le délai, Pareto pour les motifs, run chart pour les dates.

**Exercice :** Compare les distributions de délai de trois ateliers.

**Correction :** Boxplots par atelier, volumes et histogrammes si nécessaire. Vérifier conditions et mix avant comparaison.

## M03 — Moyenne, médiane, variance et écart-type (Tronc commun)

La moyenne est la somme/n ; la médiane est la valeur centrale des données triées, ou la moyenne des deux centrales pour n pair. Le mode est le plus fréquent. La moyenne est sensible aux extrêmes ; la médiane décrit souvent mieux un délai asymétrique. Range=max−min ; IQR=Q3−Q1. Les conventions de quartiles varient selon le logiciel.

La variance de population est la moyenne des carrés des écarts à la moyenne ; la variance d'échantillon s²=somme des (xi−x̄)²/(n−1), estimateur de variance sous hypothèses classiques. L'écart-type s est sa racine et a l'unité d'origine. Le coefficient de variation s/x̄ est utile pour des grandeurs positives sur une échelle de rapport mais instable près de zéro.

Décris centre, dispersion, forme et taille d'échantillon ensemble. Deux ateliers avec même moyenne peuvent avoir des retards extrêmes très différents. Une moyenne mensuelle sans volume peut être trompeuse : pondère par nombre d'unités pour combiner les groupes.

**Exemple :** Durées 2,3,3,4,8 : moyenne 4, médiane 3, range 6 ; écarts −2,−1,−1,0,4 ; somme carrés 22 ; variance échantillon 5,5 et s≈2,35.

**Exercice :** Calcule moyenne, médiane et s pour 4,6,8.

**Correction :** Moyenne=6 ; médiane=6 ; s²=(4+0+4)/2=4 ; s=2.

## M04 — Probabilités, distributions et normalité (Tronc commun)

Une probabilité est comprise entre 0 et 1. Pour événements indépendants, P(A et B)=P(A)P(B) ; pour événements quelconques P(A ou B)=P(A)+P(B)−P(A et B). Indépendance n'est pas exclusion mutuelle. La probabilité conditionnelle exprime A sachant B.

Normale : distribution continue symétrique définie par μ et σ, environ 68%,95%,99,7% à ±1,2,3σ ; z=(x−μ)/σ. Binomiale : nombre de succès parmi n essais indépendants avec p constant ; moyenne np, variance np(1−p). Poisson : nombre d'événements dans une exposition sous hypothèses de taux constant et indépendance ; moyenne et variance λ. Exponentielle : temps entre événements d'un processus de Poisson homogène ; Weibull utile pour certaines durées de vie. Lognormale ou gamma peuvent modéliser des délais asymétriques.

Inspecte histogramme et Q-Q plot et interprète Shapiro-Wilk ou Anderson-Darling avec prudence : petit n peu puissant, grand n détecte écarts minimes. Le choix du modèle dépend du mécanisme, de l'usage et des résidus. Ne suppose pas une normale sur des comptes rares.

**Exemple :** Délai normal μ=10 h, σ=2 h ; 14 h a z=2. Deux événements indépendants de probabilités 0,1 et 0,2 ont probabilité conjointe 0,02.

**Exercice :** Probabilité de défaut 5% sur 100 unités indépendantes : nombre attendu et variance ?

**Correction :** Binomiale : np=5, variance=4,75.

## M05 — Échantillonnage, biais et taille d'échantillon (Tronc commun)

Un échantillon doit représenter la population d'intérêt. Le tirage aléatoire simple donne à chaque unité une chance connue ; le systématique prélève chaque k-ième unité après un départ aléatoire (attention à la périodicité) ; le stratifié prélève dans des groupes ; le cluster sélectionne des groupes et crée souvent une dépendance intra-groupe. Un échantillon de convenance est rapide mais potentiellement biaisé.

Évite les pseudo-réplications : 100 mesures d'une seule machine ne représentent pas 100 machines indépendantes. La taille dépend de la précision, variabilité, alpha, puissance et effet minimal pertinent. Pour une moyenne, sous approximation normale n≈(zσ/E)² ; pour une proportion n≈z²p(1−p)/E². Arrondis vers le haut et adapte pour population finie, clustering ou non-réponse. p=0,5 maximise la variance lorsque p est inconnu.

Les historiques peuvent être biaisés si les dossiers ouverts sont exclus ou si les opérateurs sous-déclarent les défauts. Documente les limites, complète la collecte et ne prétends pas obtenir plus de précision que la qualité des données.

**Exemple :** Proportion à ±5 points, confiance 95%, p inconnu : 1,96²×0,25/0,05²=384,16, donc 385 dans le modèle indépendant de grande population.

**Exercice :** σ=6 min, précision ±2 min, z=1,96 : taille approximative ?

**Correction :** (1,96×6/2)²=34,57 ; 35.

## M06 — Fishbone, 5 Whys et matrice X-Y (Tronc commun)

Le fishbone d'Ishikawa organise les hypothèses, par exemple 6M : machine, méthode, matière, main-d'œuvre, mesure, milieu. Adapte les catégories aux services. Formule un effet précis au centre et implique des personnes connaissant le travail réel. Les 5 Whys explorent les mécanismes en demandant pourquoi, sans imposer exactement cinq niveaux ni une cause unique ; ne cherche pas un coupable.

La matrice X-Y relie entrées X et sorties Y prioritaires. Attribue poids aux CTQ et scores de relation selon règles convenues ; calcule une somme pondérée pour sélectionner des hypothèses. Ces scores sont des avis structurés, non des mesures de causalité.

Définis les données nécessaires pour vérifier chaque hypothèse : source, mesure, stratification, observations et plan de test. Un facteur plausible peut être faux ; un facteur peu visible peut être déterminant.

**Exemple :** Dossiers incomplets : hypothèses formulaire ambigu, référence inconnue, formation, connexion, validation. Une matrice priorise les facteurs selon complétude, délai et sécurité.

**Exercice :** Deux CTQ ont poids 5 et 3. X1 relation 9 et 1 ; X2 relation 3 et 9. Scores ?

**Correction :** X1=48 ; X2=42. X1 à examiner d'abord selon cette matrice, sans conclure causalité.

## M07 — FMEA : analyse des défaillances et priorités (Tronc commun)

Failure Modes and Effects Analysis étudie les façons dont un produit ou processus peut échouer, effets, causes et contrôles. Design FMEA étudie la conception ; Process FMEA l'exécution. Commence par fonctions et exigences, identifie modes, effets locaux et finaux, causes, contrôles de prévention et détection. Évalue gravité S, occurrence O et détectabilité D avec des critères convenus. RPN classique=S×O×D ; une détectabilité élevée sur certaines échelles signifie détection difficile.

RPN n'est ni probabilité ni coût. Deux combinaisons peuvent produire même score mais conséquences différentes. Traite gravités critiques et exigences obligatoires indépendamment du classement. Certaines méthodes modernes utilisent des priorités d'action plutôt que le seul RPN.

Attribue actions, responsables, échéances et vérification. Réévalue après mise en œuvre, distingue estimation et preuves. Revois après changements ou incidents.

**Exemple :** Un formulaire associe un mauvais identifiant à un test. Effet : historique incorrect. Causes : saisie libre, confusion, absence de validation. Contrôles possibles : lecture d'identifiant vérifié, validation de correspondance et exception gérée.

**Exercice :** S=9, O=3, D=4 ; après contrôle O=2,D=2. RPN avant/après ?

**Correction :** 108 puis 36. Gravité 9 demeure ; vérifier efficacité et critères de risque.

## M08 — MSA : biais, précision, linéarité et stabilité (Tronc commun)

Le système de mesure comprend appareil, méthode, opérateur, environnement, logiciel et définition. Accuracy (justesse au sens usuel) décrit proximité avec une référence ; bias est la différence moyenne entre mesure et référence. Precision décrit la dispersion. Repeatability : variation sous mêmes conditions ; reproducibility : variation entre opérateurs ou conditions définies. Linearity examine l'évolution du biais sur la plage ; stability la dérive dans le temps. La résolution doit convenir à la variation ou tolérance étudiée.

Une calibration compare à une référence traçable, mais ne démontre pas à elle seule l'aptitude en utilisation réelle. Mesure des références à différents niveaux et dates, inspecte biais et dispersion. Définis incertitude et conditions pertinentes. Si l'instrument arrondit trop, la dispersion observée peut être artificiellement faible.

En service, la mesure peut être une règle de classification ou un horodatage EAM. Vérifie concordance avec preuves et reproductibilité des décisions.

**Exemple :** Référence 10,00, moyenne 10,30, s=0,02 : biais +0,30 ; mesure précise mais décalée.

**Exercice :** Deux instruments : moyenne 100,0 et 100,8 pour référence 100 ; s=0,5 et 0,1. Compare.

**Correction :** Premier peu biaisé mais moins précis ; second plus précis et biaisé +0,8. Aptitude dépend des tolérances, incertitudes et corrections autorisées.

## M09 — Gage R&R variable et accord attribut (Tronc commun)

Un Gage R&R sépare répétabilité et reproductibilité. Un plan croisé typique utilise plusieurs pièces couvrant la variation réelle, plusieurs opérateurs et répétitions, en ordre aléatoire et si possible aveugle. Plan imbriqué possible si mesure destructive. L'ANOVA estime les composantes de variance et interaction opérateur×pièce. σGRR = racine de la somme des composantes pertinentes. La variation totale inclut variation entre pièces. %study variation=100×σGRR/σtotal ; %contribution=100×σGRR²/σtotal² ; %tolerance=100×6σGRR/(USL−LSL), sous convention 6σ. Ce sont des mesures différentes. Les seuils courants <10%, 10–30%, >30% sont des guides contextuels, pas des règles universelles. ndc≈1,41×σpièce/σGRR, tronqué selon méthode, exprime la capacité de discrimination.

Pour un classement attribut, fais évaluer des cas représentatifs plusieurs fois ; compare accord intra, inter-évaluateurs et avec un standard. Le kappa corrige l'accord attendu par hasard mais dépend notamment de la prévalence. Examine faux positifs et faux négatifs, surtout les cas critiques.

**Exemple :** σrepeat=0,20 ; σreprod=0,15 indépendantes : σGRR=0,25. Avec σpièces=1, σtotal≈1,031 et %study variation≈24,3%, %contribution≈5,88%.

**Exercice :** σGRR=0,1, tolérance totale 4. %tolerance avec 6σ ?

**Correction :** 6×0,1/4×100=15%. Évaluer selon usage et risque.

## M10 — Stabilité, capabilité : Cp, Cpk, Pp, Ppk (Tronc commun)

La stabilité concerne le comportement temporel ; la capabilité compare la distribution aux spécifications. Les limites de contrôle viennent des données, les spécifications du besoin ou de la conception. Vérifie système de mesure et stabilité avant une interprétation prédictive.

Cp=(USL−LSL)/(6σwithin) mesure largeur relative sans centrage. Cpk=min[(USL−μ)/(3σwithin),(μ−LSL)/(3σwithin)] intègre décentrage. Pp et Ppk utilisent l'écart-type global (overall). Conventions d'estimation et hypothèses doivent être explicites. Pour une limite unique, utilise Cpu ou Cpl. Cpk=1,33 est un objectif courant dans certains secteurs mais ne garantit ni conformité ni acceptation partout.

Un modèle non normal peut nécessiter transformation justifiée, distribution adaptée ou quantiles/performances empiriques. Ne force pas Cp/Cpk sur des comptes ou un processus instable. Pour attribut, calcule proportion non conforme et intervalles ; absence de défaut dans un petit échantillon n'établit pas risque nul.

**Exemple :** LSL=8,USL=12,μ=10,5,σwithin=0,5 : Cp=1,33 ; Cpk=min(1,5/1,5,2,5/1,5)=1.

**Exercice :** LSL=90,USL=110, moyenne 102, σwithin=2. Cp/Cpk ?

**Correction :** Cp=1,67 ; Cpk=1,33.

## M11 — Baseline, capabilité attribut et incertitude (Tronc commun)

Une baseline décrit avant intervention avec période, population, règles et sources explicites. Trace la série temporelle et stratifie : un indicateur unique peut cacher changements de volume, de mix ou de définition. Les données attribut se prêtent aux taux d'unités non conformes (binomial) et aux défauts par unité/exposition (Poisson si hypothèses). Pour p̂=x/n, une approximation simple de l'erreur standard est racine[p̂(1−p̂)/n] ; près de 0 ou 1 ou pour petit n, privilégie un intervalle Wilson ou exact. Après zéro événement sur n essais indépendants, borne supérieure unilatérale 95% ≈3/n, ordre de grandeur.

Le niveau sigma conventionnel peut être dérivé d'un rendement à une queue avec quantile normal et éventuel +1,5 selon convention ; explicite la méthode. SPC distingue stabilité et performance. Compare le rendement par produit, atelier ou classe ; évite la sélection des seuls dossiers terminés lorsque ceux ouverts sont en retard. Le livrable Measure est une baseline crédible et un plan de collecte validé, pas simplement un graphique.

**Exemple :** 0 défaut sur 100 observations ne signifie pas zéro risque : borne approximative 95% de 3%. 12 dossiers non conformes sur 200 donnent 6%, avec incertitude.

**Exercice :** 48 unités non conformes sur 600 et 65 défauts en tout. Taux défectueux et DPU ?

**Correction :** 8% ; 65/600≈0,1083.

## M12 — Combinatoire et distributions d'inférence (Green Belt)

Pour compter les choix, demande si l'ordre compte et si les répétitions sont autorisées. Factorielle n! = n×(n−1)×…×1 ; 0!=1. Permutations de k éléments parmi n sans répétition : n!/(n−k)! ; combinaisons sans ordre : n!/[k!(n−k)!]. Les probabilités de situations équiprobables peuvent s'obtenir en divisant cas favorables par cas possibles ; ne suppose pas l'équiprobabilité sans justification.

Student t est une distribution symétrique aux queues plus lourdes que la normale pour petits degrés de liberté ; elle intervient dans l'inférence sur une moyenne lorsque la variance est inconnue. Khi-deux est positive et asymétrique, somme de carrés de normales standard indépendantes ; utilisée notamment pour variance normale et contingence. F est un rapport de variances normalisées sous hypothèses, avec deux degrés de liberté ; intervient dans ANOVA et tests de variance. Les degrés de liberté influencent quantiles et p-values.

Pour un graphique de fréquence, classe les observations, calcule fréquence et fréquence cumulée ; un stem-and-leaf plot préserve la granularité des données (par exemple 12,13,16 → tige 1 et feuilles 2,3,6 si unité=1). Un check sheet est une fiche de collecte standardisée, pas une analyse de causalité.

**Exemple :** Choisir 3 dossiers parmi 8 donne C(8,3)=56 ; les ordonner donne 8×7×6=336.

**Exercice :** Combien de paires différentes parmi 10 techniciens sans ordre ?

**Correction :** C(10,2)=45.

## M13 — Cpm, court terme, long terme et conversion sigma (Green Belt)

Cp mesure le potentiel lié à la dispersion ; Cpk combine dispersion et distance à la spécification la plus proche ; Pp/Ppk utilisent la dispersion globale. Cpm pénalise également l'écart à la cible T : Cpm=(USL−LSL)/[6√(σ²+(μ−T)²)], avec conventions d'estimation explicites. Le centrage à la cible peut être important même lorsque les unités sont dans les spécifications. Un indice ne remplace ni analyse de stabilité, ni validation des mesures, ni étude des queues de distribution.

Le court terme cherche à estimer la variation interne dans des conditions homogènes ; le long terme inclut d'autres sources de variation (lots, dérives, changements de conditions). Le sigma shift peut être estimé comme la différence entre mesures standardisées short-term et long-term définies de façon cohérente ; le décalage 1,5 sigma est une convention de conversion, non une propriété universelle. Pour un DPMO exprimant une proportion d'opportunités non conformes d, une conversion conventionnelle est Z_LT=Φ⁻¹(1−d), Z_ST=Z_LT+1,5 lorsque cette convention est retenue. Ne l'applique pas sans préciser si défauts, unités ou opportunités sont mesurés.

Des valeurs Cp=1,5 et Pp=0,9 indiquent une dispersion globale supérieure à la variation interne estimée, et invitent à étudier les changements entre périodes.

**Exemple :** LSL=8, USL=12, μ=10,5, T=10, σ=0,5. Cpm=4/[6√(0,25+0,25)]≈0,943.

**Exercice :** LSL=90, USL=110, T=100, μ=100, σ=2. Cpm ?

**Correction :** 20/(6×2)=1,667 ; égale Cp dans cet exemple centré à la cible.

## A01 — Stratification, Pareto et Multi-Vari (Tronc commun)

Avant de choisir un test statistique, explore les données. Stratifie par variables pertinentes : type de matériel, équipe, heure, volume, urgence, fournisseur, méthode. Compare taux et non simples nombres lorsque les dénominateurs diffèrent. Un Pareto classe catégories, mais un effet agrégé peut disparaître ou s'inverser après stratification (paradoxe de Simpson). Un diagramme Multi-Vari distingue variation au sein d'une unité, entre unités et dans le temps ou selon un autre plan. Il aide à repérer les sources dominantes de variation sans prouver automatiquement leur causalité.

Définis la source possible, le mécanisme et la donnée nécessaire pour chaque hypothèse. Vérifie que le système de mesure est valide, que les groupes sont comparables et que les observations sont indépendantes ou que la dépendance est modélisée. Utilise des graphiques avant les tests : boxplots, scatter plots, séries temporelles et distributions. Une association observée peut refléter un facteur confondant.

**Exemple :** Équipe A a 12 défauts sur 400 dossiers ; B a 8 sur 100. Les comptes classent A en tête ; taux A=3%, B=8%. Vérifie le mix des dossiers.

**Exercice :** Deux fournisseurs livrent 20 défauts/1000 et 12/200. Compare.

**Correction :** 2% contre 6%. Examiner les conditions, type d'actif et incertitude avant d'attribuer l'écart au fournisseur.

## A02 — Inférence, distribution d'échantillonnage et théorème central limite (Green Belt)

Une statistique d'échantillon estime un paramètre de population inconnu. La distribution d'échantillonnage décrit les valeurs qu'elle prendrait sur des échantillons répétés. Le standard error de la moyenne vaut σ/√n (estimé par s/√n) sous indépendance. Le théorème central limite explique que, pour de nombreuses distributions à variance finie, la moyenne standardisée devient approximativement normale lorsque n augmente. Il ne rend pas les observations originales normales et ne corrige pas un échantillonnage biaisé ou une dépendance forte.

Un intervalle de confiance à 95% signifie que la méthode, répétée dans les mêmes conditions, couvre le vrai paramètre dans 95% des intervalles construits. Pour une moyenne avec σ inconnue, x̄ ± t critique × s/√n sous hypothèses usuelles. La largeur diminue avec n, mais la qualité et indépendance des données restent nécessaires.

Une différence statistiquement détectable n'est pas forcément utile. Définis l'écart minimal pertinent et présente estimation, intervalle et contexte plutôt qu'un verdict basé sur un seul p.

**Exemple :** n=25, x̄=12, s=5 : SE=1. Avec t critique 2,064 (24 ddl), IC95%≈[9,936;14,064].

**Exercice :** n=100, s=20, x̄=80 ; z≈1,96 pour approximation. Calcule IC95%.

**Correction :** SE=2 ; 80±3,92 = [76,08;83,92]. Utiliser t exact si approprié.

## A03 — Tests d'hypothèses, alpha, beta, puissance (Green Belt)

Un test compare des données à une hypothèse nulle H0 (par exemple différence moyenne=0) et une alternative H1. Définis avant la collecte si le test est bilatéral ou unilatéral selon la question ; ne choisis pas le sens après avoir vu les données. Alpha est la probabilité de rejeter H0 lorsqu'elle est vraie (type I) sous les conditions du test. Beta est le risque de ne pas rejeter H0 pour un effet alternatif spécifié (type II), puissance=1−beta. Augmenter n tend à augmenter puissance pour un effet donné.

La p-value est la probabilité, sous H0 et le modèle, d'obtenir une statistique au moins aussi extrême que celle observée ; ce n'est pas la probabilité que H0 soit vraie. Si p≤alpha, rejeter H0 ; sinon ne pas rejeter. Ne pas rejeter ne prouve pas l'égalité ; pour établir équivalence, il faut une méthode dédiée et une marge pertinente. Vérifie hypothèses, taille d'effet et intervalle de confiance.

Les comparaisons multiples augmentent le risque de faux positifs ; planifie analyses et corrections appropriées. La signification opérationnelle doit être évaluée séparément de la signification statistique.

**Exemple :** p=0,03, alpha=0,05, différence moyenne 0,1 min alors que le projet exige 5 min : résultat statistiquement significatif mais peu pertinent.

**Exercice :** p=0,08, alpha=0,05. Quelle conclusion et limite ?

**Correction :** Ne pas rejeter H0 ; données insuffisantes pour conclure à une différence au seuil choisi, mais pas preuve d'égalité.

## A04 — Choisir le test statistique : arbre de décision (Green Belt)

Commence par le type de réponse (continue, rang, proportion, comptage), le nombre de groupes, la question (centre, dispersion, association) et le plan (indépendant, apparié, blocs). Pour une moyenne continue : t à un échantillon versus référence, t apparié sur différences pour avant/après des mêmes unités, t de Welch pour deux groupes indépendants si variances possiblement différentes, ANOVA à un facteur pour plusieurs groupes. Pour des données non normales ou ordinales, évalue méthodes à rangs, transformation ou modèle adapté. Pour proportions : tests à une ou deux proportions ou exacts lorsque effectifs faibles ; khi-deux pour association entre catégories.

Vérifie indépendance, distribution pertinente (différences pour le t apparié, résidus pour ANOVA), outliers, taille d'échantillon, variance et conditions d'approximation. Choisis l'hypothèse en fonction du paramètre réellement testé : un test de rang ne teste pas toujours strictement l'égalité des médianes.

Les observations avant/après non appariées ne deviennent pas appariées parce que les périodes sont proches. Si les mêmes actifs sont mesurés deux fois, exploite le lien. Documente sélection, assumptions, estimation, IC et conclusion métier.

**Exemple :** Même 25 appareils mesurés avant/après une modification approuvée : t apparié sur différences si approprié ; deux groupes d'appareils indépendants : Welch.

**Exercice :** Choisis un test pour la proportion de dossiers rejetés dans deux groupes indépendants et pour trois moyennes d'ateliers.

**Correction :** Test de deux proportions (ou exact selon effectifs) ; ANOVA ou Welch ANOVA selon hypothèses.

## A05 — Tests t et variance : calcul et interprétation (Green Belt)

Pour un échantillon, t=(x̄−μ0)/(s/√n), ddl=n−1. Pour un t apparié, calcule di=après−avant puis t=(d̄−0)/(sd/√n). Pour deux échantillons indépendants, Welch utilise t=(x̄1−x̄2)/√(s1²/n1+s2²/n2) et ddl approchés ; le t pooled suppose variances égales et utilise une variance combinée. Les tests supposent indépendance et distribution appropriée des données/différences ; robustesse dépend de taille et forme.

Pour tester une variance de population normale, χ²=(n−1)s²/σ0² avec ddl=n−1. Les tests F de deux variances sont sensibles à non-normalité ; Levene ou Brown-Forsythe sont souvent plus robustes. L'égalité des variances ne doit pas être déduite automatiquement d'un p>0,05.

Calcule statistique, ddl, p ou compare au seuil critique ; donne la différence estimée et son intervalle. Si une procédure teste de nombreuses variables, anticipe multiplicité et évite sélection a posteriori des résultats.

**Exemple :** n=25, moyenne=12, s=5, H0 μ=10 : t=(12−10)/(5/5)=2, ddl24. Bilatéral à 5%, critique≈2,064 : ne pas rejeter ; ne prouve pas égalité.

**Exercice :** n=16, différence moyenne appariée −3, sd=4. t et ddl ?

**Correction :** SE=1 ; t=−3 ; ddl=15. Comparer à t critique selon alpha ; interpréter le signe.

## A06 — ANOVA, égalité des variances et post-hoc (Green Belt)

Une ANOVA à un facteur compare les moyennes de k groupes indépendants. H0 : toutes les moyennes égales ; H1 : au moins une diffère. Décompose somme des carrés totale en variation entre groupes (SSB) et dans groupes (SSW). ddl entre=k−1, ddl dans=N−k ; MS=SS/ddl ; F=MSB/MSW. Une grande statistique F indique que variation entre groupes domine la variation interne.

Hypothèses classiques : indépendance, résidus approximativement normaux et variances homogènes. Inspecte graphiques de résidus, Q-Q plots et tests de variance ; Welch ANOVA est une alternative pour variances différentes. Si F significatif, le test global ne dit pas quels groupes diffèrent : utilise comparaisons post-hoc adaptées (Tukey sous hypothèses usuelles, Games-Howell pour variances inégales), correction de multiplicité et taille d'effet.

Dimensionne l'expérience selon effet minimal et dispersion, avec répartition représentative et mesures indépendantes. Ne traite pas des répétitions du même actif comme groupes indépendants. Les blocs ou mesures répétées demandent un modèle adapté.

**Exemple :** 3 groupes, N=30, SSB=80, SSW=135 : MSB=80/2=40 ; MSW=135/27=5 ; F=8, ddl(2,27). Comparer au seuil ou p du logiciel.

**Exercice :** 4 groupes, N=40, SSB=90, SSW=180 : F ?

**Correction :** MSB=30 ; MSW=5 ; F=6, ddl(3,36).

## A07 — Tests non paramétriques et données ordinales (Green Belt)

Les tests non paramétriques ne sont pas exempts d'hypothèses. Mann-Whitney compare deux groupes indépendants sur les rangs (interprétation de décalage de médiane seulement si formes compatibles). Kruskal-Wallis étend aux groupes indépendants multiples ; Mood's median test compare des proportions de valeurs de part et d'autre d'une médiane commune, sous conditions. Friedman compare plusieurs traitements appariés/blocs via rangs. Le test du signe analyse le sens des différences autour d'une médiane ; Wilcoxon signed-rank utilise rangs des différences appariées et suppose notamment une symétrie appropriée pour l'interprétation de décalage.

Choisis selon indépendance, appariement, échelle et paramètre d'intérêt. Les valeurs égales et petits effectifs affectent le calcul exact ; utilise logiciel/table adaptés. Les méthodes de rang peuvent détecter une différence de distribution qui n'est pas seulement une différence de médiane. Présente médianes, quantiles et effets pratiques.

Un délai très asymétrique peut justifier une transformation, un modèle adapté ou un test de rang selon la question. Ne choisis pas le test qui donne le plus petit p après essais multiples.

**Exemple :** Trois fournisseurs indépendants avec délais très asymétriques : Kruskal-Wallis si la question porte sur distributions/rangs ; pour mêmes actifs soumis à trois méthodes, Friedman.

**Exercice :** Même 20 techniciens notent deux interfaces sur échelle ordinale ; quelles options ?

**Correction :** Test du signe pour direction des différences, ou Wilcoxon signed-rank si les différences/rangs et hypothèses conviennent.

## A08 — Proportions, tableaux de contingence et khi-deux (Green Belt)

Une proportion p̂=x/n mesure un nombre d'unités avec un attribut parmi les unités observées. Pour tester une proportion contre p0 avec approximation normale, z=(p̂−p0)/√[p0(1−p0)/n]. Pour deux proportions indépendantes sous H0 d'égalité, ppool=(x1+x2)/(n1+n2), SE=√[ppool(1−ppool)(1/n1+1/n2)], z=(p1−p2)/SE. Vérifie effectifs attendus et indépendance ; pour petits comptes, méthodes exactes (binomiale, Fisher) peuvent être préférables. Pour appariement binaire, McNemar considère paires discordantes.

Un tableau de contingence croise catégories. Sous indépendance, Eij=total ligne×total colonne/total général. χ²=Σ(O−E)²/E, ddl=(r−1)(c−1). Le test signale association globale, pas causalité ni direction ; inspecte résidus et taille d'effet. Ne mélange pas taux et comptes lorsque l'exposition varie.

Les tests et IC de proportions doivent être choisis selon le plan, par exemple Wilson pour une proportion avec faible effectif ou extrêmes.

**Exemple :** Avant : 30/200=15%, après : 10/200=5%, groupes indépendants. ppool=0,10, SE≈0,03, z≈3,33 : différence détectable sous hypothèses. Examiner mix et mécanisme avant attribution.

**Exercice :** Tableau 2×2 : lignes 40 et 60, colonnes 30 et 70, N=100. Attendu première cellule ?

**Correction :** 40×30/100=12.

## A09 — Corrélation, causalité et validation des causes (Green Belt)

Le coefficient de Pearson r mesure la relation linéaire entre deux variables quantitatives, entre −1 et +1 ; r≈0 n'exclut pas une relation non linéaire. Spearman utilise rangs et mesure association monotone. Les points influents et plages restreintes peuvent modifier r. Une relation peut être due à une troisième variable, une causalité inverse, une tendance temporelle commune ou un biais de sélection.

La validation d'une cause combine mécanisme plausible, observation au Gemba, données stratifiées, temporalité et, quand autorisé, expérimentation contrôlée. Un diagramme de dispersion et des résidus révèlent structure, non-linéarité et hétérogénéité. Utilise des tests avec hypothèses explicites ; ne présente pas une p-value comme preuve de cause.

Crée un registre des causes potentielles : mécanisme, données à vérifier, méthode, résultat, incertitude, décision. Priorise les facteurs influençables dont la preuve et l'impact sont suffisants. Pour facteurs non manipulables, envisage contrôles, segmentation ou conception robuste.

**Exemple :** Plus de demandes urgentes et plus de défauts sur les mêmes jours. Le volume et le mix peuvent expliquer les deux. Analyse par classe et charge, puis teste une intervention autorisée.

**Exercice :** r=0,85 entre nombre de dossiers et erreurs totales. Comment vérifier si la qualité se dégrade ?

**Correction :** Utiliser taux par opportunité/unité, analyser le mix et la charge, contrôler facteurs confondants ; comptes seuls augmentent mécaniquement avec volume.

## A10 — Synthèse Analyze : preuves, décision et jalon (Green Belt)

À la fin d'Analyze, l'équipe ne doit pas simplement avoir une liste de causes possibles. Elle doit montrer quelles causes sont soutenues par les observations et analyses, quelle part du problème elles expliquent ou quelle incertitude subsiste. Compare effets avec la cible du projet et le risque ; évite d'améliorer des facteurs peu influents.

Un dossier de revue contient baseline validée, cartes et stratifications, hypothèses initiales, tests et résultats, estimation de taille d'effet, causes rejetées ou non résolues, contraintes de sécurité, et plan pour confirmer les causes avant déploiement. Documente les limites de données, les changements de périmètre et les décisions. Si la cause reste incertaine, le jalon peut demander une collecte supplémentaire ou une expérimentation plutôt que forcer une solution.

Pour un processus rare ou critique, les événements observés sont peu nombreux. Combine preuves techniques, analyse de risque et méthodes appropriées ; ne retarde pas les mesures de maîtrise urgentes pour obtenir une significativité statistique.

**Exemple :** Sur 100 dossiers retournés, 65 concernent un identifiant manquant. Un contrôle pilote bloque l'omission, mais risque de retarder les cas exceptionnels. Valide les causes du défaut et le traitement des exceptions avant Improve.

**Exercice :** Une cause est statistiquement détectable mais ne représente que 1% du retard alors que la cible est −30%. Que faire ?

**Correction :** Évaluer importance pratique ; chercher les facteurs dominants, sans ignorer la cause si critique.

## A11 — Gap analysis et arbre de défaillances (Green Belt)

La gap analysis compare un état actuel et un état futur à l'aide de métriques prédéfinies. Quantifie le gap absolu (points de pourcentage, heures, CHF) et relatif si utile, avec baseline, objectif et horizon. Analyse le mécanisme de l'écart, le volume concerné et les contraintes. Un écart de 12% à 8% est une baisse de 4 points, soit 33,3% relative ; évite de confondre.

Le fault tree analysis commence par un événement redouté et le décompose en événements sous-jacents reliés par des portes logiques AND et OR. AND exige la conjonction des événements, OR au moins un. Pour événements indépendants A et B, P(AND)=P(A)P(B), P(OR)=P(A)+P(B)−P(A)P(B). Les dépendances et causes communes rendent ces formules naïves si indépendance non vérifiée. Le diagramme aide à trouver des combinaisons minimales, et peut être qualitatif sans probabilités fiables. FMEA part plutôt des modes de défaillance vers leurs effets.

Combine preuves de terrain, chronologie et données ; ne transforme pas un arbre logique en preuve de fréquence sans vérifier les hypothèses.

**Exemple :** Un service indisponible si les deux ressources redondantes tombent en panne : AND, mais une alimentation commune peut rendre l'indépendance fausse.

**Exercice :** Deux événements indépendants pA=0,1 et pB=0,2. P(AND), P(OR) ?

**Correction :** 0,02 et 0,28.

## I01 — Générer des solutions et choisir un futur processus (Tronc commun)

Une solution doit agir sur une cause étayée ou réduire une exposition démontrée. Commence par reformuler le mécanisme de défaillance et les CTQ. Fais participer les opérateurs, clients et experts concernés au brainstorming ; sépare génération d'idées et évaluation pour éviter le jugement prématuré. Les approches possibles incluent simplifier, éliminer un doublon, modifier un ordre de travail, rendre une erreur impossible, réduire un délai ou améliorer l'information.

Utilise une matrice de sélection avec critères définis avant notation : contribution au CTQ, sécurité, faisabilité, investissement, coûts récurrents, délai, acceptabilité, risques et dépendances. Les exigences obligatoires sont des conditions d'admissibilité, pas des points compensables. Une matrice effort-impact peut aider à distinguer actions rapides et projets complexes. Documente les hypothèses, les alternatives rejetées et les conditions du choix.

Dessine le futur état avec séquence, responsables, décisions, exceptions et contrôles. Vérifie que le changement ne transfère pas la charge ou le risque vers une autre équipe. Prépare une expérience ou un pilote avec critères de succès avant un déploiement complet.

**Exemple :** Les erreurs d'identifiant proviennent notamment de la saisie manuelle. Solutions : liste de valeurs contrôlées, lecture de code, amélioration du formulaire ou formation ciblée. Évalue les cas hors connexion et la correspondance réelle avec l'actif, pas seulement le nombre de clics.

**Exercice :** Une solution promet 40% de gain de délai mais ne permet pas de conserver une preuve obligatoire. Comment l'évaluer ?

**Correction :** La solution est non admissible dans cet état ; la modifier et vérifier la preuve avant de considérer le gain.

## I02 — Kaizen, flux tiré, Kanban et réduction du WIP (Tronc commun)

Kaizen est une démarche d'amélioration continue impliquant les équipes, souvent par petites expérimentations. Un événement Kaizen concentre l'effort sur un problème défini pendant une période courte, mais exige une préparation et un suivi. Utilise PDCA (Plan, Do, Check, Act) : planifier un changement et ses mesures, tester à petite échelle, comparer les résultats, puis standardiser ou ajuster.

Dans un système pull, un besoin réel déclenche une activité. Un Kanban rend visible la demande ou le réapprovisionnement et limite le stock en cours. Un signal ne suffit pas : définis quantité, déclencheur, délai, propriétaire et règle pour exception. Le stock de sécurité protège contre incertitude et conséquences de rupture ; il doit être adapté à la criticité. Une formule simplifiée du nombre de conteneurs est N=arrondi supérieur de D×L×(1+s)/C, avec demande par unité de temps D, délai L, facteur de sécurité s et capacité C. Elle suppose une demande et un délai de dimensionnement cohérents.

FIFO sert à gérer l'ordre d'arrivée sauf exceptions justifiées (urgence, péremption, risque). Limiter le WIP permet de rendre les files visibles et d'éviter l'accumulation. Le flux continu, les petits lots et le lissage peuvent réduire le délai, mais vérifie capacité, coûts de changements de série et disponibilité.

**Exemple :** Une zone de traitement possède cinq emplacements autorisés. Une nouvelle tâche entre quand un emplacement est libéré, avec une file d'exception pour demandes prioritaires. Le responsable mesure délai, débit et incidents de capacité.

**Exercice :** D=20 pièces/jour, L=3 jours, s=20%, C=15 pièces : combien de conteneurs Kanban ?

**Correction :** ceil(20×3×1,2/15)=ceil(4,8)=5. Valider la variabilité réelle et le risque de rupture.

## I03 — SMED, équilibrage du travail, TPM et OEE (Green Belt)

SMED (Single-Minute Exchange of Die) vise à réduire le temps d'un changement de série ou de configuration. Observe la séquence réelle et distingue opérations internes, qui exigent un arrêt, et externes, réalisables avant ou après. Convertis des tâches internes en externes lorsque c'est sûr et autorisé, prépare outils et pièces, simplifie les interfaces, standardise et vérifie. Il ne faut jamais supprimer une isolation, une vérification ou un temps technique requis.

L'équilibrage répartit les tâches en respectant séquence, compétences, ergonomie et takt ; ne déplace pas une surcharge vers une autre personne. TPM (Total Productive Maintenance) associe maintenance planifiée, participation des opérateurs dans leurs limites d'autorisation, fiabilité et amélioration des équipements.

OEE (Overall Equipment Effectiveness) = availability × performance × quality. Disponibilité = temps de marche / temps de production planifié ; performance = temps de cycle idéal × nombre total / temps de marche ; qualité = bonnes unités / nombre total. Définis la fenêtre, les exclusions et la cadence idéale ; un OEE très élevé peut refléter un périmètre artificiellement réduit. Ce n'est pas le taux de disponibilité opérationnelle d'une flotte d'urgence.

**Exemple :** Une installation a 400 min planifiées, 360 en marche, cycle idéal 1 min, 324 unités dont 315 conformes. A=0,90 ; P=0,90 ; Q=315/324≈0,9722 ; OEE=78,75%.

**Exercice :** A=90%, P=80%, Q=95%. OEE ?

**Correction :** 0,9×0,8×0,95=68,4%.

## I04 — Régression linéaire simple et interprétation (Green Belt)

La régression linéaire simple modélise Y=β0+β1X+ε. La méthode des moindres carrés estime une droite minimisant la somme des résidus au carré. La pente estime le changement moyen de Y pour une unité de X, dans la plage et sous le modèle. L'interception représente la valeur ajustée pour X=0, qui peut être hors du domaine utile. R² mesure la proportion de variation de Y expliquée dans l'échantillon par le modèle, pas la causalité ni la performance future garantie. Dans une régression simple avec constante, R²=r².

Vérifie résidus vs valeurs ajustées pour détecter courbure, variance non constante et outliers ; résidus vs ordre pour dépendance et dérive ; Q-Q plot pour l'inférence normale si nécessaire. Les résidus = observé−prédit. Un point à fort levier peut influencer la pente ; ne le retire pas sans investigation.

Une droite peut être utile pour prévoir dans la plage observée, mais extrapoler au-delà est risqué. Présente un intervalle de confiance pour la réponse moyenne et un intervalle de prédiction pour une observation nouvelle, plus large à conditions égales. La corrélation ou régression ne démontre pas à elle seule une cause.

**Exemple :** Un modèle de délai Y=4+0,5X (heures, X nombre de dossiers en file) donne à X=8 une prédiction de 8 h. Un dossier observé à 10 h a un résidu +2 h.

**Exercice :** Y=2+1,2X. À X=5, Y observé=9. Prédiction et résidu ?

**Correction :** 8 ; résidu=9−8=+1.

## I05 — Régression multiple, non-linéarité et transformations (Green Belt)

Une régression multiple Y=β0+β1X1+…+βkXk+ε estime les associations ajustées pour les autres prédicteurs du modèle. La pente représente le changement attendu de Y pour une unité de Xj, autres variables maintenues constantes, dans les conditions du modèle. Des variables catégorielles utilisent des indicateurs de référence. Une interaction indique que l'effet d'un facteur dépend du niveau d'un autre ; elle modifie l'interprétation des effets principaux.

La colinéarité entre prédicteurs rend les coefficients instables ; un VIF élevé indique un problème possible, à interpréter avec le contexte. R² augmente ou reste constant avec de nouveaux prédicteurs, même inutiles ; R² ajusté, validation hors échantillon et résidus aident à évaluer la pertinence. Un modèle trop complexe peut surajuster.

Des termes quadratiques ou transformations (log, racine, Box-Cox pour réponses positives) peuvent représenter courbure ou stabiliser variance. Pour Box-Cox, la forme usuelle est (y^λ−1)/λ pour λ≠0, ln(y) si λ=0. Ne transforme pas simplement pour obtenir un p faible ; interprète correctement l'échelle et la retransformation. Des réponses binaires nécessitent souvent une régression logistique plutôt qu'un modèle linéaire. Les intervalles de prédiction doivent tenir compte du modèle et de ses hypothèses.

**Exemple :** Délai prévu=3+0,4×file+2×urgence−0,1×file×urgence. Pour non-urgent, pente 0,4 ; pour urgent, pente 0,3. L'effet de la file dépend de la classe.

**Exercice :** Y=5+2X1−0,5X2. X1=4 et X2=6 : prédiction ? Interprète β2.

**Correction :** 10 ; à X1 fixé, une unité de X2 est associée à −0,5 unité de Y sous le modèle.

## I06 — Design of Experiments : facteurs, effets et interactions (Green Belt)

Le DOE planifie des essais pour étudier plusieurs facteurs simultanément. Définis réponse, facteurs contrôlables, niveaux, contraintes, unité expérimentale et effet minimal pertinent. Randomiser l'ordre limite les effets de dérive ; réplication estime l'erreur expérimentale ; blocs regroupent une nuisance connue. La répétition de lectures sur une même unité n'est pas une réplication indépendante. Un plan factoriel complet à deux niveaux de k facteurs comporte 2^k combinaisons par réplication ; il estime effets principaux et interactions sous hypothèses.

L'effet principal est la différence de réponse moyenne entre niveaux haut et bas ; interaction : l'effet d'un facteur change selon un autre. Un graphique d'interaction avec lignes non parallèles suggère une interaction. Un plan fractionnaire 2^(k−p) économise des essais au prix d'alias : des effets sont confondus. La résolution III peut confondre effets principaux et interactions à deux facteurs, IV sépare principaux des interactions à deux facteurs mais peut confondre celles-ci entre elles, V sépare principaux et interactions à deux facteurs entre eux (sous structure appropriée).

Les points centraux aident à détecter une courbure dans un plan à deux niveaux. Toute expérimentation sur un processus critique exige un cadre approuvé, des limites sûres, un plan de test et un retour arrière. Ne fais pas d'expérimentation sur des fonctions de sécurité en production sans autorisation.

**Exemple :** Plan 2² : niveau A−B−=20 ; A+B−=14 ; A−B+=18 ; A+B+=8. Effet A=(14+8)/2−(20+18)/2=−8 ; effet B=(18+8)/2−(20+14)/2=−4 ; effet interaction AB=(20+8−14−18)/2=−2.

**Exercice :** Plan factoriel complet à 4 facteurs, 2 niveaux et 3 répétitions indépendantes. Nombre d'essais ?

**Correction :** 2⁴×3=48.

## I07 — Pilote, validation et plan d'implémentation (Green Belt)

Définis le pilote avant de tester : hypothèse, périmètre, critères d'entrée et sortie, population, durée, taille, indicateurs, risques, responsables et conditions de retour arrière. Mesure les mêmes CTQ et garde-fous qu'à la baseline. Si possible, utilise un groupe de comparaison ou une alternance planifiée ; sinon, examine les tendances et les facteurs confondants. Un avant/après peut refléter volume, saison, mix ou apprentissage. Vérifie le système de mesure après changement.

Documente les cas limites : indisponibilité, erreur d'interface, données manquantes, reprise, changement de rôle. Réalise les essais dans un environnement autorisé, prévois revue technique, formation, communication et validation du process owner. Définis ce qui constitue un échec et comment interrompre le pilote.

Évalue l'effet pratique avec estimation et incertitude, coûts réels et réactions utilisateurs. Si succès, déploie progressivement avec une période de stabilisation, puis transfère les contrôles. Si échec, apprends, modifie et reteste plutôt que de déclarer un gain non démontré.

**Exemple :** Un formulaire pilote réduit le temps médian de 18 à 12 min mais augmente les dossiers sans preuve de 1 à 4%. Le CTQ de qualité se dégrade : le pilote doit être ajusté.

**Exercice :** Prépare les critères d'un pilote de scan RFID sur données fictives.

**Correction :** Identité correcte, doublons et exceptions, temps de traitement, concordance avec preuves, taux d'erreurs, tests hors connexion, autorisation, rollback, critères d'acceptation et owner.

## I08 — Preuve de concept, simulation et try-storming (Green Belt)

Une preuve de concept vérifie qu'une idée est techniquement possible dans un périmètre limité ; elle ne démontre pas la performance en production. Le try-storming consiste à tester rapidement des solutions simples et réversibles avec les utilisateurs, par exemple un prototype de formulaire. Une simulation représente le système et ses hypothèses, permet d'explorer volumes, files, ressources et scénarios ; sa validité dépend des données, du modèle et de la vérification des résultats. Un pilote teste une solution dans des conditions représentatives et autorisées avec critères d'entrée, de succès, de sécurité et de retour arrière.

Choisis un moyen de preuve proportionné au risque et à l'incertitude. Pour un workflow EAM, crée un jeu de données synthétiques, des parcours normaux et exceptions, des droits par rôle, des tests de doublons et de reprise. Vérifie la traçabilité, la qualité, le délai et la charge. Ne compare pas seulement l'aspect de l'interface.

Une amélioration doit être validée par les personnes habilitées, intégrée au processus et aux documents, puis observée pendant la stabilisation. La décision de généralisation doit mentionner les limites de l'essai, conditions restantes, coût, formation et propriétaire.

**Exemple :** Un prototype montre qu'une lecture RFID peut remplir un identifiant. Le pilote doit encore vérifier les correspondances, exceptions, erreurs de lecture, doublons et contrôle d'acceptation.

**Exercice :** Quelle preuve demander avant d'étendre un pilote réussi sur un seul type de matériel à dix classes ?

**Correction :** Tests représentatifs des classes et exceptions, validation des règles métier, mesure des CTQ, risques et plan de retour arrière.

## C01 — Standardiser, Poka-Yoke et plan de réaction (Tronc commun)

Le contrôle vise à maintenir le résultat sans dépendre de la présence du Green Belt. Le standard work fixe la méthode validée, les conditions, les étapes de vérification, les exceptions et le propriétaire. Forme les personnes, vérifie leur compétence réelle, mets à jour les documents et retire les versions obsolètes selon les procédures. La formation n'est pas à elle seule une preuve d'adoption.

Un poka-yoke est un dispositif de prévention ou de détection d'erreur. Il peut empêcher physiquement ou logiquement une action incorrecte, ou signaler une anomalie avant que le résultat soit accepté. Une alerte que les utilisateurs contournent fréquemment n'est pas un contrôle robuste. Analyse les effets des exceptions, notamment les risques de faux positifs, faux négatifs et contournements.

Le plan de contrôle associe chaque caractéristique critique à une définition, méthode, fréquence, taille d'échantillon, limite ou règle, responsable, preuve et action de réaction. Le plan de réaction décrit qui contient le problème, vérifie, informe, corrige et autorise la reprise. Distingue spécification client, seuil d'action métier et limite statistique.

**Exemple :** Un formulaire EAM interdit la clôture si l'identifiant et la preuve requise sont absents, avec voie d'exception autorisée et journalisée. Le propriétaire vérifie les cas bloqués et les erreurs résiduelles.

**Exercice :** Propose un contrôle pour éviter de confondre deux références de pièces.

**Correction :** Identification distincte, validation de référence selon besoin, confirmation contrôlée avant utilisation, test de cas limites, responsable et réaction aux anomalies.

## C02 — Variation commune, spéciale et règles SPC (Tronc commun)

Statistical Process Control (SPC) surveille le comportement d'un processus dans le temps. Les causes communes sont la variation inhérente au système actuel ; les causes spéciales sont des changements ou événements atypiques. Une carte de contrôle comporte des données dans l'ordre, une ligne centrale et des limites calculées selon le modèle. Les limites de contrôle décrivent la variation attendue d'un processus stable, pas les exigences du client. Une valeur conforme peut être un signal statistique, et un processus stable peut être incapable.

Des règles de détection typiques incluent un point au-delà de 3σ et certaines séquences ou tendances. Les ensembles de règles diffèrent (Western Electric, Nelson), augmentent la sensibilité mais aussi les fausses alertes ; choisis et documente les règles avant surveillance. Ne recalculer les limites que sur une base justifiée, après changement stable ou correction documentée de causes spéciales.

Une réaction à chaque variation ordinaire (tampering) peut augmenter la dispersion. Pour une cause spéciale, investigue contexte et données, contiens le risque selon exigences, corrige la cause et vérifie. Pour les causes communes, améliore le système plutôt que de blâmer un individu.

**Exemple :** Un délai est inférieur à l'exigence 24 h mais dépasse la limite supérieure de contrôle de 18 h. Il est conforme à cette exigence, mais un signal mérite investigation.

**Exercice :** Un processus stable produit 8% de défauts au lieu des 2% attendus. Quelle action ?

**Correction :** Améliorer les causes communes du système et vérifier sa capabilité ; ne pas déplacer les spécifications ni ajuster chaque observation.

## C03 — Carte I-MR : observations individuelles (Green Belt)

Utilise Individuals–Moving Range lorsque les données continues sont recueillies une par une, dans un ordre pertinent, sans sous-groupe rationnel. Calcule moyenne x̄, puis MRi=|xi−xi−1| pour paires successives et moyenne MR̄. Pour étendue mobile de deux, estimation σwithin=MR̄/1,128 ; limites I=x̄±3×MR̄/1,128, soit environ x̄±2,66MR̄. Carte MR : CL=MR̄, LCL=0, UCL=3,267MR̄ (constantes pour n=2). Vérifie les deux cartes, stabilité et contexte.

Les observations autocorrélées ou les intervalles irréguliers peuvent perturber l'interprétation. Si plusieurs données sont prises sous mêmes conditions, une carte à sous-groupes peut mieux distinguer variation interne et temporelle. Ne force pas une limite I à zéro sans justification statistique ; pour variables physiquement bornées et très asymétriques, un autre modèle peut être adapté.

Construis d'abord des limites de référence sur une période représentative, investigue les signaux, puis utilise des limites fixes pour suivre le processus. Un changement durable et validé peut justifier une nouvelle baseline.

**Exemple :** Valeurs 10,12,11,13,12 : x̄=11,6 ; MR=2,1,2,1 ; MR̄=1,5. Limites I≈7,61 et 15,59 ; UCL MR≈4,90. Cinq points sont seulement un exemple de calcul, insuffisants pour une baseline robuste.

**Exercice :** x̄=20 et MR̄=2. Limites I approximatives ?

**Correction :** 20±2,66×2 = [14,68;25,32]. UCL MR=6,534.

## C04 — Cartes Xbar-R et Xbar-S : sous-groupes rationnels (Green Belt)

Un sous-groupe rationnel regroupe des mesures réalisées sous conditions proches afin que sa variation interne estime les causes communes de court terme. L'ordre des sous-groupes doit révéler les changements temporels. Pour Xbar-R, calcule moyenne et étendue de chaque sous-groupe, puis moyenne des moyennes X̄̄ et moyenne des étendues R̄. Limites Xbar = X̄̄±A2R̄ ; limites R = D3R̄ et D4R̄. Les constantes dépendent de la taille n ; pour n=5, A2=0,577, D3=0, D4=2,114. Contrôle la dispersion avant d'interpréter le centre.

Xbar-S utilise les écarts-types des sous-groupes, souvent préférable avec des sous-groupes plus grands. Limites Xbar = X̄̄±A3S̄ ; carte S : B3S̄ à B4S̄. Consulte les constantes correspondant à n ; ne mélange pas celles d'une carte avec une autre. Pour tailles variables, utilise les méthodes/limites adaptées.

Un point sur Xbar représente une moyenne de sous-groupe, non une unité individuelle. Les spécifications individuelles ne doivent pas être comparées directement à la largeur de la carte des moyennes.

**Exemple :** n=5, X̄̄=100, R̄=4 : limites Xbar 97,692 et 102,308 ; limites R 0 et 8,456.

**Exercice :** n=5, X̄̄=40 et R̄=2. Limites Xbar et R ?

**Correction :** [38,846;41,154] ; R [0;4,228].

## C05 — Cartes attributs p, np, c et u (Green Belt)

Choisis la carte selon ce que tu comptes. p : proportion d'unités non conformes, taille n constante ou variable. CL=p̄=total non conformes/total unités ; limites à chaque lot p̄±3√[p̄(1−p̄)/ni], bornées à 0 et 1. np : nombre d'unités non conformes pour n fixe, CL=np̄, limites np̄±3√[np̄(1−p̄)] bornées à 0 et n. Les cartes p et np reposent sur un modèle binomial sous hypothèses.

c : nombre de défauts avec opportunité ou exposition constante ; CL=c̄, limites c̄±3√c̄, LCL≥0. u : défauts par unité/exposition variable ; ū=total défauts/total exposition, limites ū±3√(ū/ni), LCL≥0. c/u supposent un modèle de type Poisson ; surdispersion, dépendance ou opportunités non comparables exigent investigation et éventuellement une autre méthode.

Une unité peut contenir plusieurs défauts ; p/np et c/u ne surveillent pas le même résultat. À faibles comptes, les limites normales approximatives peuvent être peu adaptées ; envisager limites exactes ou méthodes alternatives.

**Exemple :** p̄=0,10, n=100 : écart-type de p≈0,03, limites 0,01 et 0,19. Un lot de 20% signale selon cette règle, même si les spécifications sont différentes.

**Exercice :** ū=0,2 défaut/unité, n=50 : limites 3σ approximatives ?

**Correction :** SE=√(0,2/50)=0,06325 ; LCL≈0,0103 ; UCL≈0,3897.

## C06 — CUSUM, EWMA et choix d'une carte (Green Belt)

Les cartes Shewhart détectent bien certains changements brusques. CUSUM et EWMA sont utiles pour détecter de petits déplacements persistants. CUSUM accumule les écarts à une cible. Pour une version unilatérale standardisée, C+_t=max(0,C+_t−1+z_t−k), où k est une référence choisie ; signal si C+ dépasse h, le seuil défini. Une version inférieure suit les écarts négatifs. Le choix de k et h dépend du déplacement ciblé et du taux de fausses alertes.

EWMA calcule Zt=λXt+(1−λ)Zt−1, 0<λ≤1. Petit λ donne plus de mémoire ; λ=1 revient à la dernière observation. Pour observations indépendantes de variance σ², limites asymptotiques autour de μ0 : μ0±Lσ√[λ/(2−λ)] ; les limites initiales peuvent être plus étroites. Paramétrage et modèle doivent être adaptés.

Choisis I-MR pour données individuelles continues, Xbar-R/S pour sous-groupes continus, p/np pour unités non conformes, c/u pour défauts/exposition, CUSUM/EWMA pour petits shifts si appropriés. Ne choisis pas simplement la carte qui montre le moins d'alarmes. Documente fréquence, règles et réaction.

**Exemple :** EWMA : Z précédent 10, nouvelle valeur 14, λ=0,2 ; Z=0,2×14+0,8×10=10,8.

**Exercice :** Z précédent 50, X=60, λ=0,3. Calcule Z.

**Correction :** 53. Le lissage retient une partie de l'information antérieure.

## C07 — Plan de contrôle, audits, transfert et bénéfices (Tronc commun)

La clôture d'un projet exige un transfert durable vers le process owner. Le plan de contrôle doit être utilisable au poste de travail : CTQ, définition, méthode, fréquence, seuil, preuve, propriétaire et réaction. Assure la disponibilité de ressources, accès et compétences. Le plan de réaction distingue containment, investigation, correction et autorisation de reprise. Les audits vérifient la conformité au processus et l'efficacité des contrôles ; les revues de management examinent résultats, ressources et décisions d'amélioration.

Compare la performance à la baseline sur une durée suffisante, avec les mêmes définitions, et surveille les garde-fous. Vérifie gains financiers avec la finance : volumes, coûts, économies réalisées, capacité libérée, dépenses de soutien et coût initial. Ne compte pas deux fois un bénéfice partagé. Documente risques résiduels, leçons apprises, actions ouvertes et période de revue.

Un contrôle stable ne signifie pas que le processus est parfait : de nouveaux objectifs peuvent déclencher PDCA ou un autre projet DMAIC. Préserve l'historique des versions et des limites statistiques.

**Exemple :** Un projet réduit les reprises de 18% à 5%. L'owner reçoit un plan mensuel, seuil d'alerte, audit d'échantillon, liste de règles EAM et actions si un contrôle échoue.

**Exercice :** Crée un plan de contrôle pour les dossiers complets.

**Correction :** CTQ=complétude première soumission ; mesure=nombre complet/total ; fréquence hebdomadaire ; source vérifiée ; owner ; seuil défini ; action de containment, analyse et correction ; audit mensuel et revue.

## C08 — Projet intégrateur : work orders et qualité des données (Green Belt)

Cas fictif : un service traite 800 ordres/mois. Au départ, 18% sont retournés au moins une fois ; délai médian 18 h ouvrées ; 90e percentile 52 h. CTQ : retour ≤7%, médiane ≤12 h et aucune dégradation de la conformité documentaire. Sponsor : responsable de service ; owner : responsable du processus. Define : charte, VOC, SIPOC, limites et indicateurs. Measure : vérifier doublons et horodatages, échantillon de concordance attribut et baseline par type d'ordre. Analyze : Pareto des motifs, stratification, tests appropriés, Gemba ; le champ identifiant et la validation ambiguë sont hypothèses, à confirmer.

Improve : pilote de champs conditionnels et validation d'identité sur environnement autorisé, tests exceptionnels, groupe comparable et formation. Sur 200 dossiers avant, 36 retournés ; 200 après, 12 retournés : 18% contre 6%. Réduction absolue 12 points, relative 66,7%. ppool=48/400=0,12 ; SE≈0,0325 ; z≈3,69, différence détectable sous hypothèses d'indépendance ; le design et le mix déterminent l'attribution.

Control : carte p avec période de référence stable, contrôle documentaire, propriétaire, réponse aux dérives, standard et revue des bénéfices. À 800 dossiers/mois, 96 retours potentiellement évités ; à 12 min chacun, 19,2 h/mois de capacité. Vérifie volume, coût et adoption avant de déclarer gain cash. Présente un dossier A3 ou DMAIC avec preuve, limites, décision et actions.

**Exemple :** Données entièrement inventées : ne pas utiliser comme résultats CERN. Une preuve professionnelle nécessite données autorisées, mesure avant/après et validation du sponsor.

**Exercice :** Le pilote atteint 6% de retours mais conformité documentaire passe de 99% à 96%. La cible est-elle atteinte ?

**Correction :** Non dans son ensemble : la qualité de conformité se dégrade. Contenir, rechercher la cause, ajuster et revalider.

## C09 — Lean controls : Andon, Jidoka, Kanban et 5S durable (Tronc commun)

Andon rend visible un état anormal et déclenche une réponse : voyant, tableau ou signal numérique. Jidoka désigne le principe de détecter une anomalie et interrompre ou maîtriser le processus pour éviter de transmettre un défaut ; il exige une réaction humaine ou technique adaptée et autorisée. Un système visuel utile définit anomalie, responsable, délai, escalade et retour à l'état normal. Il ne suffit pas d'afficher des couleurs.

Le contrôle Kanban vérifie quantité, seuil, délai, déclencheur et exceptions. Surveille ruptures, excès de stock et changements de demande ; revois paramètres avec le propriétaire. Un contrôle 5S définit critères simples, fréquence, personne responsable et traitement des écarts. Un poka-yoke bloque ou signale les erreurs avant acceptation, avec gestion des exceptions.

Évalue le coût et bénéfice des contrôles : entretien, temps, charge et conséquences de fausses alertes ; privilégie des mesures fiables au plus près de la source. Une situation dangereuse se traite selon les règles de sécurité et d'escalade applicables, et non par un signal purement informatif.

**Exemple :** Un tableau EAM indique les dossiers bloqués pour preuve manquante. Chaque alerte possède une échéance, un owner et une procédure de résolution, avec escalade si risque critique.

**Exercice :** Conçois un Andon numérique pour un stock de pièces.

**Correction :** Seuil défini, signal visible, responsable, délai de réponse, contrôle de la commande et règle d'exception pour pièces critiques.

## C10 — Carte médiane, documentation, formation et audits (Green Belt)

Une carte de médianes suit la médiane de sous-groupes plutôt que la moyenne. Elle peut être plus simple à construire manuellement et moins sensible à certaines valeurs extrêmes, mais les constantes et limites sont spécifiques au plan et à la taille du sous-groupe. Utilise des tables ou logiciels adaptés et une carte de dispersion associée ; ne réutilise pas les constantes Xbar-R sans justification. Choisis selon données, modèle et sensibilité recherchée.

Le document control garantit identification, version, approbation, diffusion, accès, retrait des versions obsolètes et conservation des preuves. Un plan de formation définit publics, objectifs de compétence, méthode, évaluation pratique, autorisation et recyclage lorsque requis. Les audits de première partie sont internes, de deuxième partie sont menés par une partie intéressée telle qu'un client sur un fournisseur, et de troisième partie par un organisme indépendant. L'audit évalue des preuves contre des critères ; il n'est pas simplement un contrôle de production.

Après un projet, PDCA permet de vérifier que le processus reste maîtrisé : planifier un objectif ou changement, réaliser, vérifier les résultats, agir pour standardiser ou corriger. Une nonconformité appelle correction, analyse proportionnée de cause, action corrective et vérification d'efficacité.

**Exemple :** Une nouvelle instruction de saisie est mise en vigueur. L'owner vérifie que l'ancienne version n'est plus utilisée, que les équipes savent gérer les exceptions et que les données restent conformes.

**Exercice :** Classer audit interne de l'atelier, audit de fournisseur par son client et certification indépendante.

**Correction :** Première, deuxième et troisième parties, respectivement.

# Ateliers pratiques

## Atelier 1 — Construire une charte de projet EAM

Cas fictif : un service clôture 500 ordres par mois. 90 sont retournés pour informations manquantes ; le délai médian est 18 h ouvrées. Le responsable demande de supprimer des étapes pour accélérer. Les preuves techniques et la traçabilité restent obligatoires.

1. Rédige un problem statement sans présumer la cause et un objectif SMART.
2. Construis un SIPOC avec cinq à sept étapes et identifie trois VOC distinctes.
3. Définis le CTQ principal, deux garde-fous, les exclusions, le sponsor et l'owner.
4. Calcule le taux de retours de départ et le volume mensuel évité si la cible de 7% est atteinte.
5. Prépare les livrables et critères du tollgate Define.

### Correction commentée

1. Le problème est un taux de retours de 90/500=18% sur la période définie, avec délai médian de 18 h ; aucun mécanisme n'est encore établi.
2. Cible proposée : ≤7% de retours et médiane ≤12 h à date approuvée, sans baisse de conformité documentaire ni détérioration de la disponibilité des équipements. À valider avec les parties prenantes.
3. SIPOC : fournisseurs = demandeurs, magasin, référent technique ; inputs = identifiant, besoin, pièces, règles ; process = demande → validation → préparation → exécution → vérification → clôture ; outputs = équipement disponible et dossier conforme ; clients = utilisateurs, responsable opérationnel, assurance.
4. À 500 dossiers et mix comparable, 35 retours au seuil de 7%, soit 55 évités. Ce volume n'est pas encore un gain réel.
5. Le sponsor valide la charte ; le process owner est responsable du résultat durable. Livrables : périmètre, CTQ, métriques, risques, ressources, plan de collecte. Ne pas supprimer un contrôle obligatoire.

## Atelier 2 — MSA attribut et données EAM

Deux évaluateurs examinent indépendamment 50 dossiers fictifs. A classe 40 conformes et 10 non conformes ; B classe 42 conformes et 8 non conformes. Ils sont d'accord sur 38 conformes et 6 non conformes. Un expert a établi un référentiel pour les dossiers critiques.

1. Reconstitue la table 2×2 et calcule accord observé.
2. Calcule accord attendu par hasard et kappa de Cohen.
3. Explique pourquoi cet accord ne suffit pas à démontrer l'exactitude.
4. Propose une étude répétée et une procédure de résolution des désaccords.

### Correction commentée

1. Les cellules sont A oui/B oui=38, A oui/B non=2, A non/B oui=4, A non/B non=6. Total=50.
2. Accord observé Po=(38+6)/50=0,88. Accord attendu Pe=(40/50×42/50)+(10/50×8/50)=0,704. Kappa=(0,88−0,704)/(1−0,704)=0,595 environ.
3. Le résultat dépend de la prévalence, de la qualité du référentiel et des cas sélectionnés. Les deux personnes peuvent se tromper de la même façon ; comparer au standard permet d'étudier faux positifs et faux négatifs.
4. Inclure des cas limites et critiques, ordre aléatoire, répétitions à distance, règle écrite et lecture aveugle ; calculer accords intra/inter et versus référence. Investiguer les désaccords, clarifier la définition, retester avant la baseline.

## Atelier 3 — Variance, stabilité et capabilité

Dans un exercice de mesure dimensionnelle fictif, LSL=9,5 mm, USL=10,5 mm, cible=10,0 mm. La moyenne estimée est 10,15 mm, σwithin=0,10 mm, σoverall=0,14 mm. Le système de mesure est à vérifier et l'ordre temporel est disponible.

1. Calcule Cp, Cpk, Pp, Ppk et Cpm (utilise σoverall pour Cpm dans cet exercice).
2. Explique le décentrage et la différence court/long terme.
3. Précise les vérifications avant d'utiliser ces valeurs pour prévoir des défauts.
4. Propose des actions sans modifier les spécifications.

### Correction commentée

1. Cp=1/(6×0,10)=1,667 ; Cpk=min(0,35/0,30 ; 0,65/0,30)=1,167.
2. Pp=1/(6×0,14)=1,190 ; Ppk=min(0,35/0,42 ; 0,65/0,42)=0,833.
3. Cpm=1/[6√(0,14²+0,15²)]≈0,812. Le décentrage pénalise le côté supérieur ; la dispersion globale excède la dispersion interne.
4. Vérifier étude MSA, limites réellement approuvées, indépendance ou sous-groupes rationnels, stabilité et distribution. En présence de cause spéciale, investiguer avant d'interpréter la capabilité comme prédictive.
5. Chercher le mécanisme de centrage et les variations entre groupes, tester une modification autorisée, confirmer la stabilité et recalculer sur la nouvelle période. Ne pas élargir les spécifications pour améliorer un indice.

## Atelier 4 — Choisir et interpréter un test statistique

Dix équipements fictifs sont mesurés avant/après un changement autorisé. Les différences après−avant sont −4, −2, −5, −1, −3, −2, −4, −3, −5, −1 minutes. Le gain minimal utile est 2 min. Le seuil alpha est 5%, bilatéral.

1. Explique le choix du t apparié et calcule moyenne, s, SE et t.
2. Construis un IC95% des différences avec t critique 2,262 (9 ddl).
3. Conclue statistiquement et pratiquement.
4. Indique deux limites du design.

### Correction commentée

1. L'unité est l'équipement ; chaque différence exploite l'appariement. Les dix différences ont moyenne −3. Les écarts à la moyenne sont −1,1,−2,2,0,1,−1,0,−2,2 ; somme carrés=20 ; s=√(20/9)=1,491.
2. SE=1,491/√10≈0,4714 ; t=−3/0,4714≈−6,364, ddl 9. |t|>2,262 donc rejet de H0 sous hypothèses.
3. IC95%=−3±2,262×0,4714≈[−4,07;−1,93]. La baisse moyenne estimée est 3 min. Le gain utile de 2 min est légèrement à l'intérieur de l'intervalle de gains : on ne peut pas affirmer au même niveau bilatéral que le gain dépasse toujours 2 min.
4. Petit échantillon, éventuelle variation de conditions, dépendance entre unités et absence de contrôle parallèle limitent généralisation et attribution. Vérifier la distribution des différences et les garde-fous.

## Atelier 5 — Comparer des proportions et examiner le mix

Avant : 36 retours sur 200 dossiers ; après : 12 sur 200, échantillons indépendants. La proportion de dossiers urgents est passée de 40% à 10% après la modification. Les urgences peuvent avoir plus de retours.

1. Calcule taux, différence en points et réduction relative.
2. Calcule z sous H0 avec proportion combinée.
3. Explique pourquoi le test ne suffit pas à établir une cause.
4. Conçois une analyse stratifiée ou un pilote mieux contrôlé.

### Correction commentée

1. Avant=18%, après=6%, baisse absolue=12 points ; relative=12/18=66,7%.
2. p combinée=48/400=0,12 ; SE=√(0,12×0,88×(1/200+1/200))≈0,03250 ; z=(0,18−0,06)/0,03250≈3,69. Sous hypothèses, différence statistiquement significative à 5%.
3. Le mix d'urgences a changé. Il peut expliquer une partie du gain, indépendamment de l'intervention. Le résultat brut ne prouve pas sa causalité.
4. Comparer dans chaque strate (urgent/non urgent), utiliser populations et définitions constantes et, selon design, modèle ajusté ou pilote avec groupe comparable. Vérifier qualité documentaire et délais.

## Atelier 6 — DOE factoriel 2² et décision

Sur un environnement de test non productif, deux paramètres autorisés de formulaire sont étudiés : A (liste contrôlée oui/non) et B (aide contextuelle oui/non). Deux répétitions indépendantes par combinaison. Temps moyen de traitement des quatre cellules : A−B−=20, A+B−=14, A−B+=18, A+B+=8 min.

1. Calcule effets principaux A et B et interaction AB.
2. Explique randomisation, réplication et blocage.
3. Indique la combinaison de délai minimal et pourquoi elle n'est pas automatiquement la meilleure.
4. Prépare les critères du pilote.

### Correction commentée

1. Effet A=(14+8)/2−(20+18)/2=−8 min. Effet B=(18+8)/2−(20+14)/2=−4 min. Effet AB=(20+8−14−18)/2=−2 min. Le modèle codé ±1 a coefficients effet/2.
2. La randomisation limite les effets d'ordre ; la réplication indépendante estime l'erreur ; le blocage peut isoler une nuisance telle que l'équipe. Les seules moyennes de cellules ne suffisent pas à calculer la variance résiduelle.
3. A+B+ donne 8 min, mais il faut vérifier le taux de dossiers corrects, les cas limites, la charge cognitive et la conformité. Un gain de temps seul n'est pas un succès.
4. Pilote autorisé, population représentative, mesures de référence, critères de délai et qualité, tests d'exception et rollback, validation du propriétaire et revue après stabilisation.

## Atelier 7 — Construire une carte p et un plan de réaction

Sur une période de référence fictive, 10 lots de 100 dossiers produisent au total 80 dossiers non conformes. Un nouveau lot de 100 comporte 18 non conformes. Suppose des observations binomiales indépendantes et une baseline stable pour l'exercice.

1. Calcule ligne centrale, LCL et UCL à 3σ.
2. Interprète le nouveau lot par rapport aux limites.
3. Compare avec un seuil métier de 5%.
4. Rédige le plan de réaction et explique quand recalculer les limites.

### Correction commentée

1. p̄=80/1000=0,08. SE=√(0,08×0,92/100)=0,02713. LCL=max(0,0,08−3×0,02713)=0 ; UCL≈0,1614.
2. 18% >16,14% : signal de cause spéciale selon règle 3σ. Vérifier données, mix et événement, contenir les conséquences conformément aux règles applicables.
3. Le seuil de 5% est une exigence métier, non une limite de contrôle. Même la baseline à 8% n'atteint pas la cible. Une action sur les causes communes est nécessaire, en plus de l'investigation du signal.
4. Owner reçoit alerte, vérifie les cas, prend les mesures de maîtrise, investigue et trace actions. Ne recalculer les limites qu'après changement durable justifié et nouvelle baseline stable ; conserver historique.

## Atelier 8 — Soutenir les bénéfices et constituer un portfolio

Un pilote validé réduit le taux de reprise de 18% à 7% sur 800 dossiers/mois. Chaque reprise évitée représente 15 min ; coût complet conventionnel 60 CHF/h. Projet initial 9 000 CHF ; soutien annuel 2 000 CHF. Aucun poste n'est supprimé.

1. Calcule reprises et heures annuelles potentiellement évitées, valeur équivalente et payback théorique.
2. Distingue valeur de capacité, coûts évités et économies de trésorerie.
3. Établis un control plan et un calendrier de revues.
4. Prépare un dossier de projet anonymisé pour un entretien professionnel.

### Correction commentée

1. Reprises évitées =800×(0,18−0,07)=88/mois ; heures=88×0,25×12=264/an ; valeur équivalente=15 840 CHF/an. Net théorique=13 840 après soutien ; payback=9000/13840≈0,65 an si cette valeur est réalisable comme flux net.
2. Sans réduction de dépense réelle, ne pas annoncer 15 840 CHF d'économies cash. Montrer capacité libérée, réduction d'overtime/contrats seulement si prouvée, amélioration du délai et qualité.
3. Plan : taux de reprise hebdomadaire, preuve conforme mensuelle, charge et délai, propriétaires et seuils ; alerte et action ; audit de standard, suivi des bénéfices à 1,3,6 mois.
4. Portfolio : charte, SIPOC, données synthétiques ou autorisées, mesure, analyses, cause validée, pilote, résultats avec incertitude, garde-fous, contrôles et limites. Ne pas publier des données d'employeur sans autorisation.

# Formulaire

- **DPU :** Défauts / unités
- **DPMO :** Défauts / opportunités totales × 1 000 000
- **FTY :** Unités bonnes du premier coup / unités entrantes
- **RTY :** Produit des rendements conditionnels
- **Takt :** Temps net / demande
- **Little :** WIP = débit × lead time (stabilité moyenne)
- **Moyenne :** Σxi/n
- **Variance échantillon :** s² = Σ(xi−x̄)²/(n−1)
- **SE moyenne :** s/√n
- **IC moyenne :** x̄ ± tcrit × s/√n
- **n (moyenne) :** ceil((zσ/E)²), approximation indépendante
- **RPN :** S×O×D (échelles ordinales)
- **GRR :** σGRR=√(σrepeat²+σreprod²+composantes pertinentes)
- **Cp :** (USL−LSL)/(6σwithin)
- **Cpk :** min[(USL−μ)/(3σwithin),(μ−LSL)/(3σwithin)]
- **Pp/Ppk :** Mêmes formes que Cp/Cpk avec σoverall
- **Cpm :** (USL−LSL)/(6√(σ²+(μ−T)²))
- **t (1 échantillon) :** (x̄−μ0)/(s/√n), ddl n−1
- **t Welch :** (x̄1−x̄2)/√(s1²/n1+s2²/n2)
- **ANOVA :** F=(SSbetween/(k−1))/(SSwithin/(N−k))
- **χ² indépendance :** Σ(O−E)²/E, E=ligne×colonne/N
- **Régression :** Ŷ=b0+b1X ; résidu=Y−Ŷ
- **DOE 2 niveaux :** 2^k essais par réplication complète
- **OEE :** Disponibilité × performance × qualité
- **Kanban simple :** ceil(D×L×(1+s)/C)
- **I-MR :** I : x̄±2,66MR̄ ; MR : 0 à 3,267MR̄ (n=2)
- **Xbar-R :** X̄̄±A2R̄ ; R : D3R̄ à D4R̄ (constantes selon n)
- **p :** p̄±3√[p̄(1−p̄)/ni], borné [0,1]
- **np :** np̄±3√[np̄(1−p̄)], borné [0,n]
- **c :** c̄±3√c̄, LCL≥0
- **u :** ū±3√(ū/ni), LCL≥0
- **EWMA :** Zt=λXt+(1−λ)Zt−1
- **Payback simple :** Investissement / gain net annuel constant
- **PERT :** (a+4m+b)/6 ; variance ≈[(b−a)/6]²

# Glossaire

- **DMAIC :** Define, Measure, Analyze, Improve, Control.
- **DMADV :** Define, Measure, Analyze, Design, Verify.
- **VOC :** Voice of Customer : attentes des clients.
- **VOB :** Voice of Business : besoins et contraintes de l'organisation.
- **VOE :** Voice of Employee : besoins et retours du personnel.
- **CTQ :** Critical to Quality : caractéristique mesurable critique pour la qualité.
- **SIPOC :** Suppliers, Inputs, Process, Outputs, Customers.
- **VSM :** Value Stream Mapping : carte des flux de valeur et d'information.
- **Gemba :** Lieu où le travail est réellement effectué.
- **Muda :** Gaspillage.
- **Mura :** Irrégularité.
- **Muri :** Surcharge.
- **Kaizen :** Amélioration continue.
- **5S :** Sort, Set in order, Shine, Standardize, Sustain.
- **Takt time :** Temps net disponible divisé par demande.
- **WIP :** Work in progress : unités en cours.
- **COPQ :** Coût des défaillances internes et externes, selon convention.
- **DPU :** Défauts par unité.
- **DPMO :** Défauts par million d'opportunités.
- **FTY :** Rendement au premier passage.
- **RTY :** Produit des rendements conditionnels de toutes les étapes.
- **MSA :** Measurement System Analysis.
- **Bias :** Écart moyen entre mesure et référence.
- **Repeatability :** Répétabilité sous conditions identiques.
- **Reproducibility :** Variation entre opérateurs ou conditions définies.
- **Gage R&R :** Étude de répétabilité et reproductibilité du système de mesure.
- **Cp :** Potentiel de capabilité : tolérance / 6σwithin.
- **Cpk :** Indice tenant compte du centrage et de σwithin.
- **Pp :** Indice de performance utilisant σoverall.
- **Ppk :** Indice de performance et centrage utilisant σoverall.
- **Cpm :** Indice pénalisant écart à la cible et dispersion.
- **FMEA :** Failure Modes and Effects Analysis.
- **RPN :** Produit gravité × occurrence × détectabilité, échelles définies.
- **Alpha :** Risque de type I.
- **Beta :** Risque de type II pour un effet alternatif spécifié.
- **Power :** Puissance statistique = 1−β.
- **p-value :** Probabilité d'un résultat au moins aussi extrême sous H0 et le modèle.
- **ANOVA :** Analyse de variance pour comparer des moyennes.
- **Regression :** Modèle d'association ou prédiction d'une réponse selon des facteurs.
- **R² :** Part de variance expliquée dans l'échantillon par le modèle.
- **DOE :** Design of Experiments.
- **Randomisation :** Ordre ou allocation aléatoire pour limiter les biais.
- **Replication :** Essais sur unités expérimentales indépendantes.
- **Interaction :** Effet d'un facteur dépendant du niveau d'un autre.
- **Kanban :** Signal de flux tiré ou réapprovisionnement.
- **Poka-yoke :** Prévention ou détection d'erreur.
- **SMED :** Réduction du temps de changement de série.
- **TPM :** Total Productive Maintenance.
- **OEE :** Availability × performance × quality.
- **SPC :** Statistical Process Control.
- **UCL/LCL :** Limites statistiques supérieure/inférieure.
- **USL/LSL :** Spécifications supérieure/inférieure.
- **I-MR :** Carte d'individus et étendues mobiles.
- **p chart :** Carte de proportion d'unités non conformes.
- **u chart :** Carte de défauts par unité/exposition.
- **CUSUM :** Cumulative sum : somme cumulée d'écarts.
- **EWMA :** Exponentially weighted moving average.
- **Andon :** Signal visuel d'anomalie et demande de réaction.
- **Jidoka :** Détection et maîtrise de l'anomalie pour éviter la propagation du défaut.
- **PDCA :** Plan, Do, Check, Act.
- **RACI :** Responsible, Accountable, Consulted, Informed.
- **Tollgate :** Revue de phase avec décision de poursuivre.
- **Process owner :** Responsable durable du processus.

# Sources

- [ASQ Certified Six Sigma Green Belt — Body of Knowledge (2022), pages 4–9](https://www.asq.org/cert/resource/pdf/certification/cssgb-cert-insert.pdf) — Référentiel de couverture ; consulter l'édition en vigueur avant inscription.
- [ASQ Certified Six Sigma Green Belt — modalités](https://www.asq.org/cert/six-sigma-green-belt) — 110 questions, 258 minutes, open book, 100 notées et 10 non notées ; conditions d'expérience.
- [ASQ Certified Six Sigma Yellow Belt](https://www.asq.org/cert/six-sigma-yellow-belt) — Vérifier le référentiel et les conditions propres à ASQ.
- [PeopleCert/IASSC Green Belt syllabus v1.0, juin 2021, pages 6–9](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertgbsyllabusenv11.pdf) — 100 QCM, 180 minutes, 70%; pondération 19/32/22/8/19.
- [PeopleCert/IASSC Yellow Belt syllabus v1.0, juin 2021, pages 6–8](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertybsyllabusenv11.pdf) — 60 questions, 120 minutes, 70%; Define 48,5%, Measure 40%, Control 11,5%.
- [NIST/SEMATECH e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/) — Référence pour statistiques, MSA, capabilité, DOE, SPC.
- [NIST — Process capability](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm) — Indices et hypothèses de capabilité.
- [NIST — Statistical Process Control](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc12.htm) — Principes du contrôle statistique.
