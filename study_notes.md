# Lean Six Sigma · Yellow & Green Belt

Formation indépendante non agréée ; exemples et QCM originaux, données fictives. Ne remplace pas un cours certifiant ni la documentation officielle. Toute modification d'un processus de sécurité exige les autorisations et validations applicables.

[Audit](AUDIT_REPORT.md)

## D01 · Lean, Six Sigma et choix de méthode

#### DMADV · reconnaître quand le flux doit être reconçu

*CSSC · Yellow + Green · CSSC ch. 12, p. 154–158 et 163–165 · Yellow et Green*

Un centre vise la remise immédiate d’un reçu lorsque le réseau est indisponible. Le produit actuel exige un accès au serveur pour chaque opération. Avant d’accuser les utilisateurs ou d’optimiser un délai, démontre la contrainte technique. Si aucune modification locale ne satisfait le besoin, fais approuver une réorientation du DMAIC vers une conception. Révise ressources, calendrier, risques et autorisations de changement.

Dans DMADV, Define formalise les besoins et la gouvernance du changement. Measure quantifie les conditions à supporter, par exemple durée des interruptions et nombre d’opérations en attente. Analyze compare les concepts et leurs défaillances, notamment le risque de double enregistrement. Design construit la solution, le mode opératoire, les interfaces et le traitement des exceptions avec les utilisateurs et le fournisseur. Les essais limités permettent d’optimiser avant ouverture. La variante DMADOV explicite cette optimisation avant validation.

Verify remonte de chaque exigence à un résultat observable et au responsable qui accepte la preuve. Teste les lots identification, stockage temporaire et rapprochement, puis rejoue toute la transaction avec une déconnexion réelle en environnement autorisé. Envisage les besoins révélés par l’usage, comme la visibilité d’une opération encore en attente. Prépare le transfert, le suivi des écarts et les missions de chacun après le projet.

**La synchronisation finale est exacte mais le reçu disparaît au redémarrage avant transmission. Le lot informatique respecte son contrat limité à la synchronisation. Peut-on déclarer le service conforme ?**

<details><summary>Correction</summary>

Le résultat local ne couvre pas l’engagement envers l’utilisateur. Ajoute un scénario de redémarrage aux essais transversaux, précise les critères de conservation et de restitution avec les parties concernées, corrige puis vérifie aussi que la réparation ne crée aucun doublon. Une réussite technique partielle ne valide pas le service entier.

</details>

#### DMAIC · ce que chaque phase permet de décider

*CSSC · Yellow + Green · CSSC ch. 12, p. 154–163 · Yellow et Green*

Un atelier fictif reçoit des demandes incomplètes. Define délimite le trajet depuis le premier envoi jusqu’à l’acceptation, définit les utilisateurs, leur besoin et l’indicateur Y, ici la proportion des demandes retournées au moins une fois. Le sponsor accepte le mandat. Une carte SIPOC aide à repérer les fournisseurs d’informations. Un relevé préliminaire sert à fixer l’ordre de grandeur.

Measure attribue une clé à chaque demande, rapproche les journaux du système des dossiers observés et vérifie que deux évaluateurs codent les retours de la même façon. Sur 200 demandes arrivées à échéance, 30 ont connu au moins un retour. Même si elles ont généré 42 échanges, la référence vaut 30 ÷ 200 = 15 %. Si le relevé contredit la charte, corrige la référence avec le sponsor en gardant la première version.

Analyze prend une hypothèse X, par exemple un champ absent sur une version du formulaire. Compare des travaux et horaires semblables, vérifie la chronologie et reproduis la perte en environnement d’essai. Un Pareto classe les motifs, un diagramme de causes propose des mécanismes, la reproduction ou un essai adapté renforce la preuve. Si les équipes contestent les chiffres, fais classer ensemble quelques dossiers et corrige la règle avant de relancer le calcul.

Improve confronte les solutions à la cause confirmée, au coût et au risque. Pilote une correction de formulaire sur des groupes comparables avant diffusion. Si formation et outil changent ensemble, le résultat concerne le lot de changements, sauf plan expérimental permettant de les distinguer. Control confie au propriétaire le standard versionné, le relevé périodique, le seuil de réaction et la marche à suivre. Fais jouer une dérive, puis partage les résultats et les enseignements avec les contributeurs.

**Après modification, 18 demandes sur 200 sont retournées. Quel gain annoncer si les dossiers complexes ont été moins nombreux ?**

<details><summary>Correction</summary>

18 ÷ 200 = 9 %. L’écart observé est de 15 − 9 = 6 points de pourcentage et la réduction relative de 6 ÷ 15 = 40 %. Compare séparément les niveaux de complexité avant de créditer le formulaire. Vérifie aussi si le nouveau champ ralentit la saisie ou encourage des valeurs fictives.

</details>

#### Construire un modèle de retard que l’on peut contredire

*CSSC · Yellow + Green · CSSC ch. 7, p. 88–89*

L’écriture Y = f(X) distingue le résultat Y des entrées X susceptibles de le modifier. Pour un ordre de travail, choisis un Y observable, par exemple le nombre d’heures entre validation et disponibilité de la pièce. Note X₁ le stock au départ, X₂ la charge du préparateur et X₃ le mode d’approvisionnement. La lettre f indique que le mécanisme reste à établir. Il peut inclure une interaction, par exemple un effet du fournisseur seulement en cas de rupture.

Écris une prédiction avant l’analyse. Si l’absence de stock explique les délais, les commandes en rupture devraient attendre davantage à urgence et famille de pièces comparables. Observe plusieurs périodes et recherche des cas contraires. La complexité pourrait à la fois réduire la fréquence de stockage et augmenter la durée de préparation. Une association apparente peut donc persister sans effet direct du stock.

**Un responsable propose de prendre comme X le nombre de relances après trois jours. Quelle précaution prendre ?**

<details><summary>Correction</summary>

Le retard peut déclencher les relances. Aligne les dates et distingue les informations disponibles à la commande des réactions au retard. Pour tester une politique de relance, compare des dossiers éligibles similaires au même moment, selon un protocole défini avant le suivi.

</details>

#### Dimensionner la démarche avant d’ouvrir un DMAIC

*CSSC · Yellow + Green · CSSC v2, ch. 3, p. 30–31*

« Les frais de maintenance s’envolent » est une alerte. Avant de choisir la solution, vérifie la période, le volume, les catégories de travaux et les changements de comptabilisation. Si la cause reste incertaine, transforme le signal en résultat à expliquer. Si le sujet englobe tout le parc, commence par une famille et une frontière observables. Inscris les autres demandes au registre des suites et soumets toute extension à l’arbitrage du sponsor. Cette discipline évite la dérive du périmètre (scope creep).

Face aux interactions entre équipe, âge, saison et fournisseur, cartographie le flux, compare des groupes comparables et cherche une hypothèse réfutable. Si une erreur coûte cher, estime l’incertitude et impose une preuve avant le déploiement. Par exemple, sur 40 000 dossiers annuels et à 25 € par reprise évitable, un recul de 0,5 point de pourcentage représente 40 000 × 0,005 = 200 reprises, puis 200 × 25 = 5 000 € bruts. Un gain observé sur quelques dossiers ne garantit pas cette projection.

**Les dépenses passent de 10 000 € pour 500 interventions à 12 000 € pour 800. Faut-il lancer un projet contre la hausse du coût unitaire ?**

<details><summary>Correction</summary>

La dépense totale augmente de 2 000 €, soit 20 %. Le coût moyen passe de 10 000 / 500 = 20 € à 12 000 / 800 = 15 €, soit une baisse de 25 %. Vérifie le mix des interventions et la raison de la hausse du volume. Le problème initial peut relever du nombre d’incidents ou du budget, alors que le coût unitaire moyen a diminué.

</details>

#### 1 · Transformer une intuition en décision vérifiable

*CSSC Green v2.0, ch. 1, p. 1–3 et 10–11*

Le responsable du magasin pense que le lecteur RFID réduira les erreurs. Commence par formuler ce qui pourrait lui donner tort. Si les erreurs viennent du lien entre un article et son emplacement, un lecteur plus rapide pourrait propager la mauvaise référence. L’expérience du magasinier suggère un mécanisme. Les données permettent de le mettre à l’épreuve.

Définis l’unité avant le pilote. Ici, une ligne préparée pour un ordre de travail (work order) compte une seule fois. La référence attendue est celle validée à la préparation. Une substitution autorisée et tracée est conforme. Un article erroné reste un défaut même si le contrôle final le récupère. Consigne aussi les reprises et les retards pour éviter de déplacer le problème.

Un test bêta expose un petit groupe au changement. Sa taille limite les conséquences, mais ne garantit pas une comparaison équitable. Si les volontaires du matin traitent les commandes simples et que la nuit sert de témoin, technologie, expérience et complexité se confondent. Compare les deux méthodes dans chaque catégorie, répartis aléatoirement les lots si c’est possible et vérifie que les opérateurs ne mélangent pas les méthodes. Prévois le retour au processus antérieur.

**Le pilote affiche 4 erreurs sur 800 lignes contre 6 sur 600 avant. Faut-il généraliser ?**

<details><summary>Correction</summary>

4 ÷ 800 = 0,005, soit 0,5 %. Avant, 6 ÷ 600 = 0,01, soit 1 %. Écart observé de −0,5 point et baisse relative de (1 − 0,5) ÷ 1 = 50 %. Dix erreurs en tout et deux périodes différentes laissent de l’incertitude. Vérifie la composition des lots, les délais et la qualité du relevé. Décide du complément d’essai selon le risque et le gain minimal utile.

</details>

#### 2 · Lire les tables sigma et détecter un arrondi trompeur

*CSSC Green v2.0, ch. 1, p. 3–5 · complément de calcul*

Sigma désigne aussi bien une démarche de progrès qu’une échelle de performance. L’écart type σ mesure une dispersion dans les unités de la variable. Un niveau sigma converti à partir d’un taux est un indice sans unité. Utilise la convention annoncée dans l’énoncé. Le décalage de 1,5 est une convention de conversion du manuel. Il ne prouve aucune dérive réelle du processus étudié.

Soit N le nombre d’unités, k le nombre constant de possibilités de défaut par unité, D le nombre de possibilités défaillantes. Le total O vaut N × k. Le rendement par opportunité est Y = (O − D) ÷ O. Les défauts par million d’opportunités valent DPMO = (D ÷ O) × 1 000 000. Compte chaque possibilité au plus une fois. Lorsque les unités ont des exigences différentes, additionne leurs possibilités réelles et vérifie si le mélange reste comparable.

Sur 1 000 courriers, 5 erreurs de destinataire donnent 5 ÷ 1 000 = 0,005. Avec une occasion par courrier, Y = 0,995 et DPMO = 5 000. Sur 150 000 courriers comparables, l’estimation est 150 000 × 0,005 = 750 erreurs. Elle dépend de la représentativité de l’échantillon. Contrôle la ligne 4,1 de la table. Le rendement imprimé de 99,534 % donne (1 − 0,99534) × 1 000 000 = 4 660 DPMO. La cellule indique 4 550, ce qui correspondrait à 99,545 %. La loi normale avec décalage donne environ 4 661 DPMO à 4,1 sigma. L’encadrement reste valide puisque 5 000 se situe entre 6 210 et 4 660, soit entre 4,0 et 4,1 sigma. Pour affiner, le quantile normal Φ⁻¹(0,995) vaut environ 2,576. Ajoute 1,5 pour obtenir 4,076. Avec zéro défaut observé, cette inversion à la borne ne donne aucune estimation finie fiable.

**La page 3 rapproche 233 défauts par million et 99,97 % de réussite. Refais les deux calculs sur 51,4 millions d’occasions.**

<details><summary>Correction</summary>

À 233 par million, on attend 51,4 × 233 = 11 976,2 défauts. Le rendement exact correspondant est 100 × (1 − 233 ÷ 1 000 000) = 99,9767 %, soit 99,98 % au centième. Pris littéralement, 99,97 % donne 0,03 % d’échecs, donc 300 par million et 15 420 défauts. Conserve le taux en DPMO jusqu’au résultat final. Ces volumes illustrent une hypothèse, sans mesurer la performance réelle d’un secteur.

</details>

#### 3 · Quel projet mérite les ressources disponibles ?

*CSSC Green v2.0, ch. 1, p. 4–7*

Une équipe peut améliorer l’aspect des étiquettes ou fiabiliser la préparation des pièces. Commence par exclure les options qui contreviennent aux exigences applicables. Puis établis la voix du client (voice of the customer) par observation et entretien. « Je veux la pièce au premier passage » devient une mesure contrôlable, le pourcentage de commandes servies intégralement lors du premier retrait. Teste avec des usagers si elle correspond réellement à leur besoin.

Pour des défauts comparables, multiplie le volume exposé par le taux puis par le coût moyen d’un défaut. Sur 36,8 millions d’occasions à 233 DPMO, 36,8 × 233 = 8 574,4 défauts attendus. À 35 dollars chacun, le coût attendu atteint 300 104 dollars. À 3,4 DPMO, le même calcul donne 125,12 défauts et 4 379,20 dollars. Le gain brut attendu atteint 295 724,80 dollars. Les fractions sont des moyennes attendues. Déduis encore le déploiement, la formation et le maintien du changement.

Le client souhaite aussi moins de retards. Pour comparer deux projets, retiens les pertes évitables sur un même horizon, le délai de mise en service et les effets sur les autres équipes. Une obligation ou une conséquence grave peut imposer une action même quand les coûts moyens paraissent faibles.

**Sur dix semaines, A éliminerait 60 % de 1 000 € de pertes par semaine pour 5 500 €. B éliminerait 50 % de 500 € par semaine pour 800 €. Les deux démarrent immédiatement. Lequel maximise le gain net ?**

<details><summary>Correction</summary>

A évite 10 × 1 000 × 0,60 = 6 000 €, soit 500 € nets. B évite 10 × 500 × 0,50 = 2 500 €, soit 1 700 € nets. B gagne sur cet horizon. À 20 semaines A donnerait 6 500 € et B 4 200 €. L’horizon modifie la décision. Ces scénarios supposent des gains constants et aucune charge supplémentaire.

</details>

#### 4 · Passer du pilote à une pratique durable

*CSSC Green v2.0, ch. 1, p. 7–11 · NIST/SEMATECH §6.1.6*

Trace la chaîne de valeur (value stream) en remontant du retrait de la pièce vers la réception, le stockage et la commande. Ajoute les signaux d’information, les attentes, les fournisseurs et les personnes. La carte (value stream map) aide à localiser les transferts inutiles. Si le technicien attend une validation déjà enregistrée, mesure l’attente et recherche la raison de cette double saisie avant de la retirer.

Des retraits de 4, 4 et 4 minutes et de 1, 4 et 7 minutes ont la même moyenne de 4 minutes. Avec une exigence de 5 minutes maximum, la deuxième série échoue une fois. Une consigne commune peut réduire la variation évitable. Trois observations ne permettent pas de conclure à la stabilité statistique. Un processus stable peut être trop lent et un processus instable peut momentanément respecter la cible.

L’équipe projet prépare la consigne et entraîne le magasinier sur un cas normal puis sur une anomalie. Le propriétaire du processus vérifie la compétence par observation. Il définit qui examine les délais, à quelle fréquence, quelle anomalie déclenche une investigation et comment revenir en arrière. Après stabilisation, l’équipe revoit les priorités avec les utilisateurs. C’est la boucle d’amélioration continue.

**Le sponsor s’absente, les opérateurs craignent une suppression de poste, l’expert manque de temps et les données de nuit sont inaccessibles. Comment redémarrer dans un service administratif ?**

<details><summary>Correction</summary>

Obtiens un décideur délégué avec une date de revue. Fais définir les irritants par les opérateurs et clarifie les conséquences du changement. Réduis le périmètre à un flux réalisable avec un créneau réservé à l’expert. Demande un extrait autorisé et rapproche-le des dossiers réels. Si la nuit manque, limite explicitement la conclusion au jour. Dans un service, remplace la pièce par une demande, la reprise par un dossier retourné et la livraison par une réponse exploitable. Un premier succès local reste à confirmer ailleurs.

</details>

#### Fermer un DMADV et découper un projet trop vaste

*CSSC v2, ch. 12, pp. 154–165*

Verify revient aux besoins définis au départ. Pour une nouvelle station de retour, construis une matrice reliant chaque exigence, son critère, la méthode de test, la configuration, les observations et l’autorité d’acceptation. Distingue la conformité de la conception à ses spécifications et la réponse réelle au besoin sur le terrain.

Découper le projet par livrables peut réduire le risque. Le lot identification vérifie la reconnaissance des équipements. Le lot transaction traite les reprises et doublons. Le lot organisation prépare les rôles et les exceptions. Réserve un essai transversal de bout en bout avec utilisateurs représentatifs. Prévois le propriétaire du standard, les indicateurs après lancement et les défauts directs à surveiller.

**Chaque lot est accepté séparément mais un retour hors ligne génère deux mouvements au rétablissement du réseau. Peut-on clore Verify ?**

<details><summary>Correction</summary>

L’interface n’a pas satisfait le besoin de transaction unique. Traiter le défaut, réconcilier les effets en aval et refaire l’essai transversal avant l’acceptation concernée.

</details>

#### Suivre un projet du problème au transfert

Un ordre de travail attend trois jours avant affectation. Le client interne veut que son matériel soit disponible. La première décision consiste à vérifier où se perd le temps. Si les ordres stagnent entre deux signatures, étudie le flux. Si deux ordres comparables prennent parfois dix minutes et parfois trois heures, étudie aussi la variation. Un même projet peut exiger les deux lectures.

En DMAIC, chaque étape produit une preuve pour la suivante. Define livre la charte et la caractéristique critique. Measure établit une référence vérifiée. Analyze relie une cause aux résultats. Improve teste une modification en surveillant ses effets secondaires. Control transmet au propriétaire un standard, des indicateurs et un plan de réaction. À chaque revue, demande quelle décision les données autorisent et dans quelles limites.

Si aucune solution existante ne peut tenir la cible, DMADV explore des concepts, conçoit puis vérifie la réponse aux besoins. IDOV identifie les besoins, conçoit la solution, optimise ses paramètres et vérifie le résultat. Une nouvelle station de contrôle peut nécessiter un projet de conception alors que son ancienne file d’attente relève de DMAIC.

*CSSC 2026, ch. 1 et 12 · ASQ Green I.C.1*

**Une équipe commence par acheter des lecteurs RFID pour réduire le délai. Que manque-t-il ?**

<details><summary>Correction</summary>

Mesurer le temps attribuable à l’identification, tester les causes concurrentes et définir le résultat attendu. Le lecteur ne supprimera pas une attente d’autorisation.

</details>

**Améliorer un flux existant**

Commence par borner le problème, valide la mesure, cherche les causes puis teste un changement. Sans mesure initiale comparable, le gain annoncé reste fragile.

1.1.1–4 · 1.4.1–3 / I.A, I.C.1

Lean vise la valeur et la fluidité du travail ; Six Sigma vise la réduction des défauts et de la variabilité. Les deux approches sont complémentaires. Le contrôle statistique de Shewhart, les travaux de Deming et Juran, le système Toyota et le développement de Six Sigma chez Motorola ont contribué à leur évolution. Un projet ne consiste pas simplement à supprimer des coûts ou à utiliser des outils statistiques.

DMAIC signifie Define, Measure, Analyze, Improve, Control. Define fixe le problème et la cible, Measure construit une mesure fiable, Analyze vérifie les causes, Improve teste les solutions et Control maintient le résultat. Un tollgate est une revue de phase où le sponsor vérifie les preuves et décide de poursuivre. DMADV (Define, Measure, Analyze, Design, Verify) et IDOV (Identify, Design, Optimize, Verify) sont des méthodes de conception lorsque le processus n'existe pas ou doit être redessiné. Une correction directe suffit parfois si la cause et la solution sont établies. La maîtrise d'un danger immédiat précède toujours le projet.

Y=f(X) indique qu'un résultat dépend de facteurs d'entrée. Il faut tester ces facteurs : une hypothèse ou une corrélation ne prouve pas une cause.

Les niveaux de certification indiquent des rôles possibles et des périmètres de formation variables selon l’organisme. White désigne une sensibilisation, Yellow une contribution encadrée, Green une capacité à analyser et à conduire des projets adaptés. Un Black Belt peut encadrer un projet complexe et un Master Black Belt accompagner des praticiens. Ne confonds pas rôle de sponsor, responsabilité hiérarchique et certification. Avant de partir, identifie le sponsor, réserve le temps des experts et vérifie l’accès aux données avec un extrait test. Une méthode statistique ne résout pas un défaut d’autorité ou un accès refusé.

**Exemple** · Dans un atelier fictif, les ordres de travail sont souvent retournés pour données manquantes et ont un délai très variable. Lean examine les attentes et transmissions, Six Sigma identifie les facteurs associés aux défauts et à la dispersion.

**Choisis une méthode : erreur connue dans un formulaire, délais chroniques de cause inconnue, nouveau service à concevoir.**

<details><summary>Correction</summary>

Correction directe, DMAIC, puis DMADV ou méthode de conception adaptée.

</details>

**Un centre prépare une filière entièrement nouvelle. Une deuxième équipe veut fiabiliser une filière existante. Quels livrables attendre avant de tester une solution ?**

<details><summary>Correction</summary>

Pour le nouveau service, DMADV traduit les besoins en exigences mesurables, compare des architectures puis vérifie la conception en conditions représentatives. IDOV insiste sur l’optimisation de la conception avant vérification. Pour le service existant, DMAIC part d’un écart mesuré. Avant Improve, exige une définition commune de Y, une mesure crédible et des preuves reliant certains X à Y. Une liste d’opinions ne franchit pas ce jalon.

</details>

## D02 · Valeur, gaspillage, Gemba et flux

#### Chiffrer les pertes invisibles sans retirer un contrôle utile

*CSSC · Yellow + Green · CSSC v2, ch. 5, p. 56–63*

Le calcul des pages 56–57 mérite une vérification. Pour 10 personnes, 600 saisies par heure et 8 heures par jour, le volume quotidien vaut 10 × 600 × 8 = 48 000 saisies. Une demi-seconde évitable par saisie représente 24 000 s, soit 400 min ou 6 h 40. Sur cinq jours à 10 dollars par heure, on obtient 400 × 5 × 10 / 60 = 333,33 dollars environ. Les 325 dollars du texte correspondent à 6,5 h par jour après troncature. Sur 52 semaines identiques, la valeur non tronquée atteint 17 333,33 dollars. Les heures libérées deviennent une économie de trésorerie seulement si une dépense disparaît.

D’autres pertes échappent au relevé des gestes. Un spécialiste affecté à la copie répétitive mobilise mal son talent. Une proposition de simplification sans réponse gaspille des idées. Demande séparément les suggestions de chaque relève, nomme un responsable pour l’essai et restitue la décision. Le CSSC évoque aussi le coût d’opportunité du capital laissé inutilisé alors qu’une amélioration rentable serait possible. Compare le rendement attendu, le risque et le besoin de liquidité avant de qualifier une réserve de gaspillage.

Teste la nécessité de chaque tâche sans valeur directe pour l’utilisateur. Si une obligation ou un risque résiduel empêche le retrait, classe-la en type I et améliore son exécution. Si sa suppression est immédiatement possible sans perte d’exigence ni de maîtrise, classe-la en type II. Une vérification peut changer de catégorie après prévention du défaut et réexamen des obligations par l’autorité compétente.

**Un agent consacre 4 minutes à vérifier une identité exigée et 3 minutes à recopier la preuve dans un fichier inutilisé, sur 60 dossiers. Quel gain peut-on défendre ?**

<details><summary>Correction</summary>

Vérifie les usages et obligations de conservation. Si la copie est réellement supprimable, le type II représente 60 × 3 = 180 min, soit 3 h de capacité. Les 60 × 4 = 240 min de contrôle restent dans le périmètre nécessaire. Cherche à faciliter le contrôle sans faire disparaître la preuve.

</details>

#### Sept pertes à voir sur une seule commande

*CSSC · Yellow + Green · CSSC v2, ch. 5, p. 51–61*

Observe un kit depuis la demande jusqu’à la remise. Préparer plus de kits que prévu et autorisé est une surproduction (overproduction). Les kits qui s’accumulent deviennent un encours (inventory). L’équipe qui attend un bon de sortie subit une attente (waiting). Distingue ainsi la décision de lancer, ce qui s’accumule et le temps perdu. Une réserve approuvée pour les imprévus répond à un besoin défini.

L’agent cherche la clé du magasin à vide, ce qui illustre le mouvement (motion). Le kit passe inutilement par un dépôt distant, ce qui relève du transport (conveyance). Un transfert de fichier entre plusieurs boîtes de réception peut avoir le même effet. Trace sur un plan les déplacements du personnel et ceux du produit avec deux couleurs. Répète le relevé à la relève et en période chargée. Les trajets observés indiquent où chercher, puis une observation de la tâche permet d’en préciser le motif.

Un numéro incorrect exige une correction (rework). Préviens la récidive par un contrôle de compatibilité à la source et raccourcis le circuit de correction autorisé. Si chaque commande correcte reçoit en plus une mise en page sans usage, on parle de surtraitement (overprocessing). La quantité de sorties distingue souvent la surproduction du travail excessif sur chacune. Pour chiffrer les pertes, évite de compter les mêmes minutes dans deux rubriques.

**Un poste prépare 100 kits par heure. Le suivant en accepte 80. Que devient l’encours en quatre heures, sans stock initial ni arrêt ?**

<details><summary>Correction</summary>

Il augmente de 100 − 80 = 20 kits par heure. En quatre heures, 400 entrent et 320 sortent, donc 80 attendent. La file est un symptôme. Vérifie la capacité réelle en aval et le calendrier des arrivées. Régule les lancements et réduis les lots si les kits peuvent partir séparément. Si le client attend un lot complet, étudie les coûts de préparation avant de le fractionner.

</details>

#### Séparer les deux formes de muda avant de supprimer une étape

*CSSC v2, ch. 5, pp. 51–66*

Le muda de type I correspond à un travail sans valeur directe reconnue par le client mais nécessaire dans les conditions actuelles. Le type II peut être retiré sans compromettre l’exigence. La distinction dépend du contexte. Une même saisie peut être la seule trace obligatoire sur un site et une copie sans usage sur un autre.

Observe le transfert d’un kit entre deux services. Vérifier son identité avant remise peut rester essentiel. Recopier ensuite le même numéro dans un tableau sans destinataire peut être évitable. Examine aussi les propositions du personnel laissées sans suite et le capital immobilisé dans les surplus. Le juste-à-temps cherche à rapprocher l’approvisionnement du besoin réel. La variabilité du délai et le coût de rupture restent des contraintes.

**Le responsable veut supprimer le stock tampon pour éliminer le gaspillage. Quel test demander ?**

<details><summary>Correction</summary>

Comparer la demande pendant le délai réel de remplacement, la dispersion de ce délai et la couverture minimale du service. Réduire les causes du tampon avant de modifier le niveau autorisé.

</details>

#### Observer le flux depuis la demande initiale

Au Gemba, suis une demande réelle du point de vue du bénéficiaire. Note les heures d’arrivée et de sortie à chaque étape, la transformation produite, le nombre de dossiers devant elle et les motifs de retour. Distingue travail créant la valeur attendue, activité nécessaire dans les contraintes actuelles et gaspillage évitable.

Un technicien parcourt le magasin pour chercher un outil. C’est du mouvement. Le transfert répété de l’équipement entre bâtiments est du transport. Une deuxième saisie identique est du surtraitement. Des lots préparés sans demande relèvent de la surproduction et alimentent le stock. Une référence erronée crée un défaut puis des reprises. L’avis ignoré du magasinier correspond à un savoir-faire sous-utilisé.

*CSSC ch. 5*

**Le matériel attend le passage au banc alors que le technicien reste occupé. Y a-t-il attente ?**

<details><summary>Correction</summary>

Oui, pour l’équipement. L’utilisation du personnel et le temps de traversée du client sont deux mesures distinctes. Observer la file au banc avant de chercher à accélérer le technicien.

</details>

**Observer le travail sur place**

Suis une demande complète en interrogeant la personne qui l’exécute. Note interruptions, recherches et exceptions. Une visite centrée sur la conformité individuelle incite à masquer les adaptations.

1.4.4 / I.B

La valeur dépend des exigences du client interne ou externe, du service et des obligations. Une activité qui transforme utilement le résultat et est bien réalisée peut être à valeur ajoutée. Certaines activités sans valeur directe sont indispensables : sécurité, conformité, traçabilité. Les supprimer sans analyse serait dangereux.

Les gaspillages sont transport, inventaire, mouvements, attente, surproduction, surtraitement et défauts ; le potentiel humain inutilisé est souvent ajouté (TIMWOODS). Muda désigne le gaspillage, mura les irrégularités, muri la surcharge. Au Gemba, observe le travail réel et écoute les opérateurs : les cartes théoriques omettent fréquemment exceptions et reprises. Un spaghetti diagram trace les déplacements. Le flux tiré (pull) déclenche le travail selon le besoin plutôt que d'empiler des dossiers. Le flux continu limite les lots quand les contraintes le permettent.

La théorie des contraintes identifie le goulot, exploite sa capacité sans sacrifier la qualité, subordonne les autres activités, puis augmente la capacité si nécessaire. Mesure le système entier : améliorer une étape non contrainte ne garantit pas davantage de débit.

Une attente devant une vérification imposée peut se décomposer. La vérification encore indispensable correspond à un gaspillage de type I dans une convention Lean axée sur la transformation pour le client. Le retour au bureau causé par une référence manquante est un gaspillage évitable de type II. Le juste-à-temps cherche à servir la quantité nécessaire au moment utile. Il ne prescrit pas un stock nul indépendamment du risque. Mesure les ruptures et la variabilité avant de réduire les réserves.

**Exemple** · Un équipement attend deux jours un emplacement ou une validation alors que le traitement actif dure vingt minutes. Sépare attentes évitables et contrôles obligatoires.

**Classe une attente de signature, un dossier refait, un déplacement inutile et un contrôle obligatoire.**

<details><summary>Correction</summary>

Attente ; défaut/reprise ; mouvement ; activité nécessaire sans valeur directe, à optimiser sans supprimer l'exigence.

</details>

**Un opérateur parcourt 80 m à vide pour chercher un chariot, déplace ensuite les dossiers sur 80 m et ressaisit leurs numéros. Distingue les gaspillages.**

<details><summary>Correction</summary>

Le déplacement humain inutile relève de Motion. Le trajet des dossiers relève de Transportation. La double saisie relève de l’excès de traitement. Trace séparément les parcours sur un plan spaghetti, mesure les fréquences et vérifie pourquoi les deux saisies existent. Une vérification indépendante exigée doit conserver sa fonction si tu modifies le flux.

</details>

## D03 · 5S, management visuel et standard work

#### Installer les 5S dans l’atelier et le dossier numérique

*CSSC · Yellow + Green · CSSC v2, ch. 5, p. 63–65*

Avant d’intervenir, chronomètre la recherche de la bonne référence et note les erreurs. Trier (Seiri, Sort) consiste à distinguer ce qui sert au poste, ce qui sert ailleurs et ce dont le statut exige une décision. Isole les éléments douteux avec un propriétaire et une date. Pour les fichiers, vérifie la conservation et le droit d’archiver avant tout retrait.

Ranger (Seiton, Straighten) donne une place à chaque moyen selon l’ordre et la fréquence d’usage. Identifie les emplacements et rends les confusions visibles. Sur un poste partagé, stabilise les raccourcis et les chemins. Nettoyer et inspecter (Seiso, Shine) révèle un marquage détérioré, un document périmé ou une anomalie. Prévois le signalement et la remise à sa place après usage.

Standardiser (Seiketsu, Standardize) fixe l’état attendu, la fréquence de vérification, le responsable et la réaction. Maintenir (Shitsuke, Sustain) fait vivre ces règles. Fais démontrer le geste à une nouvelle recrue, compare les relèves, examine la réapparition des écarts et ajuste le standard si la tâche réelle change. Vérifie le temps gagné, les erreurs et les incidents éventuels.

**Une équipe affiche la photo du poste idéal. Le mois suivant, les mêmes outils manquent. Quelle phase a été amorcée et quelle action manque ?**

<details><summary>Correction</summary>

La photo amorce la standardisation. Le maintien suppose de comprendre et corriger la récidive. Observe le retour des outils et les emprunts, donne un responsable au suivi et contrôle après plusieurs relèves si recherche et erreurs diminuent.

</details>

#### Faire durer le 5S après la première semaine

Trier consiste à séparer ce qui sert du reste et à décider du sort des articles douteux avec l’autorité compétente. Ranger rapproche les objets de leur usage et rend les absences visibles. Nettoyer sert aussi à inspecter. Standardiser fixe la disposition, les quantités et la responsabilité. Maintenir implique une routine d’observation et de correction.

Photographie la situation autorisée, précise les niveaux de réapprovisionnement, la zone de quarantaine et les règles de retour. Pour une station de préparation, mesure le temps de recherche sur plusieurs équipes et compte les erreurs de sélection. Une étagère parfaitement alignée peut rester mal organisée si deux références proches sont indiscernables.

*CSSC ch. 5*

**Le temps de recherche baisse mais les ruptures augmentent. Que revoir ?**

<details><summary>Correction</summary>

Chercher les stocks supprimés au tri, la consommation et les délais de réapprovisionnement. Réviser les niveaux autorisés et ajouter les ruptures au contrôle quotidien.

</details>

**Stabiliser le poste de travail**

Sépare ce qui sert du reste. Affecte une place, nettoie en inspectant, rends le standard visible et vérifie sa tenue. Mesure ensuite le temps de recherche sur plusieurs équipes.

1.4.5 / I.B, VI.C

5S organise le travail pour faciliter l'exécution et détecter les écarts. Sort : trier ce qui est nécessaire et traiter le surplus selon les règles. Set in order : déterminer une place, quantité et accès logique. Shine : nettoyer et inspecter pour révéler les anomalies. Standardize : définir repères, responsabilités et critères. Sustain : intégrer formation, audits et correction des écarts aux routines. Ce n'est pas un rangement ponctuel.

Le management visuel rend une situation anormale visible rapidement : emplacement vide, stock sous seuil, statut d'un équipement, attente d'autorisation. Le standard work décrit la meilleure méthode actuelle connue, avec séquence, conditions, points de qualité et réaction aux anomalies. Il est révisable après une amélioration validée. Dans un processus répétitif, il peut inclure le takt, la séquence et le stock standard ; dans un service, les décisions et interfaces.

Mesure temps de recherche, erreurs, distances et sécurité avant/après ; une belle photo n'est pas une preuve d'amélioration.

**Exemple** · Trois références visuellement proches sont rangées dans des emplacements identifiés, avec contrôle de réapprovisionnement et validation des références.

**Construis une démarche 5S pour une armoire de pièces ; comment vérifier la durabilité ?**

<details><summary>Correction</summary>

Inventaire, tri autorisé, emplacements, nettoyage/inspection, standard, propriétaire, audits ; comparer temps de recherche et erreurs sur plusieurs mois.

</details>

**Un chantier 5S libère 12 m². Un mois après, le désordre revient. Construis le contrôle.**

<details><summary>Correction</summary>

Après tri, rangement et nettoyage, fixe une photo de référence, un responsable de zone et des critères observables. Pour maintenir, vérifie à différents moments et mesure le temps de recherche ainsi que les ruptures. Un excellent score esthétique avec davantage de ruptures révèle un standard mal conçu. Traite les causes du retour des objets plutôt que leur seul déplacement.

</details>

## D04 · Processus, SIPOC, cartographie et VSM

#### Atelier SIPOC de l’entreprise au message numérique

*CSSC · Yellow + Green · CSSC ch. 8, p. 105–113*

Nomme le processus et fixe les deux frontières. Trace cinq colonnes S, I, P, O et C. Commence par quelques verbes dans Process. Liste les sorties puis ceux qui les utilisent. Remonte aux entrées puis à leurs fournisseurs. Cet ordre de construction P, O, C, I, S évite de recenser les moyens sans savoir à quoi ils servent. Un SIPOC éclaire les interfaces. Un logigramme détaillé sert ensuite à examiner chaque décision.

Au niveau d’un atelier de réparation, les exploitants et fournisseurs apportent équipements, demandes et pièces. L’atelier réceptionne, diagnostique, répare, vérifie et remet. Les équipements remis et rapports sont utilisés par les exploitants et la planification. Un même acteur peut fournir un équipement et recevoir le résultat. Cette vue aide à fixer la portée mais explique mal une erreur de synchronisation.

Pour un sous-processus fictif de HxGN EAM, le terminal fournit un message de mouvement. Le service vérifie, enregistre et accuse réception. L’écriture de stock alimente le calcul de disponibilité et le rejet motivé retourne à l’opérateur. Distingue message transformé et moyens facilitateurs, ou enablers, tels que réseau et droits. La machine peut fournir une donnée ou consommer une sortie. En atelier, déplace les étiquettes avec les experts métier puis suis une opération acceptée et une rejetée pour valider la carte avec les destinataires.

**Construis le SIPOC de l’envoi d’un compte rendu à partir d’un ordre validé. Où placer le serveur ?**

<details><summary>Correction</summary>

S, l’équipe qui valide l’ordre. I, données approuvées et destinataire. P, générer, adresser et transmettre. O, rapport transmis ou avis d’échec. C, demandeur ou gestionnaire des erreurs. Le serveur est un moyen facilitateur dans ce périmètre. S’il fournit lui-même une donnée requise, indique aussi son rôle de fournisseur. Vérifie que le destinataire peut exploiter le document.

</details>

#### Observer le flux à quatre niveaux

*CSSC · Yellow + Green · CSSC ch. 8, p. 97–104*

Un processus transforme des entrées en sorties utiles à un client. On peut le décomposer. « Préparer une intervention » contient « délivrer une pièce ». Si le problème concerne le retrait, fixe comme début la demande validée et comme fin la confirmation de remise. Observe d’abord la séquence réelle. Un magasinier vérifie la référence, réserve la quantité, prélève et fait confirmer. Note aussi le parcours d’un dossier incomplet.

Ajoute le temps de traitement de chaque tâche et les attentes, en séparant périodes creuses et pointes. Identifie ensuite les dépendances. Une commande urgente attend l’autorisation amont et une équipe aval attend cette commande. Enfin, rattache aux tâches les moyens et les affectations, y compris compétence disponible, accès, terminal partagé et décisionnaire du budget. Une accélération locale peut saturer l’équipe suivante.

Sur la carte détaillée, la validation reçue est l’événement déclencheur. Référence et quantité sont des entrées. Vérifier le stock est une tâche. « Quantité suffisante ? » est une décision avec deux issues. Oui entraîne le prélèvement, non déclenche une demande de réapprovisionnement. La sortie du magasin devient l’entrée du processus de maintenance. Distingue la règle du choix, la personne ou le logiciel qui l’applique et l’action qui en résulte.

**Deux contrôles de 4 et 7 minutes commencent ensemble après 9 minutes d’attente. La remise finale prend 2 minutes et exige les deux résultats. Quel délai annoncer ?**

<details><summary>Correction</summary>

Si deux agents disponibles travaillent en parallèle, le délai est 9 + max(4, 7) + 2 = 18 minutes. La charge active vaut 4 + 7 + 2 = 13 minutes-personnes. Un terminal unique peut imposer une séquence de 9 + 4 + 7 + 2 = 22 minutes. Une carte sans affectation peut donc sous-estimer le délai.

</details>

#### Décrire un processus automatisé à quatre niveaux

*CSSC v2, ch. 8, pp. 98–111*

Décris d’abord les étapes, puis les durées, les dépendances et enfin les ressources ou responsabilités. Dans un processus automatisé, l’événement déclenche le traitement, une tâche réalise une action et une décision sélectionne une branche. L’arrivée d’une date peut être l’événement. Créer un ordre est la tâche. Vérifier si un ordre équivalent est ouvert est une décision.

Dans un SIPOC fictif, le gestionnaire de flotte fournit l’identifiant et le calendrier. Le moteur de planification vérifie les critères puis crée un ordre ou une exception. La sortie est un ordre utilisable ou un dossier à arbitrer. Les clients sont la planification et le propriétaire du service. L’horloge, les droits et l’interface sont des moyens nécessaires. Chronomètre séparément l’attente du traitement par lot et l’exécution elle-même.

**Le traitement prend deux secondes mais ne démarre qu’une fois par nuit. Quelle mesure présenter ?**

<details><summary>Correction</summary>

Le délai entre l’événement et la mise à disposition de l’ordre. Distinguer attente de lancement, traitement et gestion des exceptions. La durée du calcul seul ne représente pas le délai utilisateur.

</details>

#### Du SIPOC à la carte des attentes

Le SIPOC délimite un processus. Commence par le client et la sortie qu’il accepte. Remonte vers les étapes majeures, leurs entrées et les fournisseurs. Pour une réparation, précise si la sortie est un équipement techniquement testé ou un équipement livré à l’utilisateur. Cette frontière change le délai annoncé.

Construis ensuite une carte en couloirs par rôle pour les responsabilités, puis une Value Stream Map pour les flux physiques et les informations qui déclenchent le travail. Observe le terrain et les files réelles. Repère les reprises, priorités manuelles et dossiers qui attendent hors système. Une procédure décrit ce qui devrait arriver. La carte actuelle décrit ce qui arrive.

Sur un même parcours, 15 minutes de diagnostic, 25 de réparation, 10 de contrôle et 250 d’attente donnent 300 minutes de traversée. Si seule la réparation répond au critère de valeur client retenu, efficacité de cycle = 25/300 = 8,33 %. Un contrôle peut rester indispensable. Trace une carte future et teste le changement sur un flux limité.

*CSSC ch. 8 · ASQ Green I.B.2 et III.A*

**La réparation passe de 25 à 20 minutes, le reste demeure stable. Quel gain sur le délai total ?**

<details><summary>Correction</summary>

Le total passe de 300 à 295 minutes. Le gain de 5/300 = 1,67 % reste faible malgré une réduction de 20 % du temps de réparation. Étudie la file dominante.

</details>

**Délimiter le processus**

Pars du résultat livré et de son destinataire, situe les grandes étapes, puis remonte aux entrées et fournisseurs. Le niveau macro ne révèle pas à lui seul la durée des files.

2.1.2 / I.B.2, II.A, III.A

Définis le processus par son début, sa fin, ses clients, sa population et ses exclusions. Le SIPOC (Suppliers, Inputs, Process, Outputs, Customers) fournit une vue macro de quelques étapes et interfaces. Une carte détaillée (flowchart) décrit séquence et décisions ; une swimlane sépare les rôles et transmissions. Observe le processus réel (as-is), exceptions incluses.

La Value Stream Map (VSM) représente flux de dossiers ou de matière et flux d'information. Elle distingue traitement, attente, stock en cours, disponibilité et déclenchement. À partir de l'état actuel, élabore un futur état faisable. Le lead time mesure le délai de bout en bout ; cycle time doit être défini (cadence ou durée de traitement), touch time désigne le temps actif. Process cycle efficiency = temps à valeur ajoutée / délai total, unités cohérentes. Les contrôles obligatoires doivent apparaître.

Little's Law : dans un système stable en moyenne, WIP = throughput × lead time, avec même périmètre et unités. Diminuer le WIP sans dégrader le débit peut diminuer le délai.

Atelier SIPOC automatisé. Pour le transfert d’une pièce, les fournisseurs sont l’atelier et le référentiel article. Les entrées sont l’identifiant, l’emplacement source et la destination. L’événement est le scan. Le processus vérifie la référence, décide si le transfert est permis, enregistre le mouvement et transmet le résultat. Les sorties sont un mouvement accepté ou une exception motivée. Les clients sont le magasin et la planification. Ajoute les moyens nécessaires, ici lecteur, réseau, droits et personne chargée des exceptions. Chronomètre séparément tâche et attente. Demande à chaque client de valider la sortie attendue avant de figer les frontières.

**Exemple** · Un ordre passe demande, validation, préparation, intervention, vérification, clôture ; 45 min actives sur 15 heures ouvrées.

**60 dossiers en cours, 12 terminés/jour : estime le délai moyen.**

<details><summary>Correction</summary>

60/12 = 5 jours selon Little, sous hypothèse de stabilité moyenne.

</details>

**Un dossier attend 90 minutes, subit 6 minutes de traitement utile, attend 20 minutes puis passe 4 minutes de contrôle obligatoire. Dresse la ligne de temps.**

<details><summary>Correction</summary>

Le délai total vaut 120 minutes. Le temps actif vaut 10 minutes. Avec la convention où seul le traitement transforme le résultat pour le client, le ratio de valeur ajoutée est 6/120 = 5 %. Les 4 minutes nécessaires restent explicites. Une VSM ajoute flux d’information, stocks et déclencheurs. Un SIPOC définit d’abord frontières, entrées et destinataires.

</details>

## D05 · VOC, VOB, VOE, CTQ et Kano

#### De l’attente implicite à l’arbre CTQ

*CSSC · Yellow + Green · CSSC ch. 9, p. 114–120*

La qualité se juge par rapport aux exigences pertinentes. L’utilisateur exprime parfois une préférence, suppose certaines fonctions acquises ou ignore une contrainte obligatoire. Note pour chacune son origine et le moyen de vérifier son respect. Dans le vocabulaire du manuel, critical to customer (CTC) correspond à ce qui compte directement pour l’utilisateur. Une caractéristique critical to quality (CTQ) peut être invisible pour lui. Quand le délai fait partie du contrat et pilote le processus, il peut relever des deux catégories.

Construis une branche par besoin prioritaire issu des entretiens ou de la sortie du SIPOC. Exemple fictif, « retrouver sans erreur l’historique de mon matériel ». Premier facteur, identité exacte. Exigence, chaque recherche testée doit ouvrir le dossier correspondant au numéro gravé. Deuxième facteur, accès rapide. Exigence, au moins 95 % des recherches du mois doivent afficher une fiche complète dans les trois secondes après validation. Compte les échecs de chargement dans le dénominateur. Confronte les seuils à la demande réelle et à la faisabilité.

Teste les exigences auprès des utilisateurs. Un indicateur très corrélé aux plaintes peut changer avec les habitudes. Vérifie aussi les conséquences d’un échec. La rareté d’une confusion entre deux actifs ne suffit pas pour l’écarter. Si plusieurs besoins entrent en conflit, explicite les contraintes avant de pondérer les préférences.

**Sur 200 recherches, 192 affichent une fiche complète en trois secondes ou moins. Deux de ces fiches concernent le mauvais matériel. Peut-on annoncer que les deux exigences sont remplies ?**

<details><summary>Correction</summary>

Le critère de vitesse seul donne 192 ÷ 200 = 96 %. Les deux erreurs suffisent à invalider la règle d’identité. Si les autres ouvertures rapides sont correctes, le taux de succès combiné est (192 − 2) ÷ 200 = 95 %. Ce résultat agrégé masquerait le défaut critique.

</details>

#### Organiser une campagne Voice of the Customer

*CSSC · Yellow + Green · CSSC ch. 6, p. 80–84*

Une chute des évaluations du magasin joue le rôle d’une alerte. Lance d’abord une enquête générale auprès des équipes de jour et de nuit, sur une période définie. Rattache chaque avis au service réellement utilisé. Pose séparément une question sur le délai et une autre sur la disponibilité. Demander si le service est « rapide et fiable » laisse deux interprétations à une seule réponse.

Pour approfondir le délai, demande « Raconte le dernier retrait qui a perturbé ton travail ». Reformule sans orienter la réponse. Distingue attente au guichet, préparation et défaut de notification. Un entretien ou un groupe de discussion révèle du vocabulaire et des mécanismes. Une enquête sur un échantillon bien construit estime une fréquence. Un essai utilisateur permet d’observer le problème en situation. Répète une mesure comparable avant, pendant et après le changement.

Les avis spontanés et réseaux sociaux sont rapides, avec un risque d’autosélection. Le téléphone mobilise des enquêteurs et le courrier entraîne des délais et des non-réponses. Un groupe en ligne limite les déplacements mais peut exclure certains usagers. Compare la composition des répondants avec celle des utilisateurs avant d’extrapoler. Les coûts relatifs de la table p. 83 dépendent du terrain.

**Une affirmation de type Likert reçoit, du désaccord maximal à l’accord maximal, 3, 5, 2, 6 et 4 réponses. Comment présenter ce résultat si la nuit est absente ?**

<details><summary>Correction</summary>

Sur 20 avis, (3 + 5) ÷ 20 = 40 % sont défavorables, 2 ÷ 20 = 10 % neutres et 10 ÷ 20 = 50 % favorables. Conserve les cinq effectifs pour montrer la polarisation. Les codes ordonnent les réponses. Les distances inégales du codage p. 84 influencent la moyenne. Limite la conclusion aux répondants et complète la collecte de nuit avant de parler de l’ensemble du service.

</details>

#### De l’entretien à l’arbre CTQ et à l’échelle de Likert

*CSSC v2, ch. 6, pp. 80–84 et ch. 9, pp. 115–119*

Commence par une question ouverte sur une situation vécue. Demande à quel moment le problème devient gênant. Reformule ensuite le besoin, fais valider le sens et choisis les caractéristiques mesurables. Un arbre CTQ descend du besoin vers les facteurs de qualité puis les exigences vérifiables. Chaque branche doit pouvoir orienter une décision.

Besoin « disposer d’un kit utilisable à la relève ». Branche ponctualité, mesurer la fraction disponible avant l’heure convenue. Branche complétude, mesurer la fraction contenant toutes les références exigées. Branche information, mesurer le délai entre changement d’état et notification. Si les trois critères sont nécessaires, compte aussi les kits satisfaisant simultanément les trois.

Pour un item de Likert, garde l’ordre et la distribution des modalités. Sur vingt réponses allant du désaccord fort à l’accord fort, les effectifs 1, 2, 4, 8 et 5 donnent 13/20 = 65 % dans les deux modalités favorables. Les positions 10 et 11 se trouvent dans la quatrième modalité. L’écart ressenti entre deux modalités n’est pas garanti constant. Distingue non-réponse et avis neutre.

**Trois critères sont réussis chacun sur 19 kits parmi 20. Combien sont entièrement conformes ?**

<details><summary>Correction</summary>

Entre 17 et 19 selon que les trois échecs concernent des kits différents ou le même. Vérifie les identifiants. Multiplier les trois taux supposerait une indépendance non établie.

</details>

#### Traduire une plainte en critère mesurable

La Voice of Customer exprime l’usage attendu. La voix du métier inclut les contraintes économiques et celle des employés décrit les difficultés d’exécution. Une plainte spontanée renseigne sur une expérience, rarement sur sa fréquence dans toute la population. Croise entretiens ouverts, observation, motifs de retour et enquête auprès des segments peu représentés.

Pour « le matériel revient trop tard », demande ce qui est empêché. Si la relève exige un équipement prêt, définis la sortie comme disponibilité vérifiée avant relève. Définis population, début, fin, exclusions, source horaire et traitement des cas non clos. Puis vérifie la cible avec le demandeur. Un minimum attendu selon Kano peut provoquer une forte insatisfaction quand il manque, sans procurer un bénéfice proportionnel au-delà.

*CSSC ch. 6 et 9 · ASQ Green II.B.2*

**L’enquête ne contient que les utilisateurs du portail. Quelle population manque ?**

<details><summary>Correction</summary>

Les agents abandonnant la demande ou utilisant un autre canal. Échantillonner aussi ces usages et comparer les motifs avant de généraliser.

</details>

**Qualifier la satisfaction**

Compare la réaction à la présence et à l’absence d’une fonction. Un besoin de base évite surtout l’insatisfaction. Une fonction attractive peut devenir attendue avec le temps.

1.1.5 · 1.2.2 / II.B

Voice of Customer (VOC) recueille besoins et attentes ; Voice of Business (VOB) concerne stratégie, coût et obligations ; Voice of Employee (VOE) les difficultés et conditions du travail. Recueille les informations par entretiens, observation, sondage ou analyse des réclamations, en évitant les questions orientées et les échantillons biaisés. Segmente les attentes si nécessaire.

Traduis une demande vague en Critical to Quality (CTQ) : besoin → facteur déterminant → exigence observable, seuil, unité, population et mesure. CTX étend la logique au coût, délai ou sécurité. Kano distingue exigences de base, attributs de performance et facteurs d'enchantement. QFD relie les attentes aux caractéristiques techniques via une matrice pondérée. Ces outils aident à arbitrer, sans remplacer la réglementation.

Valide les CTQ avec les parties concernées et traduis-les en indicateurs. Si les attentes sont contradictoires, explicite le compromis et les contraintes non négociables.

Construire la Voice of the Customer. Définis la population et les segments sous-représentés, réalise quelques entretiens ouverts et formule une question par caractéristique. Une échelle de Likert ordonne les réponses, par exemple de très insatisfait à très satisfait. Présente la distribution et la proportion de réponses défavorables. Traiter les distances entre catégories comme égales pour calculer une moyenne demande une justification. Confronte les réponses aux observations et pilote ensuite le CTQ.

**Exemple** · « Je veux mes équipements plus vite » devient « 90% des dossiers en moins de 24 h ouvrées entre réception et remise à disposition, sans baisse de conformité ».

**Traduis « données EAM fiables » en deux CTQ.**

<details><summary>Correction</summary>

Identifiants uniques vérifiés pour 99% des actifs critiques ; concordance de 98% des enregistrements de test avec les preuves dans un échantillon défini. Seuils à valider.

</details>

**Deux besoins ont des poids 5 et 3. La caractéristique A a des relations 9 et 1, B des relations 3 et 9. Établis la priorité QFD.**

<details><summary>Correction</summary>

La maison de la qualité relie les demandes client aux caractéristiques techniques. Calcule par colonne. A vaut 5×9 + 3×1 = 48. B vaut 5×3 + 3×9 = 42. Examine ensuite les incompatibilités techniques dans le toit de la matrice. Si le second besoin est obligatoire, une préférence pondérée ne l’annule pas. Un CTX peut viser le coût ou la livraison en plus de la qualité.

</details>

## D06 · Charte, sélection du projet et business case

#### Faire la différence entre le constat et le mandat

*CSSC · Green · CSSC ch. 13, p. 174–177 · approfondissement Green*

Pendant un atelier In and Out of the Box, chacun inscrit une activité, une personne ou une ressource par fiche. Regroupez d’abord les idées sans trancher. Dans la boîte, placez ce que le mandat permet de modifier. À l’extérieur, les exclusions. Sur la frontière, les éléments exigeant une autorisation ou une clarification. Pour ces derniers, nommez le décideur et fixez une date. Archivez la version approuvée avec la charte.

Applique ensuite la matrice Is / Is Not aux faits. Où observe-t-on le défaut ? Au dépôt Sud sur les envois mobiles. Où aurait-on pu l’observer avec des données comparables ? Au dépôt Nord où les contrôles ne l’ont pas détecté. Quand ? Depuis la mise à jour. Quel objet ? Les nouvelles demandes, sans écart observé sur les modifications. Note les effectifs examinés. Une zone sans données reste inconnue, même si aucune plainte n’y est enregistrée.

Au jalon Define, rapproche le problème complet, la charte, la carte du flux, la voix du client et la définition partagée de la réussite. Fais préciser le résultat attendu de Measure, les inconnues, le responsable et les moyens. Si une frontière non résolue empêche la mesure, fais lever l’obstacle avant de poursuivre cette partie du travail.

**Une mise à jour fournisseur coïncide avec l’apparition du défaut. Le contrat est hors mandat. Comment traiter cette information ?**

<details><summary>Correction</summary>

Conserve la coïncidence dans la matrice des faits et demande des journaux comparables avant et après. Le contrat reste hors de la boîte. Place la demande d’accès sur sa frontière en attendant la décision de la personne habilitée. Aucune conclusion causale ni modification du contrat ne découle du seul constat.

</details>

#### Charte · passer de la plainte au mandat vérifiable

*CSSC · Green · CSSC ch. 13, p. 166–171 et 176–177 · approfondissement Green*

Un format partagé rend les dossiers lisibles pour le comité et facilite la comparaison des demandes de moyens. Renseigne progressivement la charte pendant Define. Garde en annexe les extraits, cartes détaillées et hypothèses de calcul. Indique la version, les approbateurs et les pouvoirs effectivement délégués. Le propriétaire conserve les responsabilités que le mandat ne transfère pas.

Exemple fictif. Au dépôt Sud en avril, 24 demandes sur 120 ont dû être corrigées avant acceptation, soit 20 %. Chaque correction consomme en moyenne un quart d’heure, soit 24 × 0,25 = 6 heures par mois observé. Le problème décrit ce qui arrive. La justification économique explique pourquoi agir avant le pic de demandes et qui subit cette attente.

La cible proposée est de descendre à 10 % au plus sur les demandes de septembre sans accroître les dossiers acceptés à tort. À volume constant, 120 × 10 % = 12 retours au maximum. Douze corrections évitées libéreraient 12 × 0,25 = 3 heures. Ne comptabilise une économie de trésorerie que si une dépense diminue réellement. Confirme les définitions et la représentativité en Measure.

Ajoute les clients internes et externes concernés, les autres acteurs affectés, le sponsor, les noms et engagements de l’équipe, les événements de début et de fin, les exclusions et les dates de revue. Un Gantt de synthèse indique les échéances. Confronte les disponibilités promises aux contraintes, notamment celles de l’informatique et des achats, puis vérifie qui pourra autoriser le changement retenu.

**Le sponsor exige 40 heures économisées par mois sur les seules reprises de ce périmètre. Que corriger avant d’approuver ?**

<details><summary>Correction</summary>

Même en supprimant toutes les reprises, six heures seulement seraient récupérées dans les conditions d’avril. Présente la fourchette réaliste, fais vérifier le temps moyen et la saisonnalité. Pour élargir le périmètre, chiffre séparément la charge et les nouveaux bénéfices puis fais approuver une nouvelle version.

</details>

#### Convenir du succès avant de mesurer le gain

*CSSC · Yellow + Green · CSSC ch. 11, p. 153 et ch. 13, p. 170 · Yellow et Green*

Une équipe veut accélérer les contrôles. Le sponsor souhaite du matériel disponible à la relève. Traduire les deux attentes exige une distinction entre durée du contrôle et délai complet jusqu’à la remise en service. Une validation en attente suffit à faire échouer le besoin opérationnel malgré un contrôle rapide.

Définis le dénominateur à partir des équipements attendus à l’heure convenue, y compris ceux dont le dossier reste ouvert. Au numérateur, compte uniquement ceux remis à disposition à temps avec les preuves exigées. Ajoute un indicateur d’équilibre sur l’exhaustivité des contrôles. Documente source, heure de référence, période, traitement des données manquantes, cible et autorité d’acceptation.

**La cible fictive est de 95 % à l’heure et de 100 % de dossiers complets. Sur 200 attendus, 192 sont disponibles à temps avec dossier complet. Six sont tardifs avec dossier complet, deux restent incomplets. Le projet est-il accepté ?**

<details><summary>Correction</summary>

Le service atteint 192 ÷ 200 = 96 %. La complétude atteint seulement (192 + 6) ÷ 200 = 99 %. La seconde condition échoue. Il faut investiguer les dossiers incomplets et vérifier les preuves avant de déclarer le succès.

</details>

#### Viabilité DMAIC · reconstruire et contrôler la note

*CSSC · Yellow + Green · CSSC ch. 10, p. 132–140 · Yellow et Green*

La grille de viabilité répond à une question précise. Peut-on chercher, appliquer puis maintenir une amélioration par DMAIC ? Prépare quinze lignes et demande une preuve pour chacune. Groupe 1, mandat et moyens. Vérifie sponsor, cohérence stratégique, disponibilité des Belts et possibilité effective de déployer. Groupe 2, diagnostic. Vérifie l’accès aux données, la définition du défaut, la maîtrise de certaines entrées et l’existence d’une solution encore à découvrir.

Groupe 3, faisabilité. Le processus restera-t-il en place, peut-on l’améliorer sans refonte, terminer dans le délai indicatif de six mois et limiter les dépenses nouvelles ? Groupe 4, résultats. Documente le bénéfice client, le bénéfice pour l’organisation et le maintien de la qualité sur toute la chaîne. Vérifie par exemple qu’accélérer la clôture des ordres ne fait pas augmenter les réouvertures.

Pour chaque ligne i, attribue un poids wᵢ de 1 à 5 selon son importance et une réponse rᵢ de 1 à 5 selon la solidité de la condition favorable, de non à oui, avec 3 pour possible. Multiplie chaque paire puis additionne les produits. Divise par la somme des poids. Le manuel convertit chaque poids en wᵢ ÷ 3. Le même facteur au numérateur et au dénominateur s’annule, donc conserve les poids entiers. Une forte dépense doit détériorer la note de faible investissement.

Contrôle de la grille imprimée. En regroupant les poids initiaux des pages 135–136 par réponse de 1 à 5, on obtient 3, 13, 14, 10 et 14. La somme vaut 54. Le total pondéré vaut 3 × 1 + 13 × 2 + 14 × 3 + 10 × 4 + 14 × 5 = 181. Le quotient donne 3,35 au centième. La page 138 annonce 3,28. Les conversions des poids 3 et 2 de deux lignes y figurent comme 1,3 et 0,4 alors que 3 ÷ 3 = 1 et 2 ÷ 3 ≈ 0,67. Le classement reste inchangé.

**Pour ton propre dossier, les sommes des poids par réponse de 1 à 5 valent 4, 8, 12, 8 et 4. La note justifie-t-elle directement un DMAIC ?**

<details><summary>Correction</summary>

Total des poids = 36. Produits cumulés = 4 + 16 + 36 + 32 + 20 = 108. Score = 108 ÷ 36 = 3. Dans cette grille, sous 2 le projet est inadapté à DMAIC, de 2 à 3 inclus il faut approfondir, au-dessus de 3 il est candidat. À 3 exactement, instruis les incertitudes. Si la conception doit changer entièrement, étudie DMADV. Ces seuils décrivent cet outil de sélection.

</details>

#### Portefeuille · choisir ce qui peut réellement démarrer

*CSSC · Yellow + Green · CSSC ch. 10, p. 127–132 et 139–140 · Yellow et Green*

Au magasin, le projet A veut réduire les ruptures et B accélérer le retour des pièces. Chacun paraît réalisable. Tous deux ont besoin de la même administratrice EAM. Sur ses 40 heures hebdomadaires, 28 restent nécessaires au service et quatre sont réservées aux incidents. Il reste 40 − 28 − 4 = 8 heures. A en demande six, B cinq. Lancer les deux créerait trois heures de surcharge par semaine. Répète le calcul pour chaque compétence rare, chaque semaine critique, puis vérifie financement et disponibilité de l’encadrement.

Pour décider au niveau de l’organisation, procède en cinq temps. 1. Croise plaintes, attentes futures, rebuts, reprises et résultats financiers. 2. Décris chaque piste par le préjudice, le résultat espéré et la raison d’agir maintenant. 3. Écarte du circuit DMAIC les écarts non établis et redirige les corrections déjà connues. Une plainte isolée peut néanmoins révéler un risque grave à traiter immédiatement. 4. Fixe avant notation les critères métier, leur échelle et les contraintes éliminatoires. 5. Classe puis vérifie que la combinaison choisie tient dans les ressources disponibles.

Au niveau local, un Pareto des retours peut isoler les références responsables de nombreuses reprises. Vérifie le volume traité et la gravité avant de privilégier la catégorie la plus fréquente. Si le propriétaire du flux peut agir sans affecter une autre unité, prépare un essai local. Si la solution modifie le référentiel commun, porte la décision au comité compétent.

**A reçoit 5 pour l’impact, 2 pour le faible coût et 3 pour la disponibilité. B reçoit 3, 5 et 4. À poids égaux, quel projet engager si les autres critères sont satisfaits ? Et si l’impact compte trois fois ?**

<details><summary>Correction</summary>

Avec une note élevée toujours favorable, A totalise 5 + 2 + 3 = 10 et B totalise 3 + 5 + 4 = 12. B passe devant. En triplant l’importance de l’impact, A atteint 15 + 2 + 3 = 20 et B atteint 9 + 5 + 4 = 18. Le classement s’inverse. Documente la sensibilité et fais valider les priorités avant la décision. Même le premier du classement doit obtenir un créneau.

</details>

#### Écrire un constat puis une cible défendable

*CSSC · Yellow + Green · CSSC ch. 7, p. 92–96*

« L’équipe est lente, achetons des scanners » mélange jugement, cause et décision. Prépare une phrase qu’un lecteur extérieur peut vérifier. Où et quand l’écart a-t-il été observé ? Quelle population, quel événement, quelle référence et quel effet mesurable ? Exemple fictif, en mars au magasin Est, 48 des 400 retraits acceptés ont dépassé les 30 minutes prévues entre validation et remise, soit 12 % contre une tolérance de 5 %. Les demandeurs ont signalé 16 heures de travail perturbées. Vérifie que le seuil individuel de 30 minutes n’est pas confondu avec la durée moyenne.

Une cible reprend la même définition. Ramener d’ici fin juin la proportion mensuelle au plus à 5 % sans hausse des erreurs de remise. À volume constant, 400 × 0,05 = 20 dépassements au plus, donc 28 de moins. Borne le projet de la validation à la remise. Une anomalie de facturation sans effet sur ce délai rejoint une liste distincte. Si elle bloque la remise, documente la dépendance et fais arbitrer l’extension de périmètre, ou scope creep.

**Vérifie le cas p. 92 et 96. Pour 15 000 retours sur 108 000 colis, de combien le résultat dépasse-t-il 7 % ?**

<details><summary>Correction</summary>

15 000 ÷ 108 000 × 100 = 13,888… %, soit 13,9 % au dixième. La valeur de 13,8 % imprimée est tronquée. L’écart vaut 6,89 points de pourcentage. La référence autorise 108 000 × 0,07 = 7 560 retours, soit 7 440 de moins. Une économie annuelle de 4 × 372 000 = 1 488 000 dollars suppose quatre trimestres comparables et la disparition de tout le surcoût attribué à cet excès.

</details>

#### Fixer les frontières et tenir le jalon Define

*CSSC v2, ch. 7, pp. 92–96 et ch. 13, pp. 166–176*

Sépare l’analyse Is / Is Not de la délimitation In / Out. La première compare ce que les observations montrent et les cas voisins où le défaut est absent. La seconde précise ce que le projet est autorisé à modifier. Un phénomène observé hors périmètre reste une piste à documenter.

Pour des doublons d’ordres, observe ce qui est dupliqué, où, quand et dans quelle proportion. Sur mobile hors ligne, 12 doublons sur 200 synchronisations. Sur poste connecté, 0 sur 180. La distinction oriente l’essai. Le transport des données et la logique de rapprochement sont inclus. Le remplacement de la flotte reste exclu. Évite de confondre terminal et mode réseau dans l’interprétation.

Au jalon, le sponsor vérifie le problème chiffré, le propriétaire, le besoin client, le résultat visé, les ressources, les risques et les conditions de réouverture de la charte. Inscris les hypothèses à valider pendant Measure.

**Faut-il déjà écrire que le mobile provoque 6 % de doublons ?**

<details><summary>Correction</summary>

Le taux observé dans le sous-groupe est 12/200 = 6 %. La cause reste inconnue. Comparer les modes avec des appareils et des tâches comparables et documenter les différences de réseau.

</details>

#### Évaluer la viabilité avant de lancer un DMAIC

*CSSC v2, ch. 10, pp. 127–140, notamment 132–135*

Le manuel propose quinze critères pour comparer les projets. Regroupe-les en quatre questions. Qui soutient le projet, avec quel alignement et quelles ressources ? Le défaut est-il défini et les données accessibles ? Le périmètre restera-t-il disponible, les entrées sont-elles maîtrisables et faut-il concevoir un nouveau processus ? Quelle valeur attendent client et organisation, à quel coût et dans quel délai ? Vérifie également l’adoption probable, les conséquences en aval et si la solution est déjà évidente.

Distingue stabilité du périmètre et stabilité statistique. Un service promis à une fusion imminente risque de rendre le projet caduc. Une carte instable peut au contraire justifier une investigation. De même, la durée de six mois du modèle est un repère de sélection, pas une règle universelle d’éligibilité.

Exemple réduit avec notes favorables sur cinq et poids fixés avant notation. Impact 50 %, faisabilité 30 %, accès aux données 20 %. A reçoit 5, 2, 1, donc 2,5 + 0,6 + 0,2 = 3,3. B reçoit 3, 4, 5, donc 1,5 + 1,2 + 1 = 3,7. Avant de choisir, élimine les options incompatibles avec une contrainte obligatoire.

**Un projet obtient 4,8 mais aucun responsable ne peut modifier le processus. Que présenter au comité ?**

<details><summary>Correction</summary>

Faire lever le blocage de gouvernance ou ajourner le lancement. Un bon score agrégé peut masquer une condition indispensable. Préciser quelle délégation rendrait la décision réversible.

</details>

#### Sélectionner un projet et borner sa charte

Filtre les projets selon la nécessité, l’alignement stratégique, le propriétaire disponible, l’accès aux données et la possibilité d’agir. Compare ensuite bénéfices nets, incertitude, délai et charge. Le benchmarking interne compare des sites. Le benchmarking fonctionnel cherche un processus analogue dans un autre métier. Harmonise population, urgence, horaires et points de départ avant tout classement.

Rédige le problème sans cause supposée. Dans un dépôt fictif, 18 des 60 commandes urgentes de mai arrivent après la relève. L’objectif proposé est de passer de 30 % à 10 % avant septembre, à périmètre et critères constants, sans hausse des erreurs. Définis les limites de la commande validée à la remise, le sponsor, les exclus, les risques et les jalons. Valide la référence sur d’autres périodes.

*CSSC ch. 10 et 13 · ASQ Green II.A.3*

**Un autre site annonce 5 % mais ne compte que les commandes déjà livrées. Peut-il servir de cible ?**

<details><summary>Correction</summary>

Les commandes toujours en retard peuvent manquer au dénominateur. Reconstituer des cohortes comparables, inclure les dossiers échus non livrés et vérifier la composition des urgences.

</details>

**Fixer le mandat**

Inscris le problème mesuré, le périmètre, la cible, les responsabilités et les limites du projet. Une solution inscrite trop tôt dans la charte biaise la recherche des causes.

1.3.1–2 / II.A, II.C

Évalue un projet selon impact client, stratégie, coût, risque, données, périmètre, soutien et ressources. Évite de partir d'une solution déjà imposée. Le benchmarking interne, concurrentiel ou fonctionnel exige des conditions et définitions comparables.

La project charter contient problème, justification, périmètre et exclusions, baseline ou plan de mesure, objectif SMART, indicateur principal et indicateurs d'équilibre, ressources, équipe, calendrier, risques et sponsor. Le problème décrit l'écart, le lieu, la période et son ampleur sans présumer la cause. L'objectif fixe la cible et la date sans imposer la solution. Le business case distingue réduction de coût, capacité libérée, service et risque évité.

Un Green Belt peut diriger une amélioration locale significative. Le scope creep se gère par une décision explicite et l'approbation du sponsor. Prévois des jalons, des livrables et des critères de poursuite.

Pour tester la viabilité, distingue valeur attendue, disponibilité du sponsor, accès aux données, dépendances et taille du périmètre. Construis une matrice Is / Is Not. Si les doublons apparaissent uniquement sur les imports de nuit depuis lundi et jamais sur les saisies manuelles, ces frontières suggèrent un test sur la source et la date. Un problème trop large peut être décomposé en lots avec un responsable commun et une mesure finale transversale.

Atelier de cadrage. Dessine une boîte autour des opérations modifiables et place les dépendances hors périmètre autour de cette boîte. Pour réduire le délai d’enregistrement, inclure la saisie et le contrôle de doublons mais exclure le remplacement de tout l’ERP. Pour chaque dépendance externe, désigne un interlocuteur et une date. Au jalon Define, vérifie besoin, bénéfice, décision attendue, disponibilité des données, règles de réunion et accord du sponsor. Une charte commune facilite la comparaison des projets sans dispenser de vérifier les hypothèses locales.

**Exemple** · Au T3, 90 ordres sur 500 sont retournés pour données manquantes. Cible : 5% maximum d'ici fin T1, sans dégrader le délai ou la conformité.

**Rédige une charte pour réduire les retards de maintenance.**

<details><summary>Correction</summary>

Périmètre, baseline vérifiée, objectif sur taux de retard, sponsor et owner, exclusions, conformité comme garde-fou, calendrier DMAIC.

</details>

**« Installer un scanner avant juin » est proposé comme objectif. Réécris la charte et définis un benchmark.**

<details><summary>Correction</summary>

Précise le défaut observé, son volume, la population et les limites du processus. Exemple fictif, ramener les erreurs d’identification de 6 à 2 % des dossiers entrants avant juin sans augmenter les rejets injustifiés. Compare ensuite avec une équipe interne ou un processus analogue externe. Harmonise unité, période et mix. Le scanner reste une hypothèse à tester.

</details>

## D07 · Rôles, équipe, RACI et planification

#### Atelier Define · choisir les outils et impliquer les bonnes personnes

*CSSC · Green · CSSC ch. 13, p. 171–174 · approfondissement Green*

Avant les premiers ateliers, mets par écrit les règles d’accès aux données, de participation, de respect et d’escalade. Le responsable précise les contraintes impératives. L’équipe convient des créneaux compatibles avec les relèves, du canal de diffusion et des suppléants. Fais confirmer l’accord et attribue animation, suivi du temps et consignation. Termine chaque discussion par une décision ou une action attribuée.

Choisis l’outil d’après la question. Qui fournit quoi et pour quel client ? Construis le SIPOC. Où le dossier passe-t-il réellement ? Marche dans le flux et dessine la carte. Quelle attente consomme le délai ? Chronomètre les étapes de la chaîne de valeur. Quand l’écart apparaît-il ? Trace la série temporelle. Quels mécanismes explorer ? Utilise les pourquoi successifs et conserve les pistes à vérifier.

Sur une carte des acteurs, place le pouvoir d’intervention sur l’axe vertical et l’intérêt sur l’axe horizontal. Le sponsor puissant et très concerné participe aux arbitrages. Les achats puissants mais peu concernés reçoivent les informations nécessaires avant l’engagement. Les opérateurs intéressés et peu décisionnaires reçoivent les résultats et testent les scénarios. Le service éloigné, peu concerné et sans pouvoir direct reçoit une information légère. Revois ces positions si la solution change.

**Le pilote nécessite désormais un nouveau contrat et les achats prennent la responsabilité de sa mise en place. Quelle adaptation immédiate effectuer ?**

<details><summary>Correction</summary>

Leur intérêt augmente alors que leur pouvoir était déjà important. Associe-les aux décisions sur les délais, les clauses de recette et les risques. Révise la carte et les jalons. Informer les achats après la sélection créerait un risque de choisir une option inexécutable.

</details>

#### Équipe · qui doit être là et qui décide ?

*CSSC · Yellow + Green · CSSC ch. 11, p. 141–148 · Yellow et Green*

Un conseil de direction choisit les priorités, demande les résultats et arbitre les moyens entre projets. Le sponsor ou champion porte un dossier devant cette instance et lève les blocages. Le responsable de processus reçoit la solution et assure le suivi quotidien. Il connaît les contraintes de gestion, mais un agent qui traite les exceptions peut mieux connaître le travail réel.

Sur un projet de retours de pièces, compose le noyau permanent autour de la méthode Six Sigma, du propriétaire, d’une expertise terrain et du contrôle des coûts. Une personne peut réunir plusieurs fonctions. Prévois le technicien de nuit comme contributeur ponctuel pour observer un incident rare. Réserve un représentant des achats comme personne ressource pour accéder au contrat fournisseur. Un noyau d’environ cinq personnes avec plusieurs heures réservées chaque semaine est un repère du manuel, à ajuster aux charges réelles.

Le Black Belt peut encadrer la méthode, un Green Belt prendre en charge une étude délimitée et le Master Black Belt aider sur un problème statistique difficile. Si un chef de projet gère le calendrier et les engagements, désigne qui tranche les choix méthodologiques. Avant chaque réunion, fixe l’arbitrage attendu, le temps par point et le responsable du compte rendu. Sépare animation et prise de notes. Archive les schémas dans l’espace autorisé et fais confirmer les décisions.

**Le propriétaire du magasin refuse de libérer l’agent de nuit et propose de répondre à sa place. Comment préserver la qualité de l’étude ?**

<details><summary>Correction</summary>

Décris le risque de manquer les exceptions nocturnes. Négocie une observation courte avec remplacement ou une participation ciblée. En cas de blocage, demande au sponsor d’arbitrer la charge. Si la nuit reste inaccessible, borne le résultat aux équipes observées et signale cette limite avant tout déploiement.

</details>

#### Qui maîtrise le flux après le projet ?

*CSSC · Yellow + Green · CSSC ch. 8, p. 104–105*

Le process owner suit une sortie et sa contribution au service, même si plusieurs responsables hiérarchiques interviennent. Il vérifie la performance, fait tenir à jour la procédure, organise la formation et s’assure des moyens. Décris séparément son périmètre, ses indicateurs, ses décisions déléguées et les situations à remonter. Une personne peut rendre compte du délai sans pouvoir modifier seule le contrat du transporteur.

Avant le transfert, fais-lui expliquer le tableau de bord, retrouver un dossier anormal et déclencher la réponse prévue. Attribue une date à la prochaine revue. Si le propriétaire ne dispose d’aucun accès aux données, la désignation seule ne suffit pas.

**Le magasin respecte son délai de préparation mais le véhicule attend le transfert vers l’atelier. Qui intervient ?**

<details><summary>Correction</summary>

Le propriétaire du flux de remise examine l’interface avec les deux équipes, suit le délai de bout en bout et applique ses délégations. Si la modification du contrat dépasse son mandat, il documente l’impact et sollicite le décideur autorisé. Le chef de projet peut faciliter cette analyse pendant la transition.

</details>

#### Attribuer une mission et choisir son périmètre de révision

*CSSC · Yellow + Green · CSSC v2, ch. 2, p. 19–22 · Body of Knowledge CSSC Yellow et Green*

Un centre de maintenance doit départager une perte de pièces et des retards de livraison. Décris les conséquences pour le service, chiffre l’exposition, estime les ressources et présente les options au sponsor. Revois le classement si la demande ou le risque change. Définis ensuite les livrables et la personne qui peut accepter chacun d’eux.

Le White Belt reconnaît le vocabulaire et suit les revues. Le Yellow Belt observe les gestes, relève les défauts selon une définition partagée et sait expliquer un Pareto ou la conclusion d’un test. Le Green Belt peut structurer un projet délimité, examiner la fiabilité des mesures, choisir un test adapté et former au contrôle local. Selon le projet, il fait revoir ses hypothèses par un Black Belt.

Le Black Belt peut conduire une intervention complexe entre sites et guider la conception de l’analyse. Le Master Black Belt accompagne plusieurs responsables de projet, harmonise les pratiques et aide à résoudre des difficultés de méthode. Dans un cas réel, confirme les compétences, les délégations et la disponibilité. Une personne peut cumuler plusieurs rôles.

La note page 22 recommande les chapitres 1 à 12 pour Yellow et 1 à 25 pour Green, y compris le chapitre 4 sur l’IA. Ce dernier ne possède pas de rubrique autonome dans la liste CSSC utilisée ici. On ne peut en déduire aucun nombre de questions. Distingue l’examen standard à livre ouvert de la voie progressive par chapitres. Les conditions d’un autre organisme ou d’une certification interne ne se transfèrent pas automatiquement.

**Trois sites annoncent des taux de défaut très différents. Qui fait quoi avant de classer les sites ?**

<details><summary>Correction</summary>

Le Yellow vérifie des dossiers avec les opérateurs et relève les cas litigieux. Le Green organise une classification croisée des mêmes cas et mesure l’accord. Le Black examine les différences entre populations si le problème dépasse le site. Le Master peut harmoniser le référentiel commun. Le sponsor arbitre les ressources et le propriétaire du processus maintient le standard.

</details>

#### Faire fonctionner les réunions sans diluer les responsabilités

*CSSC v2, ch. 11, pp. 142–153*

Constitue un noyau qui suit toutes les décisions, puis prévois les spécialistes appelés pour une analyse précise et les contributeurs sollicités lors d’un essai. Rends explicite le rôle de chacun. Pour un changement d’écran, associe l’utilisateur qui subit le défaut, le propriétaire du processus, la compétence méthodologique et la personne capable de contrôler les gains.

Avant la réunion, annonce la décision, les données requises et l’autorité présente. Le facilitateur fait expliciter les désaccords. Le gardien du temps protège le créneau de décision. Le secrétaire conserve les options, preuves, réserves, action, responsable et date. À la revue suivante, demande une preuve d’exécution et vérifie l’effet.

**L’équipe décide « former les nouveaux » et clôture le point. Que manque-t-il ?**

<details><summary>Correction</summary>

Préciser la population, le responsable, le délai, la tâche à démontrer, le contrôle d’autonomie et la mesure de récidive. Un compte rendu doit permettre à une personne absente de vérifier le résultat.

</details>

#### Attribuer les rôles sans confondre niveau de Belt et autorité

*CSSC v2, ch. 2, pp. 19–21*

Dans la progression pédagogique du manuel, White introduit le vocabulaire. Yellow participe au projet et apporte la connaissance du travail. Green conduit des analyses et des améliorations délimitées. Black accompagne des problèmes plus complexes et le coaching. Master Black Belt contribue à la cohérence des méthodes et au développement des compétences. Les descriptions exactes varient selon le système de certification et l’organisation.

Dans un projet de magasin, un agent maîtrise les transactions réelles, un Green Belt structure l’essai, un spécialiste statistique vérifie le plan et le responsable du magasin accepte le processus permanent. Le sponsor débloque la disponibilité des équipes. La qualification ne confère pas d’office le droit d’autoriser une modification dans HxGN EAM.

**Un Green Belt peut-il approuver seul un nouveau seuil de stock critique ?**

<details><summary>Correction</summary>

Vérifier sa délégation, les exigences de couverture, les conséquences pour les utilisateurs et le circuit de décision. Il peut préparer la recommandation sans être l’autorité d’approbation.

</details>

#### Constituer une équipe et traiter un désaccord

Une équipe fonctionnelle connaît son atelier. Une équipe transverse suit les transferts entre métiers. Une équipe temporaire doit organiser sa dissolution et le transfert des acquis. Le sponsor débloque ressources et arbitrages, le responsable de processus accepte les résultats durables, le chef de projet organise les preuves et les spécialistes apportent les compétences. Un Belt ne détient pas automatiquement l’autorité hiérarchique.

Dans une matrice RACI, préciser qui réalise, qui rend compte du résultat, qui est consulté avant la décision et qui est informé après. Vérifier la disponibilité réelle et l’autorité de la personne responsable. À la constitution clarifier le mandat. Pendant les tensions expliciter les désaccords. Formaliser les règles communes, déléguer quand le groupe fonctionne et organiser le bilan lors de sa dissolution. Ces phases peuvent se répéter.

Pour modifier la saisie des ordres, réunir utilisateurs de jour et de nuit. Démontrer une saisie, faire reformuler la règle, consigner le choix et la date d’effet. Le sponsor reçoit l’écart au bénéfice visé, les opérateurs reçoivent le scénario et la conduite à tenir. Prévoir un canal de retour et une échéance.

*CSSC ch. 2, 8, 11 et 13 · ASQ Yellow I.D et II.B · Green II.F*

**Deux services se déclarent propriétaires du même indicateur. Comment sortir du blocage ?**

<details><summary>Correction</summary>

Définir la décision déclenchée et désigner l’autorité d’arbitrage. Distinguer celui qui produit les données de celui qui engage les ressources. Tester le dispositif avec une exception.

</details>

**Attribuer les rôles**

Pour chaque livrable, distingue réalisation, responsabilité finale, consultation en amont et information. Teste le résultat en simulant une demande de modification urgente.

1.1.6 / II.F

Le sponsor fournit autorité et ressources. Le process owner assure le fonctionnement durable après le projet. Le champion soutient la démarche. Le Green Belt anime les projets à son niveau ; le Yellow Belt contribue et collecte des données ; les experts métier et fonctions de contrôle éclairent les décisions. RACI distingue Responsible (exécute), Accountable (rend compte et décide), Consulted et Informed. Évite les responsabilités finales ambiguës.

Cartographie les parties prenantes selon impact et influence. Utilise réunions structurées, registre d'actions, décisions documentées, communication et feedback. Les phases de Tuckman (forming, storming, norming, performing, adjourning) décrivent des évolutions possibles d'équipe.

Gantt, WBS et dépendances aident à planifier ; le chemin critique détermine la durée minimale d'un réseau de tâches sous hypothèses données. Une démarche agile utilise des incréments et du feedback mais ne supprime pas les contrôles. Le sponsor valide les tollgates et les changements de portée.

Une équipe transverse réunit magasin, maintenance et finance pour résoudre un problème entre services. Une équipe autonome répartit elle-même la charge dans ses délégations. Un groupe d’amélioration continue entretient les progrès après un premier projet. Ces propriétés peuvent coexister. Prépare une communication par destinataire avec décision attendue, émetteur, canal, fréquence et confirmation de compréhension. Un rapport hebdomadaire convient au suivi, une exception urgente exige un circuit distinct.

**Exemple** · Pour modifier un workflow EAM : owner approuve, administrateur autorisé configure, utilisateurs testent, sponsor arbitre, sécurité valide les exigences concernées.

**A=3 jours, B=5 jours démarrent ensemble ; C=2 jours attend A et B. Durée minimale ?**

<details><summary>Correction</summary>

max(3,5)+2=7 jours. B-C est critique.

</details>

**Le sponsor impose sa solution, les techniciens se taisent. Comment organiser une décision exploitable ?**

<details><summary>Correction</summary>

En phase de tension ou storming, sépare le désaccord technique du conflit de rôle. Demande une génération silencieuse, puis un tour de table sans débat, une clarification et un classement individuel. Cette technique de groupe nominal rend visibles les avis minoritaires. Le facilitateur protège la méthode, le sponsor arbitre les moyens, le propriétaire du processus assurera le maintien. Documente les objections vérifiables.

</details>

## D08 · DPU, DPO, DPMO, FTY et RTY

#### Défauts, dossiers atteints et rendement réel

*CSSC · Yellow + Green · CSSC ch. 6, p. 84–87 · ASQ Quality Glossary, First pass yield*

Un dossier comporte quatre champs obligatoires. Sur 200 dossiers, 12 champs sont erronés dans 8 dossiers. Les défauts par unité, DPU, valent 12 ÷ 200 = 0,06. Le taux de dossiers défectueux vaut 8 ÷ 200 = 4 %. Le DPMO vaut 12 ÷ (200 × 4) × 1 000 000 = 15 000. Si un champ est facultatif pour certains dossiers, compte uniquement les occasions applicables. Une même erreur répétée sur un dossier ne doit pas créer des occasions fictives.

Attention au vocabulaire du manuel. La page 86 appelle FTY le rapport entre sorties acceptées et entrées avant d’isoler la reprise pour le RTY. Dans le cours, « du premier coup » suit le sens strict de first pass yield, sans reprise. Avec 100 entrées, 5 rebuts et 5 autres unités réparées, 95 sont finalement bonnes et 90 passent directement. En exercice, écris le numérateur demandé avant de choisir la formule.

Sur les trois étapes du livre, le rendement final est (95 ÷ 100) × (85 ÷ 95) × (80 ÷ 85) = 80 %. Le produit des rendements sans reprise vaut (90 ÷ 100) × (80 ÷ 95) × (65 ÷ 85) ≈ 57,96 %. Il estime le passage sans reprise. Pour une proportion exacte observée, suis les identifiants de bout en bout ou utilise à chaque étape les proportions conditionnelles parmi les unités restées sans défaut jusque-là. Les taux moyens par poste peuvent masquer les mêmes unités réparées plusieurs fois.

**Page 87, sur 643 familles, 3 abandonnent et 50 dossiers restent incomplets. Parmi les autres, 45 ont nécessité un complément. Dix lettres sont erronées. Quel rendement peut-on établir ?**

<details><summary>Correction</summary>

En supposant les groupes de départ distincts, 643 − 3 − 50 = 590 lettres partent, dont 580 correctes, soit 580 ÷ 643 ≈ 90,20 % de sorties conformes. La première étape réussit directement pour 590 − 45 = 545 familles. Le produit des rendements locaux vaut (545 ÷ 643) × 1 × (580 ÷ 590) ≈ 83,32 %. Si les dix lettres erronées touchent uniquement des dossiers sans reprise antérieure, 535 familles passent directement. Si elles touchent uniquement les 45 repris, le total reste 545. Sans appariement, l’effectif exact est inconnu.

</details>

#### Relire le rendement du premier chapitre avec deux dénominateurs

*CSSC v2, ch. 1, pp. 5–7*

Une opportunité est une occasion définie de manquer une exigence. Une unité peut comporter plusieurs opportunités. Pour un contrôle binaire par opportunité, le complément du taux de défauts par opportunité donne le taux d’opportunités conformes. Un client qui exige une unité entièrement correcte s’intéresse quant à lui à la proportion d’unités sans défaut.

Sur 100 kits, chaque kit subit quatre vérifications différentes. Huit vérifications échouent sur quatre kits. Rendement des opportunités = (400−8)/400 = 98 %. Rendement des kits au premier passage = (100−4)/100 = 96 %. Le niveau sigma calculé à partir du premier indicateur doit conserver cette définition. Les coûts, la gravité et les effets sur le service exigent une analyse séparée.

**Les huit échecs sont maintenant répartis sur huit kits. Quel résultat change ?**

<details><summary>Correction</summary>

Le rendement par opportunité reste 98 %. Celui des kits tombe à 92 %. Le même DPMO peut donc accompagner un nombre différent de reprises.

</details>

#### Passer du défaut à la probabilité de traverser sans reprise

Une unité peut porter plusieurs défauts. Sur 200 ordres comportant chacun quatre contrôles applicables, 12 défauts touchent 9 ordres. DPU = 12/200 = 0,06. DPO = 12/(200 × 4) = 0,015. DPMO = 0,015 × 1 000 000 = 15 000. La fraction d’ordres défectueux vaut 9/200 = 4,5 %. Le rendement à la première vérification est 191/200 = 95,5 % si ces neuf ordres échouent au premier passage.

Pour deux étapes, 190 ordres sur 200 passent la première sans reprise. Parmi ces 190, 171 passent la deuxième sans reprise. Le rendement cumulé vaut (190/200) × (171/190) = 171/200 = 85,5 %. Les dénominateurs suivent ici la cohorte restée sans défaut. Ne mélange pas les ordres réparés avec les premiers passages.

*CSSC ch. 6*

**Peut-on faire baisser le DPMO en ajoutant des contrôles sans rapport avec le besoin ?**

<details><summary>Correction</summary>

Le dénominateur augmenterait artificiellement. Figer les opportunités pertinentes et applicables avant la comparaison. Si leur nombre varie par unité, sommer les opportunités réellement exposées.

</details>

**Rendement cumulé sans reprise**

Suis la même cohorte et multiplie les probabilités conditionnelles de passage du premier coup. Un contrôle final parfait peut cacher un atelier saturé de reprises.

1.2.5 / II.E

Un défaut est une non-conformité ; une unité défectueuse possède au moins un défaut et peut en avoir plusieurs. Définis les opportunités réellement pertinentes et comparables. DPU = défauts/unités ; DPO = défauts/opportunités totales ; DPMO = DPO × 1 000 000. Le taux d'unités défectueuses utilise les unités non conformes. FTY (first time yield) mesure le passage correct du premier coup, sans retouche. RTY (rolled throughput yield) est le produit des rendements conditionnels de chaque étape d'un parcours cohérent. Un rendement final élevé peut masquer des reprises.

Le niveau sigma standardise la performance. La convention Six Sigma de long terme avec décalage 1,5 sigma associe environ 3,4 DPMO à six sigma ; sans ce décalage, le résultat théorique d'une normale centrée à ±6 sigma diffère. Ne confonds pas convention et risque réel.

Compare des périodes de même périmètre, documente les changements de mix et protège les indicateurs d'équilibre.

**Exemple** · 200 dossiers, 4 opportunités chacun, 24 défauts sur 18 dossiers : DPU=0,12 ; DPMO=30 000 ; unités défectueuses=9%. Trois étapes à 95%,90%,98% donnent RTY≈83,79%.

**500 unités, 3 opportunités chacune, 30 défauts sur 25 unités : calcule DPU, DPMO et taux défectueux.**

<details><summary>Correction</summary>

0,06 ; 20 000 ; 5%.

</details>

**Sur 100 dossiers, 90 passent A du premier coup. Parmi ces 90, 81 passent B sans reprise. Douze défauts sont relevés sur dix dossiers avec quatre opportunités chacun. Calcule les indicateurs.**

<details><summary>Correction</summary>

FTY de A = 90 %. Le rendement conditionnel de B sur ce flux est 81/90 = 90 %. Le rendement cumulé sans reprise vaut 81 %. DPU = 12/100 = 0,12. DPMO = 12/400 × 10⁶ = 30 000. La proportion de dossiers défectueux vaut 10 %. Distingue événements et dossiers touchés.

</details>

## D09 · COPQ, Pareto et bénéfices financiers

#### Green · Calcul économique complet d’une solution

*CSSC · Green · CSSC v2, ch. 16, p. 218–220*

Compare à la situation sans changement. Recense acquisition, configuration, formation, interruption et support. Pour une vente supplémentaire, déduis aussi les dépenses associées. Distingue encaissements, dépenses évitées, capacité libérée et effets difficiles à monétiser. Demande à la finance de confirmer dates, taux et scénario de référence.

Avec une mise initiale de 50 000 et des bénéfices annuels constants de 15 000 pour 2 000 de charges, le flux net vaut 13 000. Le délai simple de récupération est 50 000 / 13 000 = 3,84615 ans, soit 3,85 au centième et 3,84 par troncature comme page 219. Cette fraction d’année suppose des flux répartis régulièrement. Avec seulement des versements en fin d’année, le cumul devient positif à la fin de la quatrième. Si le net annuel est nul ou négatif, cette formule ne fournit pas de délai positif.

La valeur actuelle nette (VAN, NPV) additionne les flux nets futurs ramenés à aujourd’hui et retranche la mise initiale une seule fois. Pour l’année t, multiplie le flux par 1 / (1 + i)ᵗ, où i est le taux par période. Page 220, à 5 %, calcule 13 000 / 1,05 ≈ 12 380,95, puis 28 000 / 1,05² ≈ 25 396,83 et 43 000 / 1,05³ ≈ 37 145,02. En conservant les décimales jusqu’à la fin, retranche 40 000 pour obtenir 34 922,79. La somme des montants déjà arrondis donne un centime de plus.

**Si le dernier encaissement net de 43 000 disparaît, le projet reste-t-il créateur de valeur au même taux ?**

<details><summary>Correction</summary>

La VAN vaut −40 000 + 13 000 / 1,05 + 28 000 / 1,05² ≈ −2 222,22. La dernière année détermine ici le signe de la décision. Vérifie la durée réelle du bénéfice et sépare les engagements incontournables des gains incertains.

</details>

#### Piloter les coûts de qualité sans affaiblir les contrôles

*CSSC · Yellow + Green · CSSC ch. 9, p. 120–126 · ASQ, Cost of Quality, Internal failure costs*

Classe la dépense selon sa finalité et la frontière de livraison. Concevoir une règle qui empêche un doublon relève de la prévention. Vérifier la conformité d’un lot relève de l’évaluation, ou appraisal. Réparer une erreur trouvée avant remise est une défaillance interne. Traiter le retour d’un client après remise est une défaillance externe. La formulation de la page 121 sur la livraison est ambiguë. Utilise le moment de détection défini par l’ASQ pour distinguer ces deux dernières catégories.

Sur un mois, la formation coûte 600 €, les contrôles 300 €, les reprises internes 20 × 15 minutes à 40 €/h et les retours 2 × 150 €. Les reprises représentent 300 minutes ÷ 60 = 5 heures, soit 200 €. Le coût de non-qualité CoPQ vaut 200 + 300 = 500 €. Le coût total CoQ vaut 600 + 300 + 500 = 1 400 €. Avec des ventes de 20 000 €, CoQ ÷ ventes = 7 %. Les fourchettes de la page 124 sont illustratives. On ne peut pas déduire un niveau sigma de ce seul rapport.

Repère les coûts cachés, notamment replanification, capacité perdue et fidélité affectée. Sépare les pertes constatées des ventes hypothétiques. Une reprise déjà valorisée en heures ne crée pas une seconde dépense de salaire identique. Un gain de temps n’allège la trésorerie que si une dépense disparaît réellement. Compare à volume identique et vérifie avec la finance.

**Un contrôle intégré coûte 120 € par mois et éviterait 180 € de retours mensuels. Son installation coûte 600 €. Quel délai de récupération prévoir ?**

<details><summary>Correction</summary>

À gains immédiats constants, 180 − 120 = 60 € nets par mois. Le délai simple est 600 ÷ 60 = 10 mois. Avec seulement 90 € de retours évités, le solde devient négatif. Vérifie le coût réel et les défauts après livraison durant le pilote. Conserve les vérifications obligatoires et assure la continuité de la détection avant de retirer une activité redondante.

</details>

#### Reconstruire un Pareto et contrôler la courbe

*CSSC · Yellow + Green · CSSC ch. 6, p. 74–80 · ASQ, Pareto Chart, procédure, étape 9*

Une centaine d’ordres sont retournés au préparateur. Attribue à chaque retour un motif principal selon une règle commune. Si tu acceptes plusieurs motifs, change le dénominateur et annonce que tu analyses les mentions. Le classement initial est un choix de mesure. Le motif dominant en nombre peut peser peu en coût ou en délai.

Dans un tableur, associe à chaque étiquette de la colonne A son effectif en B. Trie les deux colonnes ensemble par effectif décroissant. Ici, 50 références manquantes, 30 erreurs de site, 15 pièces indisponibles et 5 autorisations absentes. Pour les lignes 2 à 5, écris =B2/SOMME($B$2:$B$5) en C2 et =SOMME($C$2:C2) en D2. Recopie jusqu’en ligne 5. Les signes $ fixent les bornes du total et le début du cumul. Les parts individuelles valent 50, 30, 15 et 5 %. Les cumuls valent 50, 80, 95 et 100 %.

Trace les barres de B et relie les points de D sur une échelle secondaire de 0 à 100 %. La tendance suggérée p. 78 ajuste une droite ou une fonction aux barres. Elle ne donne pas les parts cumulées. Dans l’exemple p. 75–77, les trois premiers motifs représentent précisément 41 472 ÷ 50 123 ≈ 82,74 %. La règle des quelques causes dominantes sert à explorer. Il faut encore vérifier leurs mécanismes et examiner toute défaillance grave.

**Les coûts par retour sont respectivement de 2, 4, 20 et 5 €. Quel problème présenter en premier si la priorité est la perte économique totale ?**

<details><summary>Correction</summary>

Les produits effectif × coût valent respectivement 100, 120, 300 et 25 €. Le total est de 545 €. Les pièces indisponibles représentent 300 ÷ 545 ≈ 55,05 % du coût pour 15 % du volume. Commence l’enquête par cette catégorie, puis évalue la part évitable et le prix de la solution.

</details>

#### Reconstruire le coût de la qualité sans compter deux fois

*CSSC v2, ch. 9, pp. 120–126*

La prévention réduit le risque d’introduire un défaut. L’évaluation vérifie la conformité. Une défaillance interne est détectée avant la remise, une défaillance externe après. Fixe la frontière de livraison avant de classer. Les coûts d’une activité préventive et d’une reprise doivent être enregistrés séparément, même quand la même personne les réalise.

Sur un mois, la formation coûte 600 CHF, les vérifications planifiées 900, les reprises avant remise 1 200 et les retours après remise 1 800. En retenant la convention COPQ = défaillances internes + externes, COPQ = 3 000. Coût total de qualité = 600 + 900 + 3 000 = 4 500 CHF. Documente la convention si ton organisation inclut les pertes d’opportunité.

**Une modification augmente la prévention de 400 CHF et réduit les deux catégories de défaillance de 20 %. Quel gain net à volume constant ?**

<details><summary>Correction</summary>

Les défaillances diminuent de 0,20 × 3 000 = 600 CHF. Le coût total devient 4 500 − 600 + 400 = 4 300 CHF. Le gain net est 200 CHF, sous réserve de confirmer les montants réellement évités.

</details>

#### Utiliser les outils qualité dans un ordre utile

Une feuille de relevé fixe les catégories. Un Pareto classe les contributions. Un diagramme causes-effets structure les hypothèses. Un histogramme décrit une distribution. Un nuage de points explore une association. Une carte de contrôle conserve la chronologie. La stratification sépare les populations. Certaines listes incluent plutôt un logigramme. Identifie la fonction de l’outil demandé.

Dans un tableur, classe 18 erreurs d’adresse, 9 erreurs de quantité et 3 oublis par ordre décroissant. Total 30. Divise la somme depuis la première ligne jusqu’à la ligne courante par le total fixe. La courbe cumulée passe par 60 %, 90 % et 100 %. Trace les effectifs en colonnes et le cumul sur une échelle de 0 à 100 %. Conserve les catégories initiales pour vérifier le codage.

*CSSC ch. 6 et 9 · ASQ Yellow I.E.1*

**Une erreur d’adresse coûte 2 CHF et une erreur de quantité 20 CHF. Le premier poste à traiter est-il évident ?**

<details><summary>Correction</summary>

Les coûts sont 36 et 180 CHF. Complète le calcul pour les oublis et examine la gravité avant de décider. Les classements par fréquence et par impact peuvent diverger.

</details>

**Coût des défaillances**

Identifie les ressources consommées par les anomalies internes et externes, fixe les conventions de coût et supprime les doubles comptes. Le temps récupérable et les économies de trésorerie doivent rester distincts.

1.2.3–4 · 1.3.3 / II.E

Le coût de la qualité comprend prévention, évaluation (appraisal), défaillances internes et externes. Le COPQ se limite souvent aux défaillances, selon la convention : reprises, rebuts, garanties, retours, service perdu. Quantifie le temps et la capacité sans double comptage.

Un Pareto classe les catégories par importance décroissante et présente le cumul. 80/20 est une heuristique, pas une loi. Choisis la métrique selon l'objectif : fréquence, coût, délai ou risque. Un défaut rare mais critique doit être maîtrisé même s'il est peu visible dans un Pareto des fréquences. Stratifie par site, famille, période et mix.

Les bénéfices comparent le scénario amélioré à la baseline ajustée au volume, incluent mise en œuvre et coûts récurrents, et distinguent économies de trésorerie et capacité libérée. Payback = investissement / économies annuelles nettes constantes ; NPV actualise les flux. La finance valide les hypothèses et résultats.

Construis un Pareto au tableur. Colonne A, saisis les causes mutuellement exclusives. En B, saisis les effectifs puis trie les lignes par B décroissant. Pour trois causes aux lignes 2 à 4, saisis =SUM($B$2:B2)/SUM($B$2:$B$4) en C2 et recopie vers le bas. SUM devient SOMME en français. Superpose une courbe des pourcentages cumulés sur un axe de 0 à 100 % aux barres des effectifs. Vérifie que le dernier point atteint 100 %. Un Pareto ne prouve pas une causalité et ne garantit pas un partage 80/20.

Le coût de la qualité regroupe prévention, évaluation et défaillances internes ou externes selon le modèle PAF. Avec 500 de formation préventive, 300 de vérification, 400 de reprises internes et 200 de retours clients dans la même période, le total vaut 1 400. La convention limitant le COPQ aux défaillances donne 600. Une dépense préventive supplémentaire de 100 qui évite réellement 180 de reprises réduit le total de 80. Précise la convention avant de comparer des tableaux de bord.

**Exemple** · 1 200 reprises/an × 15 min × 50 CHF/h = 15 000 CHF de capacité mobilisée, pas nécessairement d'économies cash.

**Défauts 40,30,20,10 ; coûts unitaires 1,2,20,5. Quel Pareto de coût ?**

<details><summary>Correction</summary>

Coûts 40,60,400,50 : troisième catégorie domine. Les deux premières représentent 70% des fréquences.

</details>

**Trois causes entraînent respectivement 60, 30 et 10 reprises à 2, 8 et 50 € pièce. Quel Pareto présenter ?**

<details><summary>Correction</summary>

Présente les deux. La fréquence place la première cause en tête. Le coût donne 120, 240 et 500 €, soit 860 €. La troisième cause représente 58,1 % du coût. Vérifie la part réellement évitable. Les défaillances avant livraison sont internes, celles découvertes par le client externes. Prévention et évaluation complètent le coût de la qualité.

</details>

## D10 · Takt, débit, capacité et contraintes

#### Calculer le rythme demandé et localiser la contrainte

Le takt exprime le temps disponible par demande. Avec 420 minutes nettes et 70 kits requis, takt = 420/70 = 6 minutes par kit. Des postes en série de 4, 7 et 5 minutes à une seule ressource chacun peuvent traiter au maximum 105, 60 et 84 kits par période à régime établi. Le débit est limité à 60, avant aléas et pertes de démarrage.

Réduire le premier poste à trois minutes ne lève pas la contrainte. Cherche une tâche transférable du poste de sept minutes vers celui de quatre. Un transfert d’une minute donnerait 5, 6, 5. La capacité nominale devient 70 mais la contrainte n’a aucune marge. Vérifie qualification, variabilité et disponibilité.

*CSSC ch. 5 et 8*

**Quel encours moyen correspond à un débit moyen stable de 10 kits par heure et deux heures de traversée ?**

<details><summary>Correction</summary>

Loi de Little, encours moyen = débit × durée moyenne = 10 × 2 = 20 kits. Employer les mêmes frontières et une période représentative sans accumulation persistante.

</details>

**Rythme requis**

Divise le temps disponible par le nombre d’unités demandées sur le même horizon. Le temps de cycle observé sert ensuite à tester si le poste peut tenir cette cadence.

1.2.1 / I.B, V.C

Takt time = temps net disponible / demande sur la même période. Il indique le rythme nécessaire, pas le temps réel d'une opération. Le débit mesure les unités conformes par période. La capacité effective tient compte de disponibilité, mix, interruptions et compétences. Compare les ressources au takt et identifie le goulot.

Le WIP absorbe parfois la variabilité mais augmente souvent les délais. Un système proche de saturation avec des arrivées variables peut développer de longues files. Le pull, le lissage (heijunka), la réduction des lots et FIFO améliorent le flux si les contraintes sont comprises. JIT n'implique pas zéro stock de pièces critiques : le niveau de réserve dépend de la fiabilité et des conséquences.

Mesure ensemble délai de bout en bout, débit, défauts, charge et disponibilité. Préserve les ressources nécessaires aux vérifications autorisées et au service de secours. Une optimisation locale n'est utile que si elle contribue au résultat global.

**Exemple** · 420 min nettes/jour ; demande 60 dossiers : takt 7 min. Une étape dure 9 min avec une seule ressource : goulot potentiel.

**360 min/jour, demande 45 unités, étape séquentielle 10 min : takt et capacité ?**

<details><summary>Correction</summary>

Takt=8 min ; capacité théorique=36 unités/jour avant pertes. Écart de capacité.

</details>

**Sur 420 minutes disponibles, 140 demandes arrivent. Deux postes en série prennent 2 et 3,5 minutes par dossier. Localise le problème.**

<details><summary>Correction</summary>

Le takt est de 3 minutes par demande. Le second poste plafonne à 120 dossiers par période sans perte. Il manque 20 dossiers de capacité. Redistribuer 0,5 minute transférable vers le premier donnerait 2,5 et 3 minutes. Cela laisse peu de marge pour la variabilité. Vérifie la durée réelle, les ressources et la file après essai.

</details>

## D11 · Les sept outils de management et la facilitation d'équipe

#### Choisir parmi les sept outils de management

Face à cinquante commentaires libres, regroupe les idées par affinité sans imposer les catégories. Un diagramme de relations propose des influences entre groupes. Un arbre décline un objectif en moyens. Une matrice relie moyens et besoins. Une matrice de priorisation compare les options selon des critères explicites. Le PDPC anticipe ce qui pourrait échouer dans chaque branche et prépare des réponses. Le diagramme fléché représente l’ordre et la durée des activités.

Pour un kiosque EAM, les commentaires font apparaître les gants, les identifiants et la file. L’arbre décompose « réduire la file » en réduire les reprises et mieux répartir les arrivées. Le PDPC prévoit une panne réseau et une méthode autorisée de reprise. Le réseau d’activités place la vérification des interfaces avant le déploiement.

*ASQ Green II.D*

**Une flèche dans le diagramme des relations prouve-t-elle une cause ?**

<details><summary>Correction</summary>

Elle formule une hypothèse. Comparer les transactions avec et sans l’exposition dans des conditions comparables ou organiser un essai.

</details>

**Anticiper les obstacles**

Décompose le plan, imagine les causes d’échec et prépare une réponse pour chaque branche critique. Vérifie ensuite la faisabilité et le propriétaire des parades.

— / II.D, II.F

Les outils de management structurent un problème complexe avant qu'il devienne quantifiable. Un diagramme d'affinités regroupe des idées par thèmes sans imposer de catégories dès le départ. Un diagramme de relations (interrelationship digraph) représente les influences supposées entre facteurs et aide à repérer ceux qui ont beaucoup de conséquences. Un arbre décompose un objectif en moyens et actions. Une matrice représente les liens entre deux ensembles (besoins et caractéristiques, causes et CTQ) ; une matrice de priorisation compare des alternatives selon critères. Un PDPC (process decision program chart) explore ce qui pourrait échouer dans un plan et prévoit des contre-mesures. Un réseau d'activités représente dépendances et délais ; un SWOT distingue forces/faiblesses internes et opportunités/menaces externes.

En réunion, le brainstorming génère des idées sans jugement immédiat. La nominal group technique fait réfléchir individuellement, partager à tour de rôle, clarifier puis classer ; le multivoting réduit une longue liste à quelques priorités. Un vote sélectionne des pistes, ne démontre pas une cause. Le facilitateur veille aux voix moins représentées, demande des preuves, limite domination, groupthink et digressions. Les communications descendantes transmettent décisions ; ascendantes remontent alertes et feedback ; horizontales coordonnent interfaces.

**Exemple** · Une équipe veut digitaliser une procédure. Affinités pour regrouper besoins ; arbre pour décomposer objectifs ; PDPC pour anticiper panne réseau et erreurs ; matrice pour comparer options ; réseau pour planifier tests et formation.

**Quel outil utiliser pour anticiper les défaillances d'un plan de migration et préparer les réponses ?**

<details><summary>Correction</summary>

PDPC, complété par un registre de risques et des tests selon criticité.

</details>

**Choisis un outil pour chaque étape d’une réunion réunissant 60 idées, des influences croisées et des risques de mise en œuvre.**

<details><summary>Correction</summary>

Regroupe d’abord par affinité. Un diagramme des relations repère les influences supposées. Un arbre décompose l’objectif en moyens. Une matrice montre les liens entre deux ensembles, une grille de priorité compare des choix. Un PDPC anticipe ce qui pourrait échouer et les parades. Un réseau ordonne les dépendances. Ajoute SWOT pour séparer forces et faiblesses internes des opportunités et menaces externes.

</details>

## D12 · PERT, chemin critique, risques et dossier de projet

#### Revue de jalon · arbitrer une dépense et une échéance

*CSSC · Yellow + Green · CSSC ch. 11, p. 151–153 · Yellow et Green*

Au début de Measure, fixe des points internes pour valider les définitions, tester l’extraction puis rapprocher l’échantillon des dossiers sources. Le jalon avec le sponsor porte sur la décision de poursuivre. Présente la référence, les écarts, l’effet sur le calendrier et les risques. Fais consigner décision, réserves, responsable de chaque action et date de levée.

Fixe avec la finance ce que couvre le budget. Une enveloppe de trésorerie limite les paiements supplémentaires. Une enveloppe en coût complet intègre aussi les moyens internes valorisés. Partage les tarifs agrégés autorisés pour protéger les informations individuelles. Compare des montants de même périmètre sur la même durée et vérifie que les engagements ne sont pas déjà inclus dans les dépenses constatées.

**L’équipe dispose de 4 000 CHF de paiements supplémentaires. Elle a payé 1 800 CHF, engagé 1 000 CHF non payés et prévoit encore 900 CHF non engagés. Un expert interne consacre 20 heures valorisées 80 CHF/h sans paiement supplémentaire. Quelle décision présenter ?**

<details><summary>Correction</summary>

Prévision de trésorerie = 1 800 + 1 000 + 900 = 3 700 CHF. La marge est de 300 CHF. Le coût interne vaut 20 × 80 = 1 600 CHF. Le coût complet attendu atteint 5 300 CHF. La contrainte de trésorerie tient. Une enveloppe de coût complet de 4 000 CHF imposerait en revanche un arbitrage sur 1 300 CHF. Vérifie aussi que le travail de l’expert est autorisé.

</details>

#### Calendrier · passer des phases au chemin critique

*CSSC · Yellow + Green · CSSC ch. 11, p. 148–152 · Yellow et Green · calcul arrière en complément*

Un Gantt situe les tâches sur un calendrier. Dans le schéma p. 149, Define occupe les semaines 1 à 3 et Measure les semaines 2 à 6. Leurs durées de trois et cinq semaines couvrent six semaines distinctes, car deux sont communes. Préparer l’extraction pendant la rédaction de la charte peut être utile. Verrouiller le calcul d’un taux alors que la population reste contestée serait prématuré.

Passe ensuite à un réseau. Dans un exemple fictif, constituer l’équipe A prend trois jours. Après A, configurer B prend six jours et rédiger le protocole C quatre. La recette D dure deux jours après B et C. En partant du temps zéro, A finit à 3, B à 3 + 6 = 9, C à 3 + 4 = 7. D attend la plus tardive des deux fins, commence à 9 et finit à 11. Le chemin A, B, D pilote la date finale.

En revenant depuis la fin à 11, D doit commencer à 11 − 2 = 9. B doit commencer au plus tard à 9 − 6 = 3 et C à 9 − 4 = 5. A doit libérer les deux branches au plus tard à la première des dates 3 et 5, donc commencer à 0. La marge totale de C vaut 5 − 3 = 2 jours. La marge de A, B et D vaut zéro. Dans un réseau plus riche, raisonne toujours sur les dépendances complètes.

**C prend deux jours supplémentaires. Peut-on conclure que la situation du projet est inchangée ?**

<details><summary>Correction</summary>

La durée finale reste 3 + max(6, 6) + 2 = 11 jours si les moyens sont disponibles. Les deux branches sont désormais critiques. Un jour de retard supplémentaire sur l’une ou l’autre repoussera la fin à 12. Mets à jour le réseau et avertis le sponsor si la marge de sécurité prévue a disparu.

</details>

#### Piloter calendrier, dépenses et modifications

Décompose le livrable en lots vérifiables. Utilise le réseau des dépendances pour calculer les dates au plus tôt et au plus tard. Le Gantt communique le calendrier. Un jalon constate une décision sans durée propre. Vérifie ensuite les ressources, car deux tâches techniquement parallèles exigent parfois le même spécialiste.

Un cadrage dure deux jours. La configuration prend cinq jours et la formation préparatoire trois jours en parallèle après cadrage. La recette prend deux jours après les deux branches. Durée minimale = 2 + max(5,3) + 2 = 9 jours. La branche courte dispose de deux jours de marge si les ressources sont disponibles. Avec un unique intervenant à temps plein pour les deux branches, il faut 12 jours.

Versionne charte, dictionnaire des données, décisions, responsabilités, budget initial et prévision à terminaison. Pour chaque changement, chiffre le coût, le risque et le retard avant arbitrage. Conserve une référence initiale pour mesurer la dérive. Un registre des risques inclut signe précurseur, propriétaire, réponse et risque résiduel.

*CSSC ch. 11 · ASQ Green II.C.6–8*

**La recette commence à la date prévue mais exclut le test hors ligne. Le jalon est-il acquis ?**

<details><summary>Correction</summary>

Seulement si les critères approuvés sont réellement satisfaits ou si une modification explicite et recevable a été autorisée. Une date seule ne suffit pas pour accepter le livrable.

</details>

**Dépendances du calendrier**

Calcule les dates au plus tôt en avançant puis au plus tard en reculant. Une marge nulle signale une activité critique sous les hypothèses du réseau et des ressources.

1.3.1 / II.C

Un WBS décompose le travail en livrables et lots gérables. Le Gantt représente durée et calendrier ; le réseau d'activités représente dépendances. Pour le CPM, calcule dates au plus tôt par parcours avant, au plus tard par parcours arrière, puis marge totale (date tardive−date précoce). Le chemin critique a une marge nulle selon le réseau et fixe la durée minimale sous hypothèses ; les contraintes de ressources peuvent changer le calendrier réel. PERT utilise trois estimations : optimiste a, la plus probable m, pessimiste b. Durée attendue ≈(a+4m+b)/6 et variance ≈[(b−a)/6]², dans la convention classique. Ces estimations ne sont pas des garanties.

Un registre de risques de projet identifie événement, cause, conséquence sur objectif, échéance, coût, personnes ou continuité, probabilité, gravité, réponse et propriétaire. Sépare les risques du projet des risques du processus amélioré. Une revue de phase examine critères, résultats, ressources, obstacles, décisions et actions. Utilise un storyboard avec charte, données, analyses, décisions et preuves ; conserve la traçabilité des versions et accords. La clôture compare les résultats à la charte, transfère les contrôles, documente les leçons et partage les améliorations pertinentes.

Budget et chemin critique. Deux spécialistes affectés chacun 30 heures à 70 CHF/h consomment 2×30×70 = 4 200 CHF de capacité valorisée. Ajoute 800 CHF de dépenses externes et distingue les 5 000 CHF de ressources des seuls décaissements supplémentaires. Pour le jalon, présente travaux terminés, écart prévisible à terminaison et décision attendue. L’approbation du budget ne rend pas deux activités simultanées si elles dépendent du même expert.

**Exemple** · Un pilote de deux semaines dépend de la validation des exigences et d'un environnement de test. L'absence de disponibilité d'un spécialiste est un risque de calendrier et de qualité. Prévois une réponse et une date d'escalade.

**PERT : a=2 jours, m=5, b=14. Durée attendue et variance ?**

<details><summary>Correction</summary>

(2+20+14)/6=6 jours ; variance=(12/6)²=4 jours².

</details>

**A dure 3 jours. B et C suivent A en parallèle pendant 6 et 4 jours. D dure 2 jours après les deux. Détermine le chemin critique.**

<details><summary>Correction</summary>

A finit à 3. B finit à 9 et C à 7. D commence à 9 et finit à 11. Le chemin A-B-D est critique. C dispose de deux jours de marge totale si les ressources sont disponibles. La WBS décompose les livrables, le réseau donne les dépendances et le Gantt les situe dans le calendrier.

</details>

## D13 · De Shewhart à Six Sigma, choisir une méthode

#### Du parcours usager au logiciel livré

*CSSC · Yellow + Green · CSSC v2, ch. 3, p. 28–30 · Scrum Guide 2020, Scrum Events*

En Customer Experience Management, remonte de la promesse vers les fonctions invisibles. Un usager attend une confirmation de retrait. Son témoignage oriente vers la relève du guichet. Mesure ensuite si la disponibilité du personnel formé coïncide avec les confirmations tardives. Un service support peut agir sur le parcours même sans rencontrer directement l’usager.

Réunis en JumpStart les personnes qui voient les exceptions et produis en une séance des hypothèses et des solutions. Une modification de libellé réversible peut faire l’objet d’un essai limité. Changer les droits d’accès ou supprimer une preuve obligatoire exige des validations distinctes. Tranche selon la conséquence d’une erreur et la possibilité de retour en arrière.

Le chapitre décrit préparation, développement itératif et mise en service. Pour employer Scrum avec précision, distingue le Sprint du projet entier. Le Scrum Guide limite le Sprint à un mois ou moins. À la planification, organise le travail vers un objectif. Les développeurs inspectent leur progression au Daily Scrum de quinze minutes. Un incrément utilisable doit satisfaire la Definition of Done. La revue examine le produit avec les parties prenantes. La rétrospective porte sur la manière de travailler. Ces événements peuvent se répéter pendant des mois.

**L’équipe décide de vérifier la qualité seulement après le dernier Sprint. Quel risque et quelle correction ?**

<details><summary>Correction</summary>

Une exigence essentielle manquante pourrait rendre chaque incrément inutilisable. Intègre les contrôles nécessaires à la définition de travail terminé et vérifie-les au fil du développement. Garde les décisions de déploiement qui relèvent du responsable autorisé.

</details>

#### Explorer les neuf cases de Rummler-Brache

*CSSC · Yellow + Green · CSSC v2, ch. 3, p. 26–28*

Trace trois colonnes sur papier. La première demande quel résultat est visé (goals), la deuxième si la conception le permet (design), la troisième comment il est piloté (management). Reprends ces questions pour trois niveaux. Tu obtiens neuf angles pour examiner le même retard.

Au niveau de l’organisation, compare l’objectif de disponibilité à la politique d’achat, vérifie la répartition des responsabilités entre sites et cherche qui arbitre les conflits de budget. Au niveau du processus, précise le délai promis, suis les interfaces du bon de commande à la livraison et identifie le propriétaire chargé des écarts. Au niveau de l’exécutant, vérifie ce qu’on lui demande, ses accès et sa formation, puis les conséquences de ses choix et les retours qu’il reçoit.

Organise l’intervention en six temps. Obtiens l’engagement sur la priorité, délimite le chantier et son équipe, analyse le problème et conçois une réponse, mets-la à l’essai sur le terrain, surveille les effets, puis transfère la responsabilité à l’équipe permanente. Conserve une mesure du résultat à chaque transition.

**L’acheteur est récompensé pour les remises par volume. Le magasin est pénalisé pour le surstock. Tous deux suivent les règles. Où agir ?**

<details><summary>Correction</summary>

Commence par le pilotage des objectifs entre fonctions et la manière dont ces objectifs deviennent des incitations individuelles. Définis ensemble le coût complet et le niveau de service. Vérifie ensuite si la taille des commandes et les délais du fournisseur permettent réellement la nouvelle cible. Une formation de magasinier seule laisserait les incitations intactes.

</details>

#### Choisir entre progrès local, qualité totale et refonte

*CSSC · Yellow + Green · CSSC v2, ch. 3, p. 23–26*

Une facture de fournisseur traverse trois services avant paiement. Suis un dossier jusqu’au règlement. Si deux services contrôlent le même champ sans raison distincte, un essai Lean de suppression du doublon peut raccourcir le flux. Le Kaizen rend l’amélioration quotidienne en invitant les équipes à proposer, essayer et surveiller ces petites adaptations.

Si chacun masque ses propres erreurs pour tenir un quota, examine la qualité totale (Total Quality Management, TQM). Les huit éléments cités par le CSSC deviennent ici des décisions. L’éthique exige de signaler l’écart. L’intégrité protège le relevé original. La confiance rend possible le signalement. Formation et travail collectif permettent de le résoudre. Les dirigeants alignent les objectifs, communiquent la décision et reconnaissent les personnes qui ont empêché la récidive. Délègue des actions précises et vérifie le délai de bout en bout avec le taux de paiements erronés.

Si l’architecture oblige trois systèmes incompatibles à recopier chaque facture, le Business Process Reengineering (BPR) pose une question plus radicale. Comment concevoir ce flux aujourd’hui ? Cartographie les dépendances, reconstruis le processus autour d’un dossier de référence et valide les contrôles avec les métiers. Teste les règles en environnement isolé, puis les interfaces, les exceptions et la reprise sur incident. Prépare un pilote limité, un déploiement par vagues et le transfert au support courant. Le coût et le risque de transition peuvent excéder le bénéfice.

**Le directeur veut acheter un nouveau logiciel car les dossiers attendent deux jours une signature hebdomadaire. Quel essai précède la refonte ?**

<details><summary>Correction</summary>

Vérifie si l’attente dépend réellement de la fréquence des signatures. Teste une revue plus fréquente avec les mêmes délégations et contrôles. Compare délais, erreurs et temps passé. Si une contrainte technique empêche le nouveau rythme, chiffre alors la valeur d’une refonte.

</details>

#### De Motorola à GE, ce qui change dans les décisions

*CSSC · Yellow + Green · CSSC v2, ch. 2, p. 16–19 · récit historique du manuel*

Chez Motorola, le défi de qualité porté par Bob Galvin et les travaux de Bill Smith et Mikel Harry illustrent une approche partagée entre fabrication, ingénierie et services. Avant de comparer des processus, définis la même occasion de défaut. Passer de 2 défauts pour 1 000 à 2 000 par million multiplie le numérateur et le dénominateur par 1 000. L’affichage change, la précision de l’échantillon reste identique. Pour observer des événements rares, il faut aussi assez d’occasions pertinentes.

Le manuel associe ABB à l’intégration des conséquences économiques dans le choix des projets, AlliedSignal à la formation des décideurs sous Larry Bossidy, puis GE à la mobilisation par Jack Welch des formations et incitations. Transpose ces trois leviers à la maintenance. Estime le coût réellement évitable des reprises, apprends au comité à vérifier les dénominateurs et fais suivre les récidives en même temps que la vitesse de clôture. Sinon une prime sur la vitesse peut encourager une clôture prématurée.

La diffusion rapide de la méthode a entretenu des attentes contradictoires. Le jugement métier propose des mécanismes à tester. Le coût d’adoption comprend la formation, le temps libéré et le maintien des contrôles. Un conflit d’autorité exige un arbitrage même si les données montrent où le travail est bloqué. Les économies historiques rapportées par des entreprises ne constituent pas une prévision locale.

**Un service passe de 20 reprises sur 1 000 à 18 sur 900. Le directeur annonce 10 % d’amélioration. Quelle conclusion présenter ?**

<details><summary>Correction</summary>

Le volume de reprises baisse de (20 − 18) / 20 = 10 %. Les taux restent à 20 / 1 000 = 18 / 900 = 2 %, soit 20 000 par million à une possibilité par dossier. Vérifie aussi que les missions et les règles de déclaration restent comparables avant d’attribuer un gain au projet.

</details>

#### Des courbes de Gauss à la qualité intégrée chez Toyota

*CSSC · Yellow + Green · CSSC v2, ch. 2, p. 12–16 · NIST §6.3.1 · Deming Institute, PDSA and PDCA · Toyota, Toyota Production System*

Une courbe en cloche place au centre la moyenne μ et exprime les écarts en unités d’écart type σ. Sur l’axe standardisé, z = (x − μ) / σ. Pour une durée de 16 min, un centre de 10 min et un écart type de 2 min, z vaut (16 − 10) / 2 = 3. La surface entre deux bornes représente une probabilité sous le modèle. Vérifie la distribution avant de l’utiliser, car des délais avec une longue queue à droite peuvent être très asymétriques.

Shewhart ajoute une question décisive au contrôle statistique des procédés (SPC). Quand l’écart survient-il ? Une carte conserve l’ordre temporel et confronte une statistique à sa variation attendue. Une limite à trois écarts types de la statistique sert à détecter des signaux. Elle ne constitue ni une spécification client ni une règle pour déclarer un processus « trois sigma » insuffisant. Un signal déclenche une enquête. Une variation habituelle demande souvent d’agir sur le système entier.

Le livre illustre le PDCA. Prévois une baisse des erreurs après modification du formulaire (Plan), essaie sur une équipe (Do), compare erreurs et temps de saisie (Check), puis adapte ou généralise sous contrôle (Act). Nuance historique utile pour le métier, le Deming Institute précise que Deming privilégiait PDSA. Study confronte une prédiction aux faits et révise l’explication du mécanisme.

Chez Toyota, le juste-à-temps synchronise besoin et fourniture. Le jidoka détecte l’anomalie, arrête la progression du défaut et appelle une intervention. Toyota rattache ces racines au métier automatique de Sakichi Toyoda et au juste-à-temps de Kiichiro Toyoda. Eiji Toyoda et Taiichi Ohno figurent dans le récit du CSSC sur le déploiement. Au magasin, un bac vidé autorise le remplacement et une référence incompatible bloque la transaction pour examen.

**Un écran vérifie les identifiants uniquement à la fin de la semaine. Est-ce du jidoka ?**

<details><summary>Correction</summary>

Le bilan périodique informe mais laisse passer l’erreur. Identifie la première étape où elle est détectable, empêche la transmission du dossier erroné, informe le responsable et organise une reprise contrôlée. Vérifie aussi les blocages injustifiés pour éviter de créer une autre file.

</details>

#### Scrum, CEM et JumpStart face à un même incident

*CSSC v2, ch. 3, pp. 26–31*

Le Customer Experience Management (CEM) examine le parcours depuis le besoin du bénéficiaire jusqu’au résultat perçu. Pour un équipement de prêt, l’agent peut recevoir un accusé instantané puis perdre sa relève faute d’information sur le retrait. Retrace les points de contact et les promesses, y compris les fonctions internes invisibles du demandeur.

Une séance JumpStart réunit rapidement les personnes capables de décrire le problème et de proposer des pistes. Limite la séance à un résultat observable, fais émerger les idées individuellement, regroupe-les et attribue une vérification à chaque hypothèse prioritaire. Cette séance peut alimenter Analyze. Elle ne démontre aucune cause à elle seule.

Scrum permet de développer le portail par incréments. Le Product Owner organise les priorités, l’équipe réalise un résultat utilisable pendant un Sprint, puis inspecte le résultat et sa manière de travailler. DMAIC peut servir en parallèle à vérifier si les nouvelles fonctions réduisent effectivement le délai.

**Le portail est livré en trois itérations et les plaintes persistent. Quel enchaînement choisir ?**

<details><summary>Correction</summary>

Cartographier le parcours vécu, réunir utilisateurs et magasin pour formuler des hypothèses, mesurer les attentes, puis tester une évolution ciblée. Le nombre de versions livrées ne mesure pas la qualité du service.

</details>

#### Situer les écoles de pensée et choisir le bon niveau d’action

Shewhart a posé les bases de la maîtrise statistique des procédés. Deming a insisté sur l’apprentissage par l’expérimentation et le rôle du système. Juran a distingué planification, maîtrise et amélioration de la qualité. Chez Toyota, le juste-à-temps synchronise la production avec la demande et le jidoka rend les anomalies visibles pour éviter de les transmettre. Les travaux de Toyota précèdent leur diffusion internationale sous le terme Lean.

Motorola a structuré Six Sigma autour des défauts et de la variabilité. La diffusion dans de grandes entreprises comme GE a donné une forte place au portefeuille de projets, aux rôles et aux bénéfices. La TQM engage l’ensemble de l’organisation dans la qualité quotidienne. La réingénierie des processus, BPR, remet en question la séquence elle-même. La lecture Rummler-Brache examine organisation, processus et poste de travail en reliant objectifs, conception et pilotage.

Le magasin est récompensé pour la réduction du stock, les techniciens pour la rapidité et les achats pour la remise par lot. Un désaccord structurel peut subsister même si chacun réussit son objectif. Mesurer le service de bout en bout puis aligner les objectifs avant de former individuellement les agents.

*CSSC 2026, ch. 2–3 · PeopleCert Green 1.1.2 et 1.4.2*

**Une validation en trois services reproduit exactement le même contrôle. Quelle piste étudier ?**

<details><summary>Correction</summary>

Examiner la finalité et l’autorité de chaque contrôle. Si une reconception est permise, tester un circuit commun en conservant les vérifications indépendantes nécessaires. Accélérer les trois saisies préserverait la duplication.

</details>

**Savoir distinguer une stratégie de qualité, une méthode de résolution et un mode de conduite de projet.**

Reconcevoir l’enchaînement global des activités quand l’architecture actuelle est elle-même le problème.

CSSC 2026 ch. 2–3, p. 12–31 · ASQ Y I.A, G I.A

Un magasin livre vite mais parfois la mauvaise pièce. Avant de choisir une méthode, pose trois questions. Peut-on décrire un processus actuel reproductible ? Sait-on quelle exigence échoue ? A-t-on une cause démontrée ? Ces réponses distinguent mesure de la variation, résolution structurée et redesign.

Le contrôle statistique associé aux travaux de Shewhart introduit le raisonnement dans le temps. Une variation inhérente au système et un événement particulier appellent des réponses différentes. Deming a mis l’accent sur l’apprentissage et la responsabilité du management. La trilogie de Juran distingue planifier la qualité, la maîtriser et l’améliorer. Six Sigma, développé chez Motorola, organise des projets mesurables portant sur des résultats importants pour le client.

Le système de production Toyota associe notamment flux tiré juste à temps et détection des anomalies intégrée au travail. Lean examine la valeur et l’écoulement du travail. Le TQM, Total Quality Management, implique les fonctions de l’organisation dans la qualité au quotidien. Le Business Process Reengineering remet en question la séquence complète. Un cadre itératif comme Scrum aide à livrer un outil par incréments. Il ne démontre pas à lui seul que cet outil réduit les erreurs.

Le manuel CSSC, ch. 3, p. 27–30, décrit trois autres angles. Rummler-Brache invite à examiner organisation, processus et travail individuel. Devant une erreur de stock, vérifie successivement les objectifs contradictoires, l’interface entre services et les moyens de l’opérateur. Customer Experience Management remonte de l’expérience vécue par le client aux étapes qui la produisent. JumpStart concentre la recherche d’idées en séance courte. Une idée issue de cette séance reste à vérifier avant de modifier un flux critique.

**Exemple** · Pour une interface HxGN EAM fictive, DMAIC peut servir à identifier pourquoi la mauvaise référence est choisie. Une équipe peut ensuite livrer les changements progressivement. Mesure les erreurs par ligne de commande et les refus injustifiés avant et après.

**Que faire si la validation échoue systématiquement depuis une mise à jour dont la cause est reproduite ?**

<details><summary>Correction</summary>

Contenir le problème selon les règles de changement, corriger la cause vérifiée, tester la non-régression et surveiller les résultats. Un projet long n’est justifié que si une incertitude importante subsiste.

</details>

**Un site remplace entièrement un circuit d’approbation en supprimant des transferts historiques entre services. Quelle démarche décrit cette refonte radicale ?**

<details><summary>Correction</summary>

Business Process Reengineering. Reconcevoir l’enchaînement global des activités quand l’architecture actuelle est elle-même le problème.

</details>

## D14 · IA et amélioration continue, de la suggestion à la preuve

#### Adapter l’analyse à cinq fonctions de l’organisation

*CSSC · Yellow + Green · CSSC v2, ch. 4, p. 38–46*

En production, compare les signaux antérieurs à une panne aux mêmes signaux sur machine saine à charge comparable. Une alerte avant franchissement des limites de contrôle motive une enquête sur le capteur et les conditions du procédé. Une interaction présumée entre matière et réglage demande un essai encadré. En informatique, rapproche les changements de configuration et incidents, groupe les tickets récurrents, puis teste une prévision de charge sur une période future avant d’acheter de la capacité.

Dans un hôpital fictif, étudie les files administratives, les étapes de validation et les motifs de dossiers retournés avec des données autorisées et agrégées. Distingue un changement de codification d’une variation du délai réel. En ressources humaines, étudie les étapes du recrutement, les différences de charge et la cohérence des critères d’évaluation à un niveau d’agrégation protégeant les personnes. Une corrélation entre service et absence ne permet aucune attribution de faute individuelle.

En relation client, regroupe les retours par canal, déduplique les messages et recherche aussi les incidents graves peu fréquents. Pour étudier les abandons ou l’effet d’une campagne, compare les populations et la saison. Demande à l’outil de présenter les volumes, les exceptions et les hypothèses concurrentes avec des références vérifiables aux cas autorisés.

**Après une campagne, le taux de conversion augmente et la clientèle change. Comment distinguer un changement de clientèle d’un effet du message ?**

<details><summary>Correction</summary>

Compare les taux dans chaque segment à période comparable, puis recalcule les résultats en gardant la même pondération des segments. Si l’écart disparaît, le mélange des segments suffit à expliquer le résultat agrégé observé. Un essai avec attribution aléatoire du message, lorsqu’il est possible, renforce l’interprétation causale.

</details>

#### Autoriser, limiter ou écarter un modèle prédictif

*CSSC · Yellow + Green · CSSC v2, ch. 4, p. 32–38 et 44–50 · lecture recommandée aux deux niveaux p. 22*

Un calcul automatisé applique une règle connue. Un classifieur apprend à reconnaître des catégories définies. Un regroupement (clustering) crée des familles à interpréter. Une prévision estime une valeur future. Une détection d’anomalie signale une observation inhabituelle, parfois légitime. Demande à quelle décision servira chaque sortie et ce qu’un simple tableau apporterait déjà.

Avant le pilote, délimite le flux, confirme la stabilité des définitions et compare la performance au traitement existant. Sur des ordres de travail fictifs, sépare les périodes de développement et de test. N’utilise que les champs disponibles à la date de la prédiction. Le motif renseigné à la clôture donnerait une information impossible à connaître à l’ouverture. Compare les erreurs par service et par période et examine les dossiers manquants. Un historique où seules les urgences déclarées ont été revues sous-représente les urgences ignorées.

Précise l’usage autorisé, la minimisation des données, le responsable, la justification accessible, la règle d’escalade et le retour au fonctionnement manuel. Un Yellow peut signaler une incohérence, le Green tester la robustesse, le Black intégrer la preuve au projet et le Master harmoniser les contrôles. Le White doit reconnaître la nécessité de vérifier. Si les informations sont trop pauvres, le besoin flou, la décision très sensible ou le responsable absent, suspends l’essai. Préserve la possibilité de contester une recommandation.

**Un résumé automatique économise 4 minutes par dossier sur 100 dossiers. Chaque résumé demande 3 minutes de contrôle et 20 dossiers exigent 8 minutes de correction en plus. Quel bilan ?**

<details><summary>Correction</summary>

Temps évité = 4 × 100 = 400 min. Temps ajouté = 3 × 100 + 8 × 20 = 460 min. Le flux consomme 60 min de plus. Si les erreurs ou le risque diminuent, chiffre ce bénéfice séparément. Sinon le contrôle supplémentaire constitue du surtraitement.

</details>

#### Décider où l’IA apporte une aide mesurable dans DMAIC

*CSSC v2, ch. 4, pp. 34–49*

En Define, un regroupement de commentaires suggère des besoins à confirmer. En Measure, un outil peut signaler des unités ou des codes incohérents. En Analyze, il propose des hypothèses à confronter à la chronologie. En Improve, il aide à générer des variantes. En Control, il peut signaler une dérive. Chaque étape conserve un responsable et une preuve indépendante.

Pour des ordres en texte libre, retire les informations sensibles, constitue une référence expertisée et sépare développement et test. Compare à une règle simple. Mesure erreurs par classe, charge de revue et temps de correction. Documente la version, les cas où le système s’abstient et le fonctionnement en cas d’indisponibilité. Une proposition plausible peut créer du surtraitement si elle exige systématiquement une seconde vérification longue.

**L’outil extrait correctement un code déjà présent dans un champ structuré fiable. Quel choix tester d’abord ?**

<details><summary>Correction</summary>

Comparer à la lecture directe du champ. Si une règle déterministe suffit, le modèle ajoute potentiellement coût, latence et erreurs. Réserver l’essai à une difficulté réelle et vérifiable.

</details>

#### Évaluer un assistant de classement des ordres

Un modèle peut regrouper des commentaires, proposer une catégorie ou signaler une incohérence. Définis le coût d’une omission et d’une fausse alerte avant de fixer un seuil. Sépare les données de développement et les dossiers futurs de validation. Évite que plusieurs versions d’un même ordre apparaissent dans les deux lots. Écarte tout champ connu seulement après la décision.

Sur 1 000 ordres, 20 sont prioritaires. Le modèle en repère 15 et ajoute 35 fausses alertes. Rappel = 15/20 = 75 %. Précision des alertes = 15/(15+35) = 30 %. Il manque cinq priorités. Un modèle indiquant systématiquement « ordinaire » obtiendrait 98 % de bonnes classifications mais manquerait les vingt priorités.

Prévoir revue humaine, traçabilité, protection des données, surveillance des erreurs par catégorie, gestion des versions et retour à une méthode validée. Comparer au processus initial sur des cas futurs avant d’attribuer un gain.

*CSSC 2026 ch. 4, p. 32 et suivantes · exemple construit*

**Une mise à jour double les alertes et conserve le même rappel. Quel impact ?**

<details><summary>Correction</summary>

À population et nombre de vrais positifs identiques, la précision passe à 15/100 = 15 %. Le travail de revue double sans priorité supplémentaire identifiée.

</details>

**Évaluer un classement automatique de work orders avec une référence humaine et des coûts d’erreur asymétriques.**

Prendre tous les cas positifs de référence au dénominateur, y compris les oublis, pour mesurer la détection.

CSSC 2026 ch. 4, p. 32–50, notamment p. 34

Un modèle regroupe les libellés de demandes. Un résumé convaincant peut omettre un terme rare ou confondre deux équipements. Utilise des données fictives ou autorisées, garde l’identifiant source et définis ce que l’outil peut seulement proposer. Les décisions affectant la sécurité restent soumises aux règles et personnes habilitées.

Dans Define, compare les thèmes proposés aux verbatims. Dans Measure, construis une vérité de référence par double lecture et arbitrage. Dans Analyze, transforme une association suggérée en prédiction testable. Dans Improve, pilote en parallèle sans automatiser la décision. Dans Control, suis dérive des catégories, faux négatifs et corrections humaines par période.

Dans un lot indépendant, note VP les alertes justifiées, FP les alertes injustifiées, FN les cas manqués et VN les rejets justifiés. La précision VP/(VP+FP) décrit la fiabilité des alertes. Le rappel VP/(VP+FN) décrit la capacité à retrouver les cas recherchés. Une prédiction toujours négative peut donner une forte exactitude globale si ces cas sont rares.

**Exemple** · Sur 200 ordres, 20 méritent une revue. Le système signale 30 ordres dont 15 sont pertinents. VP = 15, FP = 30−15 = 15, FN = 20−15 = 5, VN = 200−15−15−5 = 165. Précision = 15/30 = 50 %. Rappel = 15/20 = 75 %. Exactitude = 180/200 = 90 %.

**Le modèle suivant ne signale rien. Son exactitude change-t-elle ? Est-il préférable ?**

<details><summary>Correction</summary>

Il classe correctement 180 dossiers ordinaires sur 200, donc toujours 90 %. Son rappel tombe à 0/20 = 0 %. Sa précision est indéfinie car il ne produit aucune alerte. Exiger une revue des omissions et du coût des erreurs avant de décider.

</details>

**Le coût dominant provient des dossiers pertinents jamais signalés. Quel indicateur indique la proportion des vrais cas que le système retrouve ?**

<details><summary>Correction</summary>

Rappel du classifieur. Prendre tous les cas positifs de référence au dénominateur, y compris les oublis, pour mesurer la détection.

</details>

## D15 · Supply chain, clients internes et tableaux de bord

#### Construire un tableau de bord qui déclenche une décision

Partir de la décision, puis fixer définition, source, fréquence, délai maximal de mise à jour, responsable et action associée. Un indicateur avancé comme le nombre de kits sous le seuil peut précéder une rupture. Une livraison manquée la constate. Un indicateur d’équilibre recherche le coût déplacé vers un autre service.

Sépare disponibilité de chaque ligne et commande livrée complète à l’heure. Sur dix commandes de dix pièces, une pièce manque dans chacune. Le taux en pièces vaut 90/100 = 90 %. Le taux de commandes complètes vaut 0/10 = 0 %. Pour des kits indivisibles, le second indicateur représente mieux le service. Suis aussi les expéditions urgentes.

*ASQ Green I.A.3*

**Le taux de service monte après exclusion des commandes difficiles. Quelle vérification effectuer ?**

<details><summary>Correction</summary>

Comparer règles de périmètre, volumes exclus et résultats sur une cohorte constante. Une rupture de série doit être signalée.

</details>

**Relier la performance d’un fournisseur à un résultat client sans déplacer les coûts entre équipes.**

Compter l’intersection des livraisons complètes et ponctuelles au niveau de la commande client.

ASQ Y II.A.5, I.D · G I.A.2–3, II.B

Le fournisseur livre au magasin. Le magasin sert l’atelier qui sert l’exploitation. Chaque sortie devient une entrée avec un destinataire et une exigence. Commence par le résultat attendu en bout de chaîne, puis définis l’unité de mesure à chaque passage. Un fournisseur ponctuel peut livrer des colis incomplets.

Distingue On Time, In Full et OTIF. Pour OTIF, une commande doit arriver à temps et complète selon la même définition de commande et la date convenue. Conserve la date promise initiale et une éventuelle révision autorisée. Multiplier les deux taux marginaux suppose une indépendance qui doit être justifiée.

Un tableau de bord équilibré associe résultat client, performance du processus, ressources financières et capacité d’apprentissage. En entreprise, surveille aussi les effets sur marge et satisfaction. Dans un service d’urgence, mesure les demandes couvertes et la disponibilité requise. Chaque KPI précise propriétaire, fréquence, source, réaction et contre-indicateur.

**Exemple** · Sur 100 commandes, 90 sont ponctuelles, 85 complètes et 80 satisfont les deux conditions. Il y a 10 ponctuelles incomplètes, 5 complètes en retard et 5 qui cumulent les problèmes. OTIF = 80/100. Le produit 0,90×0,85 = 76,5 % ne décrit pas ce lot.

**Avec seulement 90 ponctuelles et 85 complètes sur 100, quel intervalle peut-on garantir pour OTIF ?**

<details><summary>Correction</summary>

Au moins 90+85−100 = 75 commandes sont communes aux deux ensembles. Au maximum, toutes les 85 complètes sont ponctuelles. OTIF se situe donc entre 75 et 85 %. Il faut le croisement pour conclure.

</details>

**Le client considère une commande réussie uniquement si elle est complète le jour convenu. Quel KPI mesure directement cette promesse ?**

<details><summary>Correction</summary>

Taux OTIF. Compter l’intersection des livraisons complètes et ponctuelles au niveau de la commande client.

</details>

## M01 · Plan de collecte et définition opérationnelle

#### Constituer une population et prélever sans masquer la nuit

*CSSC · Green · CSSC Green v2.0, ch. 14, p. 181–182, 185–186 et 191–193 · B161 et B166*

Pour estimer la part des demandes prises en charge en moins de deux heures, définis la cohorte par date de réception. Unité de compte, une demande admissible, même si trois ordres de travail lui sont liés. Consigne l’identifiant, l’horodatage initial, le premier événement de prise en charge, le fuseau, le canal et le statut. Fixe une date d’extraction qui laisse au moins deux heures de recul. Une demande encore sans réponse après deux heures est un échec si le journal est complet. Une panne de journalisation crée un cas indéterminé.

Teste d’abord la définition avec deux lecteurs sur les mêmes dossiers. Compare ensuite l’export avec le journal d’origine, recherche les doublons, les heures inversées, les décimales décalées et les périodes absentes. Conserve valeur brute, correction, motif et auteur. Un recensement de tous les dossiers du logiciel garde un biais si une équipe utilise encore un registre papier.

Un tirage aléatoire simple sans remise donne à chaque ensemble de n dossiers la même chance. Pour garantir une représentation de nuit, sépare les populations jour et nuit puis tire dans chacune. Le prélèvement régulier décrit p. 192 sous le terme sequential sampling est un sondage systématique. Tire le départ au hasard, puis vérifie qu’un cycle de cinq pièces ne coïncide pas avec un pas de cinq. En statistique, un plan séquentiel peut aussi désigner une décision de poursuivre ou d’arrêter à mesure que les observations arrivent. Un choix par commodité ou à dire d’expert aide à explorer un mécanisme, sans fournir à lui seul une estimation représentative.

**Sur 800 demandes de jour et 200 de nuit, tu tires 50 dans chaque groupe. On observe respectivement 5 et 15 retards. Quel taux estimer pour l’ensemble ?**

<details><summary>Correction</summary>

Les taux sont 5/50 = 10 % et 15/50 = 30 %. Les poids réels valent 800/1 000 = 0,8 et 200/1 000 = 0,2. L’estimation est 0,8 × 10 % + 0,2 × 30 % = 14 %. Le calcul 20/100 = 20 % décrit l’échantillon qui surreprésente la nuit.

</details>

#### Transformer les traces d’un processus en mesures

*CSSC · Yellow + Green · CSSC ch. 8, p. 105*

Une file d’ordres existe même si elle n’est pas enregistrée. Pour étudier son attente, conserve l’identifiant de l’ordre, celui du passage, l’heure d’arrivée dans la file et le début du travail. Une réaffectation peut créer un second passage. Compte les passages pour la charge et les ordres distincts pour le service rendu. Vérifie par observation qu’un changement de statut correspond bien à l’événement prévu.

Reconstitue le solde de la file à partir des entrées, sorties et transferts, avec une même heure de coupure et une même unité. Confronte ce solde à l’état observé. Une différence peut provenir d’un transfert oublié ou d’un décalage d’horloge. Les dossiers encore ouverts ont déjà accumulé une attente minimale.

**La file contient 12 passages au début, reçoit 30 entrées, en envoie 25 au traitement et transfère 4 autres passages ailleurs. Une capture en indique 15 à la fin. Que vérifier ?**

<details><summary>Correction</summary>

Le solde attendu est 12 + 30 − 25 − 4 = 13. L’écart de deux impose de vérifier les retours, les horodatages et les règles de comptage avant d’interpréter une tendance. Un écart net de deux peut cacher plusieurs erreurs qui se compensent.

</details>

#### Constituer une série chronologique avant les cartes de contrôle

*CSSC v2, ch. 14, pp. 181–199*

Un identifiant codé avec des chiffres reste nominal. Une priorité faible, moyenne ou haute est ordinale. En degrés Celsius, les différences ont un sens mais le zéro est conventionnel. Une durée possède un zéro physique, ce qui donne un sens au rapport. Choisir la mesure avant le graphique évite de calculer une moyenne de codes sans signification.

Un run chart conserve l’ordre et permet d’annoter un changement. Place le temps en première colonne, la mesure en deuxième et la médiane de référence en troisième. Pour 9, 8, 10, 7, 11, la valeur centrale triée est 9. Répète-la dans la troisième colonne sans déplacer les observations originales. Trace les deux séries. Si les intervalles sont irréguliers, respecte les distances temporelles sur l’axe.

Annoter une mise à jour, les périodes sans mesure et les modifications d’effectif. Une série au-dessus de la médiane mérite d’être étudiée selon les règles de série retenues. Une ligne médiane seule ne fournit ni limites de contrôle ni preuve de causalité.

**La valeur manque à la troisième date. Faut-il mettre zéro ?**

<details><summary>Correction</summary>

Uniquement si zéro a été mesuré. Sinon conserve la date et signale la lacune. Un zéro inventé modifierait la position, les suites de points et l’impression visuelle.

</details>

#### Comparer ce qui est écrit, observé et enregistré

Une définition opérationnelle permet à deux observateurs de coder le même événement. Identifie unité, champ, déclencheur du début et de la fin, horloge, arrondi, interruptions et traitement des valeurs manquantes. Distingue la fin physique de l’intervention, la remise à disposition et la clôture administrative.

Observe plusieurs équipes, puis rapproche observation et journal EAM. Une opération terminée à 14 h, remise à 15 h et clôturée à 18 h ajoute trois heures au délai perçu si on emploie la clôture comme preuve de remise. Garde les trois événements si chacun sert une décision différente.

*CSSC ch. 14 · ASQ Green III.A*

**Une reprise crée un second ordre. Faut-il la compter deux fois ?**

<details><summary>Correction</summary>

Pour la charge, compter les deux interventions. Pour le succès au premier passage, conserver une seule demande initiale avec échec. Relier les identifiants avant agrégation.

</details>

**Règle de comptage**

Définis unité, événement de départ, fin, exclusions et exceptions. Compare les classements indépendants sur un échantillon limite avant de généraliser la collecte.

— / III.D.2

Une mesure est exploitable si deux personnes appliquant la même règle obtiennent un résultat comparable. Définis la population, l'unité d'observation, le début et la fin, les exclusions, la période, la source, le responsable, la fréquence et le traitement des valeurs manquantes. Pour une donnée continue, précise unité, résolution et arrondi ; pour un attribut, donne la règle de classement et des exemples limites.

Un export EAM peut contenir des changements de statut tardifs, des dates manuelles, des annulations et des doublons. Vérifie la signification métier avant le calcul. Ne supprime pas les valeurs extrêmes sans justification : elles peuvent révéler une cause spéciale. Trace les corrections. Stratifie par classe d'actif, équipe, type d'intervention, urgence ou période. Ne mélange pas des processus différents sans examiner le mix. Collecte le minimum nécessaire avec les autorisations appropriées.

**Exemple** · Pour le délai d'un ordre, début = réception de la demande validée ; fin = acceptation technique documentée. Analyse les ordres ouverts séparément pour éviter le biais des seuls clôturés.

**Définis le taux de PM dans les délais.**

<details><summary>Correction</summary>

PM exigibles pendant la période et techniquement terminées avant ou à l'échéance / toutes les PM exigibles selon les règles de périmètre ; source et contrôles de dates documentés.

</details>

**Le temps de clôture est calculé uniquement pour les dossiers terminés vendredi. Pourquoi le chiffre peut-il sous-estimer l’attente ?**

<details><summary>Correction</summary>

Les dossiers encore ouverts, souvent les plus longs, disparaissent de l’analyse. Définis une cohorte d’entrées, fixe une date d’observation et publie le nombre de dossiers en cours avec leur âge. Pour une cible à 48 heures, suis chaque entrée pendant au moins 48 heures. Consigne réouvertures, fuseau, pauses admises et provenance des horodatages.

</details>

## M02 · Types de données, échelles et graphiques

#### Green · Auditer un histogramme avant de proposer une cause

*CSSC · Green · CSSC ch. 19, pp. 262–273 · B198 et B199*

Dans le tableau des livraisons p. 265, note la différence en minutes entre arrivée réelle et arrivée prévue. Les 25 écarts vont de −27 à +48. L’étendue vaut 48 − (−27) = 75 minutes. La première classe dont la limite supérieure vaut −30 est vide. Elle reste utile pour montrer le point de départ choisi.

Saisis les écarts en A2:A26 et les limites de −30 à 50 par pas de 10 en B2:B10. Dans Données puis Analyse de données, choisis Histogramme. Fournis la plage d’entrée et celle des classes sans en-têtes, puis sélectionne une nouvelle feuille et la sortie graphique. Les observations dans ]−30,−20] sont −27 et −25. Vérifie que le cumul atteint 25 en comptant aussi le dépassement. Réduis l’intervalle entre colonnes pour les classes contiguës. Si tu compares deux dépôts, conserve les mêmes limites et compare les parts quand les tailles diffèrent.

Deux pics peuvent résulter du mélange de tournées longues et courtes. Vérifie par stratification. Une allure presque plate peut aussi correspondre à un mécanisme uniforme, et un histogramme en cloche peut masquer une dérive chronologique. Retrouve donc les dates et examine les séquences avant de choisir une loi.

**Selon les classes du manuel, huit retards sont dans ]0,10] et cinq dans ]30,50]. Ces deux seuls groupes indiquent-ils le pourcentage d’arrivées tardives ?**

<details><summary>Correction</summary>

Non. Ajoute les deux observations dans ]10,20] et les zéro dans ]20,30]. Le nombre de retards strictement positifs vaut 8 + 2 + 0 + 5 = 15. Sur ces 25 livraisons, 15/25 = 60 %. Cette proportion décrit l’échantillon. Sa généralisation dépend du tirage et de la période couverte.

</details>

#### Green · Préparer l’Utilitaire d’analyse et contrôler les classes

*CSSC · Green · CSSC ch. 18, pp. 255–259 et ch. 19, pp. 262–273 · Microsoft Support, Load the Analysis ToolPak in Excel*

Dans Excel de bureau sous Windows, vérifie d’abord si Analyse de données apparaît dans Données. Sinon, ouvre Fichier, Options, Compléments, puis sélectionne Compléments Excel dans Gérer et valide par Atteindre. Coche Utilitaire d’analyse (Analysis ToolPak), puis confirme. Le module VBA seul ne remplace pas l’outil. Sur Mac, passe par Outils puis Compléments Excel. Les libellés varient avec la langue et la version. Les commandes décrites concernent Excel de bureau.

Pour un retard, calcule heure réelle moins heure prévue. Une arrivée à 7 h 55 prévue à 8 h donne −5 minutes. C’est le sens du tableau p. 265 malgré une phrase inversant la soustraction. Pour les passages à minuit, soustrais des dates complètes. Dans A2:A9, saisis −8, −5, −2, 0, 1, 2, 5, 9. Dans B2:B5, saisis −5, 0, 5, 10. Lance Histogramme dans l’utilitaire avec A2:A9 en entrée et B2:B5 comme limites supérieures, sur une nouvelle feuille avec graphique.

L’utilitaire range ici les valeurs ≤ −5 puis celles dans ]−5,0], ]0,5] et ]5,10]. La classe de dépassement recueille les valeurs > 10. Cette convention diffère des intervalles fermés à gauche de l’exemple manuel dans la théorie. Vérifie les bornes, les valeurs manquantes et l’effectif total. Rapproche les barres pour les intervalles contigus. Avec des largeurs inégales, utilise la fréquence divisée par la largeur pour que l’aire représente la fréquence. Traite séparément les classes ouvertes de largeur indéfinie.

**Quels effectifs obtiens-tu et quelle forme faut-il surveiller sur un échantillon plus vaste ?**

<details><summary>Correction</summary>

On trouve 2, 2, 3, 1 et 0, soit huit relevés. Recommence avec des classes différentes. Trop larges, elles cachent deux groupes. Trop fines, elles amplifient les fluctuations. Deux pics invitent à séparer les flux, une longue queue à droite à examiner les gros retards. Une forme irrégulière peut venir d’un petit échantillon. Un histogramme ne révèle ni l’ordre temporel ni à lui seul la cause.

</details>

#### Green · Parts d’un total et relation entre deux mesures

*CSSC · Green · CSSC ch. 18, pp. 242–249*

Un diagramme circulaire (pie chart) représente un total réparti en catégories exclusives. Pour 20 minutes de préparation, 30 de traitement et 10 de clôture sans chevauchement, le total est 60 minutes. La part du traitement vaut 30/60 = 50 %, soit 0,5 × 360° = 180°. Sélectionne les intitulés et les durées, insère un graphique en secteurs et affiche les parts avec la durée totale. Dans un second disque détaillant une tranche, les angles indiquent la composition de cette tranche. On ne peut pas comparer les tailles apparentes entre disques.

Pour étudier deux mesures, conserve une ligne par observation. Dans Excel, mets le débit numérique en X puis le nombre de défauts en Y et insère un nuage de points XY sans relier les points. Une courbe à catégories pourrait espacer également des débits très différents. Vérifie le sens, les groupes, les valeurs isolées et la courbure. Un nuage sans pente linéaire peut cacher une relation en U.

Dans l’exemple du manuel, les extrémités de la série passent de 3 défauts pour 100 pièces à 10 pour 500. Le nombre augmente, mais les défauts par pièce passent de 3/100 = 0,03 à 10/500 = 0,02. Étudie toutes les observations et les différences de produit, de charge et d’équipe avant de proposer un mécanisme causal.

**Un ordre peut cumuler absence de date et référence erronée. Comment représenter ces motifs et tester leur lien avec la charge ?**

<details><summary>Correction</summary>

Utilise des barres par motif en indiquant que les ordres peuvent être comptés plusieurs fois. Pour un disque par ordre, définis d’abord des catégories exclusives, par exemple date seule, référence seule, les deux ou aucun. Pour la charge, trace par période le volume et le taux d’ordres touchés au moins une fois. Vérifie si l’association persiste à type de travail comparable.

</details>

#### Green · Construire une comparaison lisible par catégorie

*CSSC · Green · CSSC ch. 18, pp. 232–242*

Avant de créer un graphique, écris la décision attendue. Pour affecter une équipe de reprise, compare les volumes par cause. Pour contrôler le risque d’erreur, compare des taux calculés sur des populations comparables. Pour savoir si l’erreur vient d’apparaître, conserve une série dans le temps. Un classement par volume efface cet ordre. Sur le graphique p. 234, la catégorie principale regroupe 34 des 70 erreurs, soit environ 48,57 %. La droite descendante ne mesure pas un cumul. Pour obtenir un Pareto, additionne à chaque étape la part de la catégorie suivante jusqu’à 100 %.

Dans un export EAM fictif, classe chaque ordre de travail selon sa priorité finale. Inscris les niveaux faible, moyen et élevé dans la première colonne, les nombres du jour dans la deuxième (12, 8, 4) et ceux de nuit dans la troisième (3, 5, 4). Garde cet ordre ordinal. Avec des catégories sans ordre naturel, classe éventuellement les effectifs par ordre décroissant. Si la question porte sur la concentration des pertes, le cumul d’un Pareto apporte une information supplémentaire.

Sélectionne le tableau avec ses en-têtes. Insère des barres horizontales pour les libellés longs, des colonnes verticales pour une suite de périodes. Des séries juxtaposées comparent jour et nuit. Empilées, elles additionnent les postes par priorité. Empilées à 100 %, elles montrent la composition à chaque priorité et masquent le volume. Ne sélectionne pas une colonne de totaux en plus des composantes. Vérifie le zéro, les unités et les couleurs. Inscris zéro pour une catégorie effectivement vide. Laisse une donnée non relevée comme manquante et indique cette limite. Une perspective 3D rend les longueurs difficiles à comparer.

**Les deux équipes ont chacune quatre ordres de priorité élevée. Ces ordres ont-ils la même place dans leur activité ?**

<details><summary>Correction</summary>

Le jour totalise 12 + 8 + 4 = 24 ordres et la nuit 3 + 5 + 4 = 12. Les proportions sont 4/24 ≈ 16,7 % et 4/12 ≈ 33,3 %. Pour les visualiser, place les postes en lignes et les priorités en colonnes, puis empile à 100 %. Évite de déduire une différence de performance sans comparer le type de demandes reçues.

</details>

#### Le pourcentage conserve les contraintes du comptage

*CSSC · Green · CSSC Green v2.0, ch. 14, p. 181–184 · B162 et B163*

Pose deux questions distinctes. Quelles valeurs peut prendre la variable ? Quelles opérations ont du sens ? Une durée sous-jacente est continue même si le logiciel l’arrondit. Le nombre de reprises est quantitatif discret. Une décision accepté ou refusé est binaire. Sur 20 contrôles, le taux de refus avance par pas de 1/20 = 5 points. Écrire un pourcentage ne suffit donc pas à créer une variable continue, contrairement à une lecture trop large de la p. 182.

Un code de dépôt est nominal. Compare les effectifs et repère la catégorie la plus fréquente. La priorité basse, moyenne ou haute est ordinale. On peut ordonner les observations et identifier une catégorie médiane, mais aucun écart constant n’est garanti. Sur une échelle d’intervalle, par exemple en degrés Celsius, soustraire a du sens. Sur une échelle de rapport comme le temps écoulé, zéro indique une durée nulle et 20 minutes représentent deux fois 10 minutes.

Conserve la mesure numérique et la règle de classement quand elles sont disponibles. La mesure permet de recalculer la conformité après un changement de seuil. La décision seule ne rend pas la mesure d’origine. Pour comparer des catégories utilise des barres, pour la forme des durées un histogramme et pour une dérive une série chronologique.

**Un atelier enregistre le numéro de machine, une note de priorité de 1 à 4 et un nombre de pannes. Peut-on dire que 4 vaut deux fois 2 dans chaque colonne ?**

<details><summary>Correction</summary>

Seul le nombre de pannes justifie ce rapport pour des nombres d’événements. Compare aussi l’exposition avant de parler de fréquence. La machine 4 est une étiquette et la priorité 4 est une position dans un ordre défini localement.

</details>

#### Construire le bon graphique à partir d’une même table

*CSSC v2, ch. 18, pp. 233–249 et 255–259*

Deux dépôts traitent 100 et 400 commandes. Il y a 8 retards au premier et 16 au second. Une barre par effectif répond à la charge de traitement et classe le second devant le premier. Un taux mesure autre chose. 8/100 = 8 %, 16/400 = 4 %. Une barre empilée à 100 % peut représenter ponctuels et tardifs dans chaque dépôt. Affiche les volumes pour ne pas effacer l’écart d’exposition.

Dans Excel, réserve des colonnes à la période, au site, au total et aux retards. Calcule le taux ligne par ligne. Pour regrouper, divise la somme des retards par la somme des commandes. Pour étudier l’effet de charge, trace les couples volume et taux par période dans un nuage XY. Un secteur représente une part d’un même total. Évite d’y comparer deux pourcentages calculés sur des bases différentes. Les effets 3D peuvent fausser les proportions apparentes.

**Le regroupement donne-t-il 6 % ?**

<details><summary>Correction</summary>

Le taux sur les commandes est (8+16)/(100+400) = 24/500 = 4,8 %. Le résultat 6 % est la moyenne des deux taux avec poids identiques par dépôt. Annonce l’unité qui reçoit le poids.

</details>

#### Construire un graphique reproductible dans un tableur

Place une observation par ligne avec date, équipe, type d’actif, durée et statut. Préserve la feuille brute. Contrôle les unités et distingue cellule vide et zéro. Une variable catégorielle se résume par effectif ou proportion. Une mesure continue se répartit dans des intervalles. Une relation entre mesures exige des paires sur la même ligne.

Pour 2, 3, 5, 5, 8 et 12 minutes, construis trois classes [0,5[, [5,10[, [10,15[. Compte respectivement 2, 3 et 1 valeurs. Le 5 appartient à la deuxième classe uniquement. Les barres contiguës décrivent ici des classes de même largeur. Si les largeurs changent, l’aire doit représenter la fréquence, ce qui requiert une densité.

Compare ensuite la chronologie et les boîtes par équipe. Un graphique empilé à 100 % renseigne sur la composition, mais masque l’effectif. Affiche le dénominateur et les dates. Vérifie qu’un filtre ne coupe pas la dernière ligne lors de la mise à jour.

*CSSC ch. 18, p. 232 s. · ASQ Green III.D.4*

**Pourquoi un histogramme peut-il masquer une dérive ?**

<details><summary>Correction</summary>

Il oublie l’ordre des observations. La même série triée ou mélangée donne les mêmes effectifs par classe. Revenir aux dates pour évaluer la stabilité.

</details>

**Distribution par classes**

Regroupe les durées sur des intervalles et regarde si les pics persistent quand la largeur change. Une double population peut justifier une analyse par équipe avant tout calcul global.

2.2.4 / III.D.1,4

Une variable nominale décrit des catégories sans ordre (type de panne) ; ordinale a un ordre sans intervalle nécessairement égal (gravité). Une quantitative discrète compte des événements, une continue mesure une grandeur. L'échelle d'intervalle a des différences interprétables sans zéro absolu (Celsius) ; celle de rapport a un zéro significatif (durée). Le type de donnée oriente graphique et test.

Histogramme : distribution quantitative par classes ; bar chart : catégories ; boxplot : médiane, quartiles et points atypiques ; run chart : évolution chronologique ; scatter plot : relation entre deux variables ; Pareto : catégories ordonnées et cumul. L'ordre temporel est perdu dans un histogramme.

Choisis axes, unités et classes explicites. Une valeur atypique peut être réelle, une erreur de mesure ou un cas hors périmètre ; investigue avant exclusion. La règle 1,5 IQR signale des points à examiner, pas des erreurs certaines.

Choisir le visuel selon la question. Une barre par catégorie compare les nombres de défauts. Un graphique circulaire demande des parts exclusives d’un même total et devient peu lisible avec de nombreux segments. Un run chart place les observations dans le temps. Une feuille de relevé (check sheet) définit les cases et les occasions de compter. Pour un histogramme manuel, fixe des bornes sans chevauchement et vérifie que la somme des fréquences retrouve la taille de l’échantillon.

Histogramme reproductible au tableur. Entre 11, 12, 12, 18, 21, 29 dans A2:A7. Écris 10, 15, 20, 25, 30 dans B2:B6. Avec les fonctions anglaises, saisis =COUNTIFS($A$2:$A$7,">="&B2,$A$2:$A$7,"<"&B3) puis recopie jusqu’à C5 à partir de C2. Les quatre effectifs sont 3, 1, 1, 1. Dessine quatre colonnes adjacentes sur les intervalles de même largeur. Une valeur de 30 nécessiterait ici une classe de plus.

**Exemple** · Délai continu, nombre d'erreurs discret, classe nominale, priorité ordinale. Utilise histogramme pour le délai, Pareto pour les motifs, run chart pour les dates.

**Compare les distributions de délai de trois ateliers.**

<details><summary>Correction</summary>

Boxplots par atelier, volumes et histogrammes si nécessaire. Vérifier conditions et mix avant comparaison.

</details>

**Avec 11, 12, 12, 18, 21, 29 minutes, construis une représentation conservant les valeurs et calcule la fréquence cumulée à 18.**

<details><summary>Correction</summary>

Dans un diagramme tiges et feuilles, la tige 1 reçoit les feuilles 1, 2, 2, 8 et la tige 2 reçoit 1, 9. La clé indique que 2 suivi de 1 représente 21. Quatre valeurs sur six sont au plus égales à 18. Un histogramme regroupe les valeurs en classes et perd ce détail. Pour des classes inégales, utilise la densité de fréquence.

</details>

## M03 · Moyenne, médiane, variance et écart-type

#### Lire une dispersion sans perdre de vue la cible

*CSSC · Yellow + Green · CSSC ch. 6, p. 67–74 · NIST/SEMATECH §1.3.5.6, Measures of Scale*

Le magasin annonce un délai de préparation de 10 minutes. Deux séries ont cette moyenne. La première vaut 10, 10, 10 minutes et la seconde 4, 10, 16. Une ligne verticale placée à la moyenne sur un graphique des durées traverse un premier groupe très serré et un second groupe étalé. Si la promesse est de livrer en huit minutes maximum, la première équipe rate pourtant toutes ses commandes. Il faut examiner ensemble le centrage, la dispersion et les exigences.

Pour la seconde série, calcule la moyenne (4 + 10 + 16) ÷ 3 = 10. Les écarts signés −6, 0, +6 s’annulent. Les carrés 36, 0, 36 donnent une somme de 72 min². Si ces trois retraits forment toute la population étudiée, la variance σ² vaut 72 ÷ 3 = 24 min². La racine carrée ramène aux minutes, σ ≈ 4,899 min.

Si ces observations représentent un échantillon de retraits indépendants issus du même processus, la moyenne x̄ est estimée. Deux écarts déterminent le troisième puisque leur somme vaut zéro. On dispose donc de n − 1 degrés de liberté. La variance corrigée s² = 72 ÷ (3 − 1) = 36 min² donne s = 6 min. C’est la variance qui bénéficie de la correction de biais. L’écart type reste sensible aux extrêmes. Une série complète de relevés erronés reste biaisée.

Avec Excel en anglais, entrer les valeurs en A1:A3 puis comparer =STDEV.S(A1:A3) et =STDEV.P(A1:A3). L’ancienne fonction STDEV citée p. 73 correspond à l’échantillon. Contrôle du manuel p. 69–72, avec 1 496,4 pour somme des carrés et 15 notes, les arrondis au millième donnent 9,988 pour σ et 10,339 pour s. Pour les neuf durées p. 72, s ≈ 0,720 min. Conserver les décimales jusqu’au résultat.

**Un affichage ajoute systématiquement deux minutes aux durées 4, 10 et 16. Quelles statistiques changent ?**

<details><summary>Correction</summary>

La série devient 6, 12, 18. Sa moyenne passe à 12. Les écarts autour de 12 restent −6, 0 et +6. Les deux écarts types sont donc inchangés. Un tel biais peut faire changer la décision de conformité sans alerter sur la dispersion.

</details>

#### Calculer la dispersion avec des données brutes

Pour 2, 4, 4, 6 et 9 minutes, la somme vaut 25. La moyenne est 5 et la médiane 4. Les écarts à 5 sont −3, −1, −1, 1 et 4. Leur somme nulle masque la dispersion. Les carrés 9, 1, 1, 1 et 16 donnent 28.

Si les cinq valeurs forment toute la population descriptive, variance = 28/5 = 5,6 minutes carrées. Pour estimer la variance de la population à partir d’un échantillon indépendant, la moyenne estimée impose une contrainte aux écarts. Divise par n−1 = 4. La variance estimée vaut 7 et l’écart-type √7 ≈ 2,65 minutes.

*CSSC ch. 6 et 19*

**Que change le remplacement du 9 par 29 ?**

<details><summary>Correction</summary>

La somme augmente de 20. La moyenne passe à 45/5 = 9. La médiane reste 4. Vérifier la valeur extrême avant toute exclusion et examiner la queue de distribution si elle affecte le service.

</details>

**Dispersion centrale**

Soustrais le premier quartile au troisième selon une convention annoncée. Cette étendue résiste à quelques valeurs extrêmes mais elle ne mesure ni les délais les plus longs ni le niveau moyen.

2.2.1–2 / III.D.3

La moyenne est la somme/n ; la médiane est la valeur centrale des données triées, ou la moyenne des deux centrales pour n pair. Le mode est le plus fréquent. La moyenne est sensible aux extrêmes ; la médiane décrit souvent mieux un délai asymétrique. Range=max−min ; IQR=Q3−Q1. Les conventions de quartiles varient selon le logiciel.

La variance de population est la moyenne des carrés des écarts à la moyenne ; la variance d'échantillon s²=somme des (xi−x̄)²/(n−1), estimateur de variance sous hypothèses classiques. L'écart-type s est sa racine et a l'unité d'origine. Le coefficient de variation s/x̄ est utile pour des grandeurs positives sur une échelle de rapport mais instable près de zéro.

Décris centre, dispersion, forme et taille d'échantillon ensemble. Deux ateliers avec même moyenne peuvent avoir des retards extrêmes très différents. Une moyenne mensuelle sans volume peut être trompeuse : pondère par nombre d'unités pour combiner les groupes.

**Exemple** · Durées 2,3,3,4,8 : moyenne 4, médiane 3, range 6 ; écarts −2,−1,−1,0,4 ; somme carrés 22 ; variance échantillon 5,5 et s≈2,35.

**Calcule moyenne, médiane et s pour 4,6,8.**

<details><summary>Correction</summary>

Moyenne=6 ; médiane=6 ; s²=(4+0+4)/2=4 ; s=2.

</details>

**Pour la série entière [2 | 4 | 4 | 6 | 9], calcule moyenne, médiane, mode et variance d’échantillon.**

<details><summary>Correction</summary>

La somme vaut 25. Autour de la moyenne 5, les écarts sont −3, −1, −1, 1, 4 et leurs carrés totalisent 28. La variance estimée vaut 28/(5−1) = 7 et s ≈ 2,65. La médiane et le mode valent 4. Si les cinq valeurs constituent toute la population décrite, la variance descriptive avec diviseur 5 vaut 5,6.

</details>

## M04 · Probabilités, distributions et normalité

#### Dimensionner une permanence avec la bonne queue de Poisson

*CSSC · Green · CSSC ch. 21, p. 334–340 · B216 Green · NIST/SEMATECH §1.3.6.6.19*

Un service reçoit en moyenne cinq demandes par heure. Dans un processus de Poisson homogène, le taux λ est stable et les comptes sur intervalles disjoints sont indépendants. Pendant t = 2 heures, le nombre attendu μ vaut λt = 10. Le compte X est quantitatif discret. Il a pour moyenne et variance μ sous le modèle. Une fréquence par heure ne suffit pas à démontrer ces hypothèses. Les 25 nombres d’erreurs p. 335–336 totalisent 144 événements sur 25 heures, soit 5,76 par heure. Des comptages agrégés ne restituent pas les dates réelles des événements. Les repères de taille d’échantillon ou de probabilité de la page 337 ne définissent pas la loi.

Pour exactement k demandes, P(X = k) = exp(−μ) × μ^k/k!. Ainsi P(15) = exp(−10) × 10¹⁵/15! ≈ 0,03472. Pour au moins 15, cumule les probabilités de 0 à 14 et soustrais cette somme de 1. À la main, commence par P(0) = exp(−10) ≈ 0,0000454. Chaque barre suivante s’obtient en multipliant la précédente par 10/(k+1), où k est le rang actuel. Garde la précision jusqu’à la fin.

La somme jusqu’à 14 vaut environ 0,91654. Attention à la notation page 338. Le complément de « 14 au plus » est « 15 ou plus », comme l’indique le texte p. 339. Si la question dit strictement plus de 15, enlève encore la probabilité de 15, ce qui donne environ 4,87 %. Le risque d’au moins 15 arrivées vaut, lui, 0,08346, soit 8,35 %. À moyenne élevée, les barres prennent une silhouette presque normale mais restent discrètes. Recherche les pics par créneau, les arrivées en grappes et les expositions différentes avant d’utiliser un taux unique.

**La probabilité calculée décrit-elle aussi le risque de trouver 15 personnes simultanément en attente ?**

<details><summary>Correction</summary>

Les arrivées sur deux heures et la file à un instant donné sont différentes. La file dépend aussi de l’état initial, de la durée du service et des ressources disponibles. L’exemple de la page 338 suppose un modèle de Poisson pour le nombre en attente. Il faut le justifier séparément ou utiliser un modèle de file adapté.

</details>

#### Du risque unitaire à la probabilité d’un lot touché

*CSSC · Green · CSSC ch. 21, p. 327–333 · B214–215 Green · NIST/SEMATECH §1.3.6.6.18*

Un poste prépare 20 dossiers. Chaque dossier peut être accepté ou rejeté. On appelle succès statistique le rejet puisque c’est l’événement compté. Si la probabilité p de rejet vaut 0,05 à chaque essai et si les essais sont indépendants, le nombre X de rejets suit une binomiale. Sa moyenne np vaut 1. Sa variance np(1−p) vaut 0,95. La moyenne ne garantit pas un rejet dans chaque lot.

Pour obtenir exactement k rejets, une séquence donnée a la probabilité p^k × (1−p)^(n−k). Les k positions peuvent être choisies de C(n,k) = n! ÷ [k!(n−k)!] façons. La factorielle multiplie les entiers positifs jusqu’au nombre indiqué et 0! = 1. Pour k = 4, C(20,4) = (20 × 19 × 18 × 17)/(4 × 3 × 2 × 1) = 4 845. Multiplie par 0,05⁴ et 0,95¹⁶ pour obtenir environ 0,01333, soit 1,33 %.

Pour le lot de 20 de la page 329, la première barre vaut 0,95²⁰ ≈ 35,85 %. La suivante vaut 20 × 0,05 × 0,95¹⁹ ≈ 37,74 %. Avec plusieurs lots sans rejet, examine l’échantillonnage, la détection et les changements réels du processus. Si les dossiers proviennent tous d’un même fichier erroné, l’indépendance est douteuse. En tirage sans remise dans une petite population connue, examine l’hypergéométrique.

**La page 333 considère 20 unités indépendantes de risque unitaire 0,00621. Distingue exactement une unité défaillante et au moins une.**

<details><summary>Correction</summary>

P(0) = 0,99379²⁰ ≈ 0,88286. P(1) = 20 × 0,00621 × 0,99379¹⁹ ≈ 0,11034. P(X ≥ 1) = 1 − P(0) ≈ 0,11714. La différence P(X ≥ 2) vaut environ 0,00680, soit 0,68 %. Le client qui refuse tout lot touché s’intéresse aux 11,71 %, pas aux seuls 11,03 %.

</details>

#### Distinguer une aire sous la courbe d’une barre de comptage

*CSSC · Green · CSSC ch. 21, p. 312–315 et 319 · B209–210 Green · NIST/SEMATECH §1.3.6.6.7*

Choisis la variable avant de choisir la loi. Une durée continue peut prendre des valeurs intermédiaires même lorsque l’horloge arrondit à la minute. Pour une densité, la probabilité entre deux valeurs est une aire. La hauteur seule n’est pas une probabilité. Pour un nombre d’arrivées, les valeurs possibles sont des entiers. Chaque barre d’une loi discrète donne la probabilité d’un compte précis.

La normale est symétrique autour de μ et son écart-type σ fixe l’étalement. Si μ = 2 heures et σ = 2 heures, le zéro se trouve à (0 − 2)/2 = −1 écart-type. Environ 15,87 % de la masse serait négative. Cette hypothèse mérite d’être écartée pour un temps d’attente strictement positif. Un effectif élevé ne rend pas les durées normales. Sous les conditions classiques d’indépendance, de loi commune et de variance finie, le théorème central limite concerne les moyennes standardisées.

Une distribution d’apparence symétrique peut avoir des queues trop lourdes. Compare les quantiles observés aux quantiles théoriques. Un test du χ² d’adéquation compare les effectifs observés et attendus dans des classes couvrant tout le domaine. Pour la classe de bornes a et b, l’effectif attendu vaut n × [F(b) − F(a)], où F est la probabilité cumulée et n l’effectif total. Regroupe au besoin des classes trop peu remplies, tiens compte des paramètres estimés et distingue le test de la loi du χ² qui sert de référence. Voir A13, chapitre 19.

Pour des arrivées de Poisson homogènes à un taux de 0,5 par heure, l’attente T jusqu’à la prochaine arrivée est exponentielle. Sa survie vaut P(T > t) = exp(−0,5t). La moyenne vaut 1/0,5 = 2 heures et la médiane ln(2)/0,5 ≈ 1,386 heure. La densité décroît dès zéro. Compare les queues empiriques au modèle, vérifie le taux selon le créneau et considère l’incertitude d’estimation avant de prédire une attente extrême.

**Quelle est la probabilité d’attendre entre une et trois heures ?**

<details><summary>Correction</summary>

Soustrais les deux probabilités de survie. exp(−0,5) − exp(−1,5) ≈ 0,60653 − 0,22313 = 0,38340, soit 38,34 %. Pour une loi continue, inclure ou exclure les deux points limites donne la même aire.

</details>

#### Green · Densité, intervalle et quantile dans Excel

*CSSC · Green · CSSC ch. 19, pp. 287–288 · Microsoft Support, NORM.DIST et NORM.INV · NIST §1.3.6.6.1*

Supposons pour cet exercice une masse X normale de moyenne 48,778 livres et d’écart-type 11,444 livres. Il s’agit d’une hypothèse de calcul. À x = 50, la valeur standardisée est z = (50 − 48,778)/11,444 ≈ 0,1068. La fonction cumulative F(50) vaut environ 0,54252. La probabilité de dépasser 50 vaut 1 − 0,54252 = 0,45748, soit environ 45,75 %.

Attention au passage p. 287. Avec FALSE, NORM.DIST renvoie une densité d’environ 0,03466 par livre. Pour une variable continue, la probabilité d’une masse réelle exactement égale à 50 est nulle. Si une balance arrondit à la livre la plus proche, l’affichage 50 correspond à un intervalle. Sa probabilité vaut F(50,5) − F(49,5) ≈ 0,03465. Sa proximité avec la valeur numérique de la densité vient ici de la largeur d’une livre.

Pour obtenir le seuil dépassé par 80 % des colis, cherche les 20 % situés à gauche. Dans Excel anglais, =NORM.INV(0.2,48.778,11.444) donne environ 39,15 livres. La mention de NORMDIST avec trois arguments p. 288 est une coquille. Le quantile inverse prend une probabilité en entrée et renvoie une masse. La fonction cumulative fait le trajet opposé.

**Quel seuil serait dépassé par seulement 20 % des colis ?**

<details><summary>Correction</summary>

Cherche le 80e percentile. Par symétrie autour de 48,778, il vaut environ 2 × 48,778 − 39,1465 = 58,4095 livres. La valeur est au-dessus de la moyenne, ce qui confirme le sens du calcul. Les résultats restent conditionnels au modèle et aux estimations de l’échantillon.

</details>

#### Green · Choisir la population avant de choisir la loi

*CSSC · Green · CSSC ch. 19, pp. 260–262 et 274–275*

La statistique descriptive résume les données présentes. L’inférence vise une population plus large. Si deux pièces sur les cent pièces d’une heure sont défectueuses, la proportion observée est 2 %. Une pièce tirée uniformément dans ce lot a cette probabilité de défaut. Pour prédire la semaine prochaine, vérifie que les équipes, produits et conditions futurs sont représentés et que le procédé reste comparable.

Une issue est un résultat élémentaire. Un événement regroupe des issues. La division du nombre d’issues favorables par le nombre total suppose des issues équiprobables. Sur vingt dossiers, trois ont un retard seul, deux une erreur seule et un les deux. La probabilité d’au moins une anomalie lors d’un tirage uniforme vaut (3 + 2 + 1)/20 = 0,30. En additionnant directement les quatre retards et les trois erreurs, le dossier commun serait compté deux fois.

Pour un nombre d’unités défaillantes sur un effectif fixé, vérifie les hypothèses binomiales. Pour une mesure continue issue d’effets additifs, une loi normale peut être plausible. Examine la stabilité et les groupes avant de rassembler les valeurs. Sous une normale, les intervalles centrés à un, deux et trois écarts-types couvrent environ 68,27 %, 95,45 % et 99,73 %. Ces proportions décrivent le modèle et ne s’imposent pas exactement à chaque échantillon.

**Deux dossiers sont tirés sans remise. Quelle est la probabilité qu’ils présentent tous deux au moins une anomalie ?**

<details><summary>Correction</summary>

Le premier a six chances sur vingt. Après son tirage favorable, cinq des dix-neuf dossiers restants ont une anomalie. La probabilité conjointe vaut (6/20) × (5/19) = 30/380 ≈ 7,89 %. Prendre 0,30² supposerait une probabilité conditionnelle inchangée.

</details>

#### Vérifier si une loi normale est un modèle défendable

La loi normale est symétrique et déterminée par une moyenne μ et un écart-type σ positif. Le score z = (x − μ)/σ mesure la distance à la moyenne en écarts-types. Si μ = 50 et σ = 5, une limite à 60 correspond à z = 2. La table cumulative donne environ 0,97725 à gauche. La probabilité à droite est 1 − 0,97725 = 0,02275.

Vérifie d’abord la stabilité et les groupes mélangés. Sur un diagramme quantile-quantile, classe les observations et associe chaque rang i à une probabilité, par exemple (i − 0,5)/n. Compare la valeur observée au quantile théorique correspondant. Une droite approximative soutient le modèle. Examine les queues, les ruptures et la taille de l’échantillon avant d’utiliser une extrapolation rare.

Un test de normalité peu puissant peut manquer un écart. Sur une très grande série, il peut relever une différence de faible impact opérationnel. En régression, vérifie la distribution des erreurs conditionnelles au moyen des résidus.

*CSSC ch. 19 · NIST §1.3.3.21*

**Des délais positifs sont très dissymétriques. Peut-on appliquer la normale parce que n dépasse 30 ?**

<details><summary>Correction</summary>

La convergence de la moyenne ne rend pas les délais individuels normaux. Examiner un modèle positif, des quantiles empiriques et leur incertitude.

</details>

**Adéquation à la normale**

Trie les observations et associe-les aux quantiles théoriques. Une courbure systématique mérite enquête. Une droite approximative ne démontre ni indépendance ni stabilité temporelle.

2.2.3 · 3.1.2 / III.B–C

Une probabilité est comprise entre 0 et 1. Pour événements indépendants, P(A et B)=P(A)P(B) ; pour événements quelconques P(A ou B)=P(A)+P(B)−P(A et B). Indépendance n'est pas exclusion mutuelle. La probabilité conditionnelle exprime A sachant B.

Normale : distribution continue symétrique définie par μ et σ, environ 68%,95%,99,7% à ±1,2,3σ ; z=(x−μ)/σ. Binomiale : nombre de succès parmi n essais indépendants avec p constant ; moyenne np, variance np(1−p). Poisson : nombre d'événements dans une exposition sous hypothèses de taux constant et indépendance ; moyenne et variance λ. Exponentielle : temps entre événements d'un processus de Poisson homogène ; Weibull utile pour certaines durées de vie. Lognormale ou gamma peuvent modéliser des délais asymétriques.

Inspecte histogramme et Q-Q plot et interprète Shapiro-Wilk ou Anderson-Darling avec prudence : petit n peu puissant, grand n détecte écarts minimes. Le choix du modèle dépend du mécanisme, de l'usage et des résidus. Ne suppose pas une normale sur des comptes rares.

**Exemple** · Délai normal μ=10 h, σ=2 h ; 14 h a z=2. Deux événements indépendants de probabilités 0,1 et 0,2 ont probabilité conjointe 0,02.

**Probabilité de défaut 5% sur 100 unités indépendantes : nombre attendu et variance ?**

<details><summary>Correction</summary>

Binomiale : np=5, variance=4,75.

</details>

**Compare la probabilité d’aucun événement pour dix essais indépendants de risque 0,1 et pour un comptage de Poisson de moyenne 1.**

<details><summary>Correction</summary>

La binomiale donne (1−0,1)¹⁰ ≈ 0,349. La loi de Poisson donne exp(−1) ≈ 0,368. Même espérance, modèles différents. La première borne le nombre de succès à dix. La seconde modélise des événements sur une exposition. Une normale est continue. Un graphique quantile-quantile compare les quantiles observés aux quantiles théoriques et révèle notamment les écarts dans les queues.

</details>

## M05 · Échantillonnage, biais et taille d'échantillon

#### Prévoir les effectifs de deux équipes indépendantes

*CSSC · Green · CSSC Green v2.0, ch. 23, p. 378–381 · NIST §1.3.5.3*

Reprends les durées du chapitre 22. Le manuel planifie la comparaison avec un écart type commun de 5,83 minutes. C’est une hypothèse de calcul, à confronter à la variabilité réelle. L’objectif est de détecter une différence positive de 2 minutes avec une puissance de 80 % et un seuil de 5 % unilatéral.

Avec n mesures par groupe et deux groupes indépendants de même dispersion, la variance de l’écart des moyennes vaut σ²/n + σ²/n = 2σ²/n. Le facteur deux vient des deux moyennes estimées. L’approximation normale donne n ≈ 2 × [(1,645 + 0,842) × 5,83 ÷ 2]². Avec les quantiles non arrondis, le résultat est 105,07. Le calcul t avec variance commune et 2n − 2 degrés de liberté confirme 106 par groupe, soit 212 au total. Pour 90 %, il faut 147 par groupe.

Les 34 mesures par équipe du cas initial donnent une puissance d’environ 40,33 % pour 2 minutes et 17,24 % pour 1 minute. Ce calcul de sensibilité porte sur des alternatives précises. Il ne chiffre pas la probabilité que la décision prise dans le chapitre 22 soit fausse.

**Comment agir si les mesures proviennent toutes de deux seuls techniciens réalisant chacun 106 tâches ?**

<details><summary>Correction</summary>

Le nombre de tâches correspond à la cible numérique mais les tâches d’un même technicien peuvent être corrélées. L’effet technicien se confond avec l’effet équipe. Échantillonne plusieurs techniciens, jours et tâches comparables, puis recalcule les effectifs avec la structure de dépendance retenue. Un effectif élevé ne répare pas une absence de représentativité.

</details>

#### Dimensionner la baisse d’un taux de saisie erronée

*CSSC · Green · CSSC Green v2.0, ch. 23, p. 376–377 · NIST §7.2.4.2*

Dans un magasin fictif, le taux d’erreur de référence est fixé à 8 %. On veut détecter une baisse à 3 %. L’effet vaut 5 points, soit une réduction relative de (8 − 3) ÷ 8 = 62,5 %. Le test porte sur un taux inférieur à 0,08. On peut aussi compter les réussites et poser une hausse de 0,92 vers 0,97. Choisis une seule convention et conserve-la pour le sens du test.

Avec α = 0,05 unilatéral et une puissance cible de 80 %, l’approximation normale utilise les quantiles 1,645 et 0,842. Multiplie le premier par √(0,08 × 0,92), soit environ 0,4463 après multiplication. Multiplie le second par √(0,03 × 0,97), soit environ 0,1436. Additionne, divise par 0,05 et élève au carré. Avec les quantiles non arrondis, n ≈ 139,15, soit 140. Pour 90 %, remplace 0,842 par 1,282. On trouve 176,81, soit 177.

Si la décision finale utilise une loi binomiale exacte, vérifie la puissance avec la règle exacte. Sur 140 essais, au plus cinq erreurs donnent sous 8 % une probabilité cumulée de 2,84 %. En autorisant six erreurs, elle passe à 6,29 %, au-dessus de 5 %. La règle exacte non randomisée retient donc cinq. Sous 3 %, elle rejette avec une probabilité de 75,52 %. La discrétisation explique pourquoi la puissance diffère de l’approximation.

**Une baisse statistiquement démontrée par rapport à 8 % garantit-elle un taux inférieur ou égal à 3 % ?**

<details><summary>Correction</summary>

Non. Le taux de 3 % est ici l’alternative utilisée pour dimensionner l’étude. Pour conclure sur l’objectif absolu, construis une borne supérieure unilatérale adaptée et compare-la à 3 %. Si les deux méthodes sont évaluées en parallèle, dimensionne une comparaison à deux groupes et tiens compte du regroupement par opérateur.

</details>

#### Le piège des unités dans le test t à un échantillon

*CSSC · Green · CSSC Green v2.0, ch. 23, p. 373–376 · NIST §7.2.2.2*

Le champ Differences du cas illustré contient 0,5, 1 et 2, avec σ anticipé de 2,2. Les nombres saisis sont des écarts absolus dans l’unité de mesure. Le texte les décrit par endroits comme des multiples de σ. Vérifie les unités avant de reprendre un effectif. Un écart absolu de 0,5 représente 0,5 ÷ 2,2 ≈ 0,227 σ. Un demi-écart type représente 0,5 × 2,2 = 1,1 unité.

Pour une hausse unilatérale à 5 %, teste des effectifs n croissants. Pour chaque n, détermine le quantile à 95 % de la loi t à n − 1 degrés de liberté. Sous le changement prévu, la statistique suit une loi t non centrale de paramètre Δ√n/σ pour des observations normales indépendantes. La puissance est la probabilité de dépasser le quantile. Avec une cible de 90 %, le premier effectif est 168 pour Δ = 0,5 unité et 36 pour Δ = 1,1 unité. Ces résultats diffèrent parce que l’effet étudié change.

**Si seules 18 mesures sont possibles, quelle erreur commettrait un analyste qui annoncerait 23,6 % de puissance pour détecter 0,5 σ ?**

<details><summary>Correction</summary>

Avec 18 mesures et σ = 2,2, la puissance de 23,61 % concerne 0,5 unité. Le calcul à 1,1 unité, donc 0,5 σ, donne 65,21 %. Pour un gain de 2 unités, la puissance atteint 97,99 %. La valeur recherchée doit correspondre au plus petit gain qui changerait la décision.

</details>

#### Préparer le calcul de puissance dans Minitab

*CSSC · Green · CSSC Green v2.0, ch. 23, p. 366–372 et 381 · NIST §7.2.2.2*

Commence par le plan réel. Moyenne contre une cible fixe avec σ connu, choisis 1-Sample Z. Si l’analyse estime σ, dimensionne un test t avec une valeur de planification issue d’un pilote ou de l’historique. Une valeur de 1 sert à explorer des effets standardisés. L’absence de connaissance de σ ne justifie pas à elle seule un test Z, contrairement au raccourci des pages 369–371. Pour un avant/après apparié, prévois la dispersion des différences. Pour des groupes distincts, prévois la taille de chaque groupe.

Adapte le menu au paramètre. Pour comparer une ou deux proportions, documente les probabilités prévues. Pour la dispersion, définis la variance de référence et le rapport à détecter. Pour plusieurs moyennes, indique le nombre de groupes, leur dispersion interne et les écarts attendus. Pour un plan factoriel, identifie les effets et interactions à estimer, les blocs et les répétitions réellement indépendantes.

Dans les captures du manuel, Stat > Power and Sample Size ouvre les calculs. Sélectionne la procédure, précise le sens et α dans les options, puis fournis deux des trois quantités pertinentes, effectif, écart ou puissance. Lis Target Power et Actual Power séparément, car un effectif entier entraîne un arrondi. Vérifie que le logiciel donne un total ou un nombre par groupe. Les libellés peuvent changer avec la version.

**En test Z bilatéral à 5 %, avec σ = 1, combien d’unités indépendantes pour détecter 0,5 unité avec 90 % de puissance ?**

<details><summary>Correction</summary>

Les quantiles normaux sont 1,960 pour 97,5 % et 1,282 pour 90 %. L’approximation donne [(1,960 + 1,282) × 1 ÷ 0,5]² ≈ 42,04. Arrondis à 43, soit environ 90,64 % de puissance selon la loi normale. Si une mesure coûte 26 dollars, cela fait 43 × 26 = 1 118 dollars. Tirer ces mesures uniquement le lundi ne justifie aucune extrapolation à toutes les équipes. Échantillonne les plages concernées.

</details>

#### Dimensionner une collecte représentative

Choisis entre tirage aléatoire simple, stratification, grappes et tirage systématique. La stratification protège les sous-groupes rares. Les grappes réduisent les déplacements mais des observations proches peuvent être dépendantes. Un pas fixe risque de coïncider avec un cycle d’activité. Définis la base de sondage et les refus avant de calculer n.

Pour estimer une proportion avec une demi-largeur e et un quantile normal z, l’approximation simple donne n = z²p(1−p)/e². Sans estimation, p = 0,5 maximise p(1−p). Pour 95 % et cinq points de pourcentage, n = 1,96² × 0,25/0,05² = 384,16, donc 385 réponses. Avec 80 % de réponse attendue, contacter au moins 385/0,8 = 481,25, soit 482 personnes. Cela ne corrige pas un biais de non-réponse.

Pour une population de taille N échantillonnée sans remise, la correction n₀/[1+(n₀−1)/N] s’applique au plan simple. Pour N = 600 et n₀ = 384,16, on obtient environ 234,44, donc 235 réponses. Pour un défaut très rare, revoir l’approximation et le nombre d’événements attendus.

*CSSC ch. 14 et 23 · NIST §3.3.3.3*

**Tu tires autant de dossiers de nuit que de jour alors que la nuit représente 20 % du volume. Comment agréger ?**

<details><summary>Correction</summary>

Pondérer les taux de nuit et de jour par 0,20 et 0,80 pour estimer le taux de l’ensemble. La moyenne simple donnerait trop de poids à la nuit.

</details>

**Échantillonnage par strate**

Divise la population en groupes disjoints et tire au hasard dans chacun. Pour recomposer le taux, utilise la proportion réelle de chaque groupe dans la population cible.

3.2.2 / III.D.2

Un échantillon doit représenter la population d'intérêt. Le tirage aléatoire simple donne à chaque unité une chance connue ; le systématique prélève chaque k-ième unité après un départ aléatoire (attention à la périodicité) ; le stratifié prélève dans des groupes ; le cluster sélectionne des groupes et crée souvent une dépendance intra-groupe. Un échantillon de convenance est rapide mais potentiellement biaisé.

Évite les pseudo-réplications : 100 mesures d'une seule machine ne représentent pas 100 machines indépendantes. La taille dépend de la précision, variabilité, alpha, puissance et effet minimal pertinent. Pour une moyenne, sous approximation normale n≈(zσ/E)² ; pour une proportion n≈z²p(1−p)/E². Arrondis vers le haut et adapte pour population finie, clustering ou non-réponse. p=0,5 maximise la variance lorsque p est inconnu.

Les historiques peuvent être biaisés si les dossiers ouverts sont exclus ou si les opérateurs sous-déclarent les défauts. Documente les limites, complète la collecte et ne prétends pas obtenir plus de précision que la qualité des données.

**Exemple** · Proportion à ±5 points, confiance 95%, p inconnu : 1,96²×0,25/0,05²=384,16, donc 385 dans le modèle indépendant de grande population.

**σ=6 min, précision ±2 min, z=1,96 : taille approximative ?**

<details><summary>Correction</summary>

(1,96×6/2)²=34,57 ; 35.

</details>

**Un site traite 900 dossiers de jour et 100 de nuit. Tu prélèves 50 dans chaque strate et observes 4 % et 20 % de défauts. Estime le taux global.**

<details><summary>Correction</summary>

Le plan surreprésente la nuit pour gagner en précision locale. Pondère les taux selon la population, 0,9×0,04 + 0,1×0,20 = 5,6 %. La moyenne brute de 12 % correspond à un autre mix. Pour planifier une proportion en sondage aléatoire simple, n ≈ z²p(1−p)/e². À 95 %, p = 0,5 et e = 0,05 donnent 385 après arrondi supérieur avant correction de population finie.

</details>

## M06 · Fishbone, 5 Whys et matrice X-Y

#### Green · Construire puis contester un diagramme de causes

*CSSC · Green · CSSC v2, ch. 15, p. 200–204*

Au bout de l’arête centrale, écris un effet mesurable. « Les ordres de travail mobiles sont dupliqués après synchronisation » est plus précis que « la maintenance fonctionne mal ». Si les données le permettent, indique la population, la période et le taux de doublons. Réunis techniciens, administrateur et propriétaire du flux. Demande à chacun de proposer des mécanismes avant de discuter les priorités.

Dans le schéma CSSC, explore les personnes, le processus ou la machine, les intrants et les procédures. Ajoute si utile l’équipement et l’environnement. Une branche peut suivre le raisonnement suivant. La seconde saisie survient car la première n’est pas visible. L’accusé manque car le terminal a perdu la connexion. La procédure demande de réessayer mais ne dit pas comment vérifier si l’enregistrement a déjà été accepté. L’arbre doit encore inclure une autre branche possible, par exemple un import en double du serveur.

Le manuel invite à prolonger les « pourquoi » au moins cinq fois. Utilise cette consigne pour approfondir sans fabriquer une réponse. Dans une matrice de vérification, consigne le problème, chaque hypothèse, sa prédiction, le test, son intérêt, le résultat et la décision. Pour le double envoi, rapproche les journaux horodatés du terminal et du serveur. Un essai en environnement isolé permet de supprimer la connexion à un instant choisi et de comparer à une synchronisation normale. Contrôle les identifiants, les horloges et les autres traitements.

**Les doublons apparaissent après une coupure, mais certains surviennent alors que le terminal est éteint depuis plusieurs heures. Quel statut inscrire ?**

<details><summary>Correction</summary>

La coupure reste une explication partielle à vérifier. Distingue heure de création et heure d’affichage, examine les files d’attente et teste l’import. Ne raye aucune branche sur la seule présence d’une alarme ou d’une procédure. Priorise ensuite selon l’exposition, l’impact et la solidité de la preuve.

</details>

#### Animer les cinq pourquoi sans inventer la cause

*CSSC · Yellow + Green · CSSC ch. 7, p. 89–92*

Réunis un opérateur, le gestionnaire des données et la personne qui reçoit le travail. Affiche un écart délimité. Un ordre arrive sans identifiant de pièce. Pourquoi ? Le formulaire l’a accepté. Pourquoi ? La règle vérifie uniquement les ordres créés au bureau. Pourquoi ? Les imports mobiles utilisent un autre chemin. Pourquoi ? Le scénario mobile manque dans les tests de réception. À chaque réponse, inscris la preuve attendue, par exemple une trace de validation, une règle de configuration ou un cas de test.

Utilise les 5 Whys pour explorer rapidement un flux connu. Une réponse incertaine devient une hypothèse attribuée à un enquêteur. Si deux explications tiennent, ouvre deux branches. Pour des mécanismes multiples ou des conséquences graves, complète avec une analyse structurée des causes et des contrôles. Le nombre cinq ne fixe ni le terme de l’enquête ni le niveau de preuve.

**Un dossier créé au bureau présente la même anomalie. Quelle suite donner à l’atelier ?**

<details><summary>Correction</summary>

Le chemin mobile ne suffit pas à expliquer tous les cas. Vérifie si l’identifiant peut disparaître après la saisie lors d’une synchronisation. Compare l’enregistrement initial et le dernier état. N’engage une correction générale qu’après avoir relié chaque famille de cas à son mécanisme.

</details>

#### Passer d’une cause plausible à une hypothèse réfutable

Le diagramme d’Ishikawa organise les hypothèses. Les cinq pourquoi explorent une chaîne particulière. Changer de branche lorsqu’une explication concurrente reste plausible. Distingue cause d’apparition et cause de non-détection. Pour chaque hypothèse, écris ce que tu devrais observer si elle était vraie et quel résultat la rendrait moins crédible.

Des ordres sont incomplets la nuit. Les utilisateurs évoquent le manque de formation. Vérifie si le même utilisateur réussit sur un autre terminal et si un autre utilisateur échoue sur le terminal suspect. Alterne l’ordre des essais hors production et conserve la même tâche. Examine les droits et la version de l’écran avant de conclure.

*CSSC ch. 7 et 15 · ASQ Yellow IV.B*

**Le défaut suit le terminal pour plusieurs utilisateurs. Quelle étape reste nécessaire ?**

<details><summary>Correction</summary>

Isoler la caractéristique du terminal en cause, la modifier dans un essai autorisé et vérifier la disparition du problème sur de nouveaux cas. Le terminal peut encore confondre réseau, version et configuration.

</details>

**Inventaire des causes possibles**

Inscris un effet précis en tête et classe les mécanismes envisagés. Fais préciser une observation qui pourrait contredire chaque hypothèse. La fréquence des avis ne mesure pas l’effet.

2.1.1,3 / IV.C

Le fishbone d'Ishikawa organise les hypothèses, par exemple 6M : machine, méthode, matière, main-d'œuvre, mesure, milieu. Adapte les catégories aux services. Formule un effet précis au centre et implique des personnes connaissant le travail réel. Les 5 Whys explorent les mécanismes en demandant pourquoi, sans imposer exactement cinq niveaux ni une cause unique ; ne cherche pas un coupable.

La matrice X-Y relie entrées X et sorties Y prioritaires. Attribue poids aux CTQ et scores de relation selon règles convenues ; calcule une somme pondérée pour sélectionner des hypothèses. Ces scores sont des avis structurés, non des mesures de causalité.

Définis les données nécessaires pour vérifier chaque hypothèse : source, mesure, stratification, observations et plan de test. Un facteur plausible peut être faux ; un facteur peu visible peut être déterminant.

Construire une matrice de vérification des causes. Une ligne par hypothèse, avec mécanisme, résultat prédit, observation qui la contredirait, source de données, responsable et conclusion. Exemple, si une rupture de réseau crée des doublons, les créations répétées devraient partager un identifiant initial et suivre un échec d’accusé de réception. Un doublon créé hors de cette séquence oriente vers un second mécanisme.

**Exemple** · Dossiers incomplets : hypothèses formulaire ambigu, référence inconnue, formation, connexion, validation. Une matrice priorise les facteurs selon complétude, délai et sécurité.

**Deux CTQ ont poids 5 et 3. X1 relation 9 et 1 ; X2 relation 3 et 9. Scores ?**

<details><summary>Correction</summary>

X1=48 ; X2=42. X1 à examiner d'abord selon cette matrice, sans conclure causalité.

</details>

**Deux sorties ont pour poids 8 et 2. Les liens supposés de X1 valent 3 et 9, ceux de X2 valent 9 et 1. Construis la matrice X-Y.**

<details><summary>Correction</summary>

L’arête de poisson organise les hypothèses par famille. La matrice les hiérarchise. X1 reçoit 8×3 + 2×9 = 42 et X2 reçoit 8×9 + 2×1 = 74. Pour X2, écris la prédiction observable et le facteur susceptible de créer une fausse association. Recueille ensuite les données contradictoires autant que favorables.

</details>

## M07 · FMEA : analyse des défaillances et priorités

#### Green · Réouvrir l’AMDEC quand le pilote semble réussi

*CSSC · Green · CSSC v2, ch. 17, p. 224–225*

L’équipe vient de supprimer les réaffectations manuelles d’ordres de travail. À la fin du pilote, réunis la personne qui a conçu le changement et les utilisateurs qui le vivent. Pour chaque mode, reprends la cause visée, la recommandation et la preuve de ce qui a réellement été mis en service. Distingue les trois mécanismes. Une prévention qui agit avant l’erreur peut réduire l’occurrence O. Un rapprochement indépendant qui découvre l’erreur avant livraison agit sur D. La gravité S reste celle de l’effet si la défaillance échappe aux contrôles.

Conserve le barème initial et refais le calcul avec des données comparables. Avant, S = 8, O = 6, D = 5 donnent 240. Après, la réaffectation erronée devient plus rare et l’alerte plus fiable. Si les nouvelles notes 3 et 2 sont justifiées, le RPN résiduel vaut 8 × 3 × 2 = 48. Documente la justification. Une division par cinq de cet indice ordinal ne prouve pas une division par cinq du risque réel.

**Le projet devrait-il être clos si l’interface de secours est restée en dehors du pilote ?**

<details><summary>Correction</summary>

Teste le flux de secours. Une panne peut encore réintroduire l’erreur ou créer un nouveau mode de défaillance. Ajoute cette ligne avec propriétaire et échéance, vérifie les exigences critiques puis renvoie les pistes secondaires au portefeuille. Le seul indice de la voie nominale ne permet pas de solder la réserve.

</details>

#### Réévaluer une AMDEC après action

*CSSC · Green · CSSC Green v2.0, ch. 14, p. 178–181 · B160*

Un ordre de travail destiné au banc B est affecté au banc A. La mauvaise affectation est le mode de défaillance. Le retard de remise à disposition est son effet. La proximité des libellés est une cause possible. Séparer ces trois éléments évite de proposer une formation quand le mécanisme vient de l’interface.

Construis une ligne par combinaison pertinente de mode, effet et cause. Inscris la tâche, les contrôles réellement utilisés et les justifications des cotations. Dans la convention CSSC, une détection difficile reçoit une note D élevée. Le nombre de priorité RPN est le produit de la gravité S, de l’occurrence O et de D. Les deux exemples p. 180 donnent 8 × 10 × 7 = 560 et 9 × 1 × 2 = 18. Le deuxième effet reste plus grave. Vérifie séparément les contraintes impératives.

Pour chaque action, précise le responsable, la date, la preuve de mise en service et la manière de tester l’effet. Conserve les trois anciennes notes et les trois nouvelles, y compris O, même si la liste des colonnes p. 179 ne répète pas ce champ. Un contrôle qui repère mieux une erreur déjà commise change d’abord D. Une modification qui empêche sa survenue peut agir sur O. Vérifie qu’elle ne crée pas une autre erreur.

**La cotation initiale vaut S = 8, O = 4 et D = 6. Un contrôle indépendant justifie D = 2. La gravité a-t-elle diminué de deux tiers ?**

<details><summary>Correction</summary>

Avant, 8 × 4 × 6 = 192. Après, 8 × 4 × 2 = 64. L’indice baisse de 128, soit 128 ÷ 192 = 2/3. S reste à 8. Ces notes sont ordinales. La réduction de l’indice ne quantifie ni la baisse du dommage ni une probabilité.

</details>

#### Choisir entre AMDEC de conception et de processus

La DFMEA part de la fonction du produit et de ses interfaces. La PFMEA part de l’étape de fabrication ou de service. Un tag illisible à cause de sa conception et un tag mal apposé peuvent produire le même effet mais exigent des actions différentes. Décris fonction, mode de défaillance, effet, cause et contrôles actuels.

Quand la méthode locale utilise un indice de priorité S × O × D, S mesure la gravité, O l’occurrence et D la difficulté de détection. Les profils 10 × 2 × 3 et 3 × 5 × 4 donnent chacun 60. Les conséquences diffèrent. Traite explicitement la forte gravité, distingue prévention et détection et réévalue après vérification de l’action.

*CSSC ch. 14 · ASQ Green I.C.3 et II.C.7*

**Un contrôle visuel supplémentaire réduit-il automatiquement la gravité ?**

<details><summary>Correction</summary>

Il peut améliorer la détection si son efficacité est démontrée. La gravité de l’effet reste en principe la même tant que cet effet ne change pas.

</details>

**Modes de défaillance du flux**

Décris ce qui échoue, l’effet en aval et le mécanisme déclencheur. Distingue la réduction d’occurrence d’une meilleure détection. Réévalue les risques critiques après l’action.

2.1.4 / I.C.2–3

Failure Modes and Effects Analysis étudie les façons dont un produit ou processus peut échouer, effets, causes et contrôles. Design FMEA étudie la conception ; Process FMEA l'exécution. Commence par fonctions et exigences, identifie modes, effets locaux et finaux, causes, contrôles de prévention et détection. Évalue gravité S, occurrence O et détectabilité D avec des critères convenus. RPN classique=S×O×D ; une détectabilité élevée sur certaines échelles signifie détection difficile.

RPN n'est ni probabilité ni coût. Deux combinaisons peuvent produire même score mais conséquences différentes. Traite gravités critiques et exigences obligatoires indépendamment du classement. Certaines méthodes modernes utilisent des priorités d'action plutôt que le seul RPN.

Attribue actions, responsables, échéances et vérification. Réévalue après mise en œuvre, distingue estimation et preuves. Revois après changements ou incidents.

**Exemple** · Un formulaire associe un mauvais identifiant à un test. Effet : historique incorrect. Causes : saisie libre, confusion, absence de validation. Contrôles possibles : lecture d'identifiant vérifié, validation de correspondance et exception gérée.

**S=9, O=3, D=4 ; après contrôle O=2,D=2. RPN avant/après ?**

<details><summary>Correction</summary>

108 puis 36. Gravité 9 demeure ; vérifier efficacité et critères de risque.

</details>

**Une interface permet de sélectionner deux actifs homonymes. Un agent saute aussi l’étape de confirmation. Distingue DFMEA et PFMEA.**

<details><summary>Correction</summary>

La DFMEA étudie la conception, ici l’ambiguïté des identifiants affichés. La PFMEA étudie l’exécution du travail, ici la confirmation omise. Pour chaque mode, remonte à la cause puis descends vers l’effet client. Deux notes 10×2×3 et 3×5×4 donnent 60 mais les gravités diffèrent. Évalue les effets critiques indépendamment du classement et vérifie les actions avant recotation.

</details>

## M08 · MSA : biais, précision, linéarité et stabilité

#### Déterminer dans quel sens corriger une lecture

*CSSC · Green · CSSC Green v2.0, ch. 14, p. 184–187 · NIST/SEMATECH §2.4 · B164*

Sépare la résolution de l’affichage, la fréquence d’acquisition et la justesse. Pour un intervalle de tolérance total de 5 mm, le repère du dixième donne 5 ÷ 10 = 0,5 mm par graduation. Il ne garantit pas une erreur inférieure à 0,5 mm. Même un appareil précis manque une excursion de deux minutes si les relevés ne la recouvrent jamais.

Répète les mesures de références connues en bas, au centre et en haut de la plage. À chaque niveau calcule le biais moyen, lecture moyenne moins référence. Si le biais varie avec la référence, examine la linéarité. Si la même référence dérive au fil des jours, étudie la stabilité. Isole aussi les effets de montage, d’environnement et d’opérateur. Une erreur de méthode systématique peut biaiser toute la série.

À la page 187, le manuel calcule 8,5 − 0,25 × (8,5 − 5) = 7,625 kg. Ce résultat suppose une correction exprimée en fonction de la lecture. Si au contraire le certificat définit la lecture L selon la masse vraie m, L = 5 + 1,25 × (m − 5), il faut inverser cette relation. Soustrais 5, divise par 1,25 et ajoute 5. Pour L = 8,5 kg, m = 5 + 3,5/1,25 = 7,8 kg. Les coefficients portent sur des grandeurs différentes.

**Comment choisir entre ces deux corrections si le document ne précise pas l’abscisse de la courbe ?**

<details><summary>Correction</summary>

Ne choisis pas le résultat le plus favorable. Retrouve les couples référence et lecture, les unités, la plage et l’incertitude. Vérifie la formule sur un étalon indépendant. Si la fonction reste ambiguë, suspends son usage pour les décisions concernées.

</details>

#### Séparer biais, linéarité et stabilité

Le biais est la différence entre la moyenne de lectures et une référence admise. La précision décrit leur dispersion. La linéarité en MSA étudie l’évolution du biais dans la plage de mesure. La stabilité examine son évolution dans le temps. Une seule série au milieu de la plage ne permet pas de trancher ces quatre questions.

À des références de 10, 50 et 90 unités, les moyennes observées sont 10,2, 50,6 et 91. Biais respectifs +0,2, +0,6 et +1. La pente apparente entre les extrêmes vaut (1−0,2)/(90−10) = 0,01 unité de biais par unité de référence. Mesurer plusieurs fois et examiner l’incertitude avant de conclure à une tendance.

*NIST §2.4 · ASQ Green III.E*

**Un réglage retire 0,6 à toutes les lectures. Quels biais subsistent ?**

<details><summary>Correction</summary>

−0,4, zéro et +0,4. Une correction constante centre ici le milieu mais laisse un effet de plage. Vérifier les références et la méthode sur toute la gamme.

</details>

**Biais selon la plage**

Répète les mesures sur plusieurs références couvrant le domaine utile et examine le biais en fonction de la référence. Un simple décalage constant ne corrige pas une pente du biais.

2.3.1–2 / III.E

Le système de mesure comprend appareil, méthode, opérateur, environnement, logiciel et définition. Accuracy (justesse au sens usuel) décrit proximité avec une référence ; bias est la différence moyenne entre mesure et référence. Precision décrit la dispersion. Repeatability : variation sous mêmes conditions ; reproducibility : variation entre opérateurs ou conditions définies. Linearity examine l'évolution du biais sur la plage ; stability la dérive dans le temps. La résolution doit convenir à la variation ou tolérance étudiée.

Une calibration compare à une référence traçable, mais ne démontre pas à elle seule l'aptitude en utilisation réelle. Mesure des références à différents niveaux et dates, inspecte biais et dispersion. Définis incertitude et conditions pertinentes. Si l'instrument arrondit trop, la dispersion observée peut être artificiellement faible.

En service, la mesure peut être une règle de classification ou un horodatage EAM. Vérifie concordance avec preuves et reproductibilité des décisions.

**Exemple** · Référence 10,00, moyenne 10,30, s=0,02 : biais +0,30 ; mesure précise mais décalée.

**Deux instruments : moyenne 100,0 et 100,8 pour référence 100 ; s=0,5 et 0,1. Compare.**

<details><summary>Correction</summary>

Premier peu biaisé mais moins précis ; second plus précis et biaisé +0,8. Aptitude dépend des tolérances, incertitudes et corrections autorisées.

</details>

**Trois références 10, 50, 90 donnent en moyenne 11, 53, 95. Un décalage fixe de trois suffit-il ?**

<details><summary>Correction</summary>

Les biais sont +1, +3 et +5. Une correction de trois laisserait −2, 0 et +2. Le biais varie avec le niveau, ce qui indique un problème possible de linéarité. Répète aux différents niveaux pour quantifier l’incertitude. Suis aussi une référence dans le temps pour la stabilité. Des lectures très groupées peuvent rester biaisées.

</details>

## M09 · Gage R&R variable et accord attribut

#### Reproduire un classement ou reconnaître la bonne classe ?

*CSSC · Green · CSSC Green v2.0, ch. 14, p. 187–191 · NIST/SEMATECH §2.4 · B165*

Pour des attributs, choisis des cas représentatifs avec des cas frontières et une référence établie indépendamment. Masque les identifiants reconnaissables et l’avis des autres lecteurs. Fais examiner les mêmes pièces à chaque personne au moins deux fois dans un ordre renouvelé. Mesure séparément la répétabilité de chaque personne, l’accord entre personnes et l’accord avec la référence. Décompose les acceptations erronées et les rejets erronés si leurs conséquences diffèrent.

Dans la table p. 189, cinq pièces sur dix ont quatre décisions identiques. Les lecteurs se répètent sur 9/10 et 8/10 pièces. Pour avoir deux décisions correctes sur une même pièce, ils réussissent sur 8/10 et 7/10 pièces. En comptant chaque jugement séparément, ils obtiennent 17/20 et 16/20. Les dénominateurs expliquent la différence. Les dix pièces servent à comprendre le calcul, sans garantir une précision suffisante.

Pour des mesures continues, croise pièces, opérateurs et répétitions lorsque chaque pièce reste mesurable. L’analyse de variance aide à séparer les composantes. La contribution compare les variances, la variation d’étude compare les écarts types, le pourcentage de tolérance compare une largeur de dispersion à l’intervalle spécifié. Le nombre de catégories distinctes indique le pouvoir de discrimination. Les plages p. 190 ont des bornes qui se chevauchent. Documente la règle applicable avant de classer un cas limite.

**Un lecteur classe toujours une pièce défectueuse comme conforme. Quel indicateur peut rester excellent ?**

<details><summary>Correction</summary>

Sa répétabilité peut atteindre 100 % sur cette pièce alors que son accord avec la référence est nul. Revois les exemples limites et la méthode avec le lecteur, puis refais une étude en aveugle sur des pièces inédites.

</details>

#### Pourquoi séparer la variation des pièces de celle des mesures ?

La répétabilité correspond à la dispersion de lectures répétées dans des conditions identiques. La reproductibilité d’une étude croisée évalue notamment l’effet des opérateurs et, selon le modèle, leur interaction avec les pièces. Une interaction indique que l’écart entre opérateurs dépend de la pièce. L’accord sur les moyennes peut alors masquer des inversions individuelles.

Choisis des pièces couvrant la population utile, masque les lectures précédentes et randomise les passages. Chaque opérateur mesure chaque pièce plusieurs fois dans un plan croisé. Un essai destructif appelle souvent un plan imbriqué avec des hypothèses sur les unités comparables. Examine d’abord les étendues, les moyennes et les profils par opérateur. Un appareil peut être répétable et biaisé.

Si les variances indépendantes de répétabilité et de reproductibilité valent 4 et 5 et celle des pièces 91, la variance totale vaut 100. Contribution GRR = 9/100 = 9 %. Rapport des écarts-types = √9/√100 = 30 %. Pour une tolérance de largeur 60 et une convention de six écarts-types, le rapport à la tolérance vaut 6 × 3/60 = 30 %. Cette égalité numérique est accidentelle.

*CSSC ch. 14 · NIST §2.4 · PeopleCert 2.3.3–4*

**Doubler la tolérance change-t-il la dispersion de mesure ?**

<details><summary>Correction</summary>

Non. Le rapport à la tolérance devient 18/120 = 15 %. Le rapport à la variation totale reste 30 %. Toujours préciser le dénominateur et la convention.

</details>

**Précision du système de mesure**

Croise pièces et opérateurs, masque les lectures précédentes et randomise l’ordre. Distingue la part de variance de la part d’écart-type. Une bonne précision ne garantit pas la justesse.

2.3.3–4 / III.E

Un Gage R&R sépare répétabilité et reproductibilité. Un plan croisé typique utilise plusieurs pièces couvrant la variation réelle, plusieurs opérateurs et répétitions, en ordre aléatoire et si possible aveugle. Plan imbriqué possible si mesure destructive. L'ANOVA estime les composantes de variance et interaction opérateur×pièce. σGRR = racine de la somme des composantes pertinentes. La variation totale inclut variation entre pièces. %study variation=100×σGRR/σtotal ; %contribution=100×σGRR²/σtotal² ; %tolerance=100×6σGRR/(USL−LSL), sous convention 6σ. Ce sont des mesures différentes. Les seuils courants <10%, 10–30%, >30% sont des guides contextuels, pas des règles universelles. ndc≈1,41×σpièce/σGRR, tronqué selon méthode, exprime la capacité de discrimination.

Pour un classement attribut, fais évaluer des cas représentatifs plusieurs fois ; compare accord intra, inter-évaluateurs et avec un standard. Le kappa corrige l'accord attendu par hasard mais dépend notamment de la prévalence. Examine faux positifs et faux négatifs, surtout les cas critiques.

Accord attribut. Sur 100 décisions, deux évaluateurs acceptent ensemble 70 pièces et refusent ensemble 10. Chacun en accepte 10 que l’autre refuse. Accord observé 80 %. Chacun accepte 80 %, donc accord attendu selon les marges 0,8²+0,2² = 0,68. Kappa = (0,80−0,68)/(1−0,68) = 0,375. Pour mesurer la justesse, compare séparément à un étalon et distingue faux rejets et fausses acceptations.

Décision attributaire. Pour les deux lectures oui/non d’un même examinateur, mesure la répétabilité. Compare ensuite plusieurs examinateurs pour la reproductibilité, puis chacun à une référence indépendante pour la justesse. Un accord entre personnes ne suffit pas si elles interprètent toutes la même consigne ambiguë. Pour un appareil, le ratio précision/tolérance exprime une largeur de variation choisie pour la mesure divisée par USL−LSL. Indique toujours le multiplicateur utilisé, par exemple six écarts-types.

Atelier Green Belt • Décomposer une étude Gage R&R croisée. Une équipe mesure trois pièces fictives, chaque fois avec les deux mêmes opérateurs et deux répétitions par combinaison. Voici les lectures en millimètres, regroupées pour le calcul après acquisition dans un ordre aléatoire. Pièce 1, A (9, 11) et B (11, 13). Pièce 2, A (19, 21) et B (21, 23). Pièce 3, A (29, 31) et B (31, 33). Le but est de distinguer variabilité de lecture et différences entre opérateurs sans les confondre avec les différences physiques entre pièces.

Étape 1 • Calcule la moyenne de chacune des six paires. Pour A, on obtient 10, 20, 30. Pour B, on obtient 12, 22, 32. Les moyennes par pièce sont donc 11, 21, 31. Les moyennes des opérateurs sont 20 et 22. La moyenne générale est 21. Les deux profils sont parallèles. Pour illustrer un modèle additif à effets aléatoires, on suppose ici des erreurs indépendantes de même variance et une interaction pièce-opérateur négligeable. En pratique, examine cette interaction avant de choisir le modèle.

Étape 2 • Chaque lecture se trouve à une unité de la moyenne de sa paire. La somme des carrés dans les six paires vaut 6×(1²+1²) = 12. L’écart B−A vaut deux pour chaque pièce. Dans le modèle additif, la prévision d’une cellule est moyenne pièce + moyenne opérateur − moyenne générale. Par exemple 11+20−21 = 10 pour A sur la première pièce. Les six prévisions coïncident ici avec les moyennes des cellules. La somme résiduelle reste donc 12. Les degrés de liberté résiduels valent 12−1−(3−1)−(2−1) = 8. Le carré moyen de répétabilité vaut 12/8 = 1,5 mm². Un modèle complet sans regroupement de l’interaction garderait six degrés de liberté pour l’erreur pure et donnerait 12/6 = 2 mm². Annonce le modèle avant de comparer deux logiciels.

Étape 3 • Chaque opérateur fournit six lectures. Somme des carrés opérateur = 6×[(20−21)²+(22−21)²] = 12. Avec un degré de liberté, le carré moyen vaut 12. Soustrais la composante résiduelle, puis divise par le nombre de lectures par opérateur. La variance entre opérateurs est (12−1,5)/6 = 1,75 mm². Chaque pièce apparaît quatre fois. Somme des carrés pièce = 4×[(11−21)²+(21−21)²+(31−21)²] = 800. Divise par deux degrés de liberté pour obtenir 400, puis calcule (400−1,5)/4 = 99,625 mm² de variance entre pièces.

Étape 4 • La variance de mesure vaut 1,5+1,75 = 3,25. La variance totale estimée vaut 3,25+99,625 = 102,875. La contribution en variance vaut 100×3,25/102,875 ≈ 3,16 %. La variation d’étude vaut 100×√(3,25/102,875) ≈ 17,77 %. Pour une tolérance totale fictive de 30 mm, le rapport à la tolérance est 100×6√3,25/30 ≈ 36,06 %. Les trois pourcentages répondent à trois questions. Élargir artificiellement la plage des pièces ferait baisser le deuxième sans améliorer l’appareil. Ce petit échantillon sert au calcul et ne suffit pas pour autoriser un usage industriel.

À refaire sans regarder • Si l’on réduit la tolérance à 15 mm sans modifier les lectures, quelles grandeurs changent ? Les composantes estimées, la contribution et la variation d’étude restent identiques. Le rapport à la tolérance double à environ 72,11 %. Enquête ensuite sur les deux unités de décalage entre opérateurs, par exemple avec une référence connue et une observation du positionnement. Le plan croisé seul ne permet pas de désigner l’opérateur juste.

**Exemple** · σrepeat=0,20 ; σreprod=0,15 indépendantes : σGRR=0,25. Avec σpièces=1, σtotal≈1,031 et %study variation≈24,3%, %contribution≈5,88%.

**σGRR=0,1, tolérance totale 4. %tolerance avec 6σ ?**

<details><summary>Correction</summary>

6×0,1/4×100=15%. Évaluer selon usage et risque.

</details>

**Les composantes indépendantes de répétabilité, reproductibilité et pièce à pièce ont des écarts-types 2, 1 et 4. Quantifie la mesure.**

<details><summary>Correction</summary>

Les variances s’ajoutent. GRR vaut √5 et l’écart-type total √21. La contribution en variance est 5/21 = 23,8 %. Le pourcentage de variation d’étude vaut √(5/21) = 48,8 %. Précise le dénominateur avant de comparer des rapports. En étude croisée, les mêmes pièces sont relues à l’aveugle par chaque opérateur dans un ordre aléatoire. Une mesure destructive peut exiger un plan imbriqué.

</details>

#### Deux contrôleurs d’accord peuvent se tromper

Sur 100 dossiers de maintenance relus à l’aveugle, A et B rejettent ensemble 12 dossiers et en acceptent ensemble 78. A seul en rejette 8 et B seul 2. Mesure leur accord et explique ce qui manque pour autoriser le classement automatique.

<details><summary>Solution et variante</summary>

Accord observé Po = (12 + 78)/100 = 0,90. A rejette 20 %, B rejette 14 %. Sous indépendance des décisions avec les mêmes marges, accord attendu Pe = 0,20 × 0,14 + 0,80 × 0,86 = 0,716. Le kappa de Cohen rapporte l’accord au-delà du hasard au maximum encore possible. κ = (Po − Pe)/(1 − Pe) = 0,184/0,284 ≈ 0,648. L’accord ne mesure pas l’exactitude. Comparer ensuite chaque lecteur à des dossiers de référence arbitrés et séparer faux rejets et fausses acceptations.

Sur 100 dossiers tous acceptés par les deux agents, Po = Pe = 1. Le quotient devient 0/0. Il faut introduire des cas discriminants, puis préciser la prévalence utilisée avant de comparer deux études.

[NIST · 2.4 · contexte R&R, κ illustratif](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc4.htm)

</details>

## M10 · Stabilité, capabilité : Cp, Cpk, Pp, Ppk

#### Green · Retrouver la capabilité à partir de la marge la plus courte

*CSSC · Green · CSSC v2, ch. 17, p. 230–231 · NIST/SEMATECH §6.1.6*

Une installation stable peut produire régulièrement hors tolérance. Distingue l’exigence fixée à l’avance et la dispersion observée. La formule du chapitre suppose deux spécifications, une mesure fiable, une référence stable et une estimation pertinente de l’écart type interne σ. Pour relier l’indice à une probabilité de défaut par la loi normale, vérifie aussi la forme de la distribution.

Avec une limite basse LSL de 3, une limite haute USL de 5, une moyenne de 4,2 et σ = 0,25 dans la même unité, calcule la marge haute (5 − 4,2)/0,25 = 3,2 et la marge basse (4,2 − 3)/0,25 = 4,8. La plus petite distance standardisée vaut 3,2. Cpk = 3,2/3 ≈ 1,07. Le potentiel Cp = (5 − 3)/(6 × 0,25) ≈ 1,33. Le décentrage explique l’écart. Aucune majoration de 1,5 ne figure dans cette définition géométrique de la marge.

Les repères de la page 231 ne garantissent pas la satisfaction d’un client. Vérifie le contrat et l’incertitude de l’estimation. Un objectif Cpk de 1,33 correspond à 3 × 1,33 = 3,99 écarts types, souvent arrondis à quatre.

**Si la moyenne revient exactement à 4 sans changer la dispersion, quelle marge et quel indice obtient-on ?**

<details><summary>Correction</summary>

Les deux marges valent 1/0,25 = 4. Cpk devient 4/3 ≈ 1,33, égal à Cp. Pour aller au-delà, il faut réduire la dispersion dans ce cas à spécifications inchangées.

</details>

#### Pourquoi une grande capabilité potentielle peut cacher un problème

Pour une caractéristique stable approximativement normale, LSL et USL sont les spécifications basse et haute. Cp = (USL−LSL)/(6σ interne). Cpk est le minimum des deux distances de la moyenne aux limites, chacune divisée par 3σ interne. Pp et Ppk emploient l’écart-type global sur la période. Documente la constitution des sous-groupes et le choix de l’estimateur.

Avec limites 10 et 22, moyenne 19 et σ interne = 1,5, Cp = 12/9 ≈ 1,33. Côté supérieur, (22−19)/4,5 = 0,67. Côté inférieur, (19−10)/4,5 = 2. Cpk ≈ 0,67. Si l’écart-type global vaut 2, Ppk = min(3/6,9/6) = 0,50. Étudier le décentrage et la variation entre périodes.

*NIST §6.1.6 · PeopleCert Green 2.4*

**Que devient Cpk si la moyenne revient à 16 avec la même dispersion interne ?**

<details><summary>Correction</summary>

Les distances valent 6 chacune. Cpk = 6/4,5 ≈ 1,33. Ce résultat suppose que le recentrage n’a pas modifié la dispersion et que le procédé demeure stable.

</details>

**Capabilité et décentrage**

Calcule la distance de la moyenne à chaque limite. Divise la plus petite par trois écarts-types internes. La comparaison avec Cp isole l’effet du centrage à dispersion identique.

2.4.1–2 / III.F

La stabilité concerne le comportement temporel ; la capabilité compare la distribution aux spécifications. Les limites de contrôle viennent des données, les spécifications du besoin ou de la conception. Vérifie système de mesure et stabilité avant une interprétation prédictive.

Cp=(USL−LSL)/(6σwithin) mesure largeur relative sans centrage. Cpk=min[(USL−μ)/(3σwithin),(μ−LSL)/(3σwithin)] intègre décentrage. Pp et Ppk utilisent l'écart-type global (overall). Conventions d'estimation et hypothèses doivent être explicites. Pour une limite unique, utilise Cpu ou Cpl. Cpk=1,33 est un objectif courant dans certains secteurs mais ne garantit ni conformité ni acceptation partout.

Un modèle non normal peut nécessiter transformation justifiée, distribution adaptée ou quantiles/performances empiriques. Ne force pas Cp/Cpk sur des comptes ou un processus instable. Pour attribut, calcule proportion non conforme et intervalles ; absence de défaut dans un petit échantillon n'établit pas risque nul.

**Exemple** · LSL=8,USL=12,μ=10,5,σwithin=0,5 : Cp=1,33 ; Cpk=min(1,5/1,5,2,5/1,5)=1.

**LSL=90,USL=110, moyenne 102, σwithin=2. Cp/Cpk ?**

<details><summary>Correction</summary>

Cp=1,67 ; Cpk=1,33.

</details>

**Spécifications 90 et 110, moyenne 106, sigma interne 2, écart-type global 4. Interprète les quatre indices.**

<details><summary>Correction</summary>

Cp = 20/12 = 1,67. Le côté supérieur limite Cpk à 4/6 = 0,67. Pp = 20/24 = 0,83 et Ppk = 4/12 = 0,33. Le décentrage pénalise la capacité et la dispersion globale suggère une variation supplémentaire à explorer chronologiquement. Vérifie la stabilité et le modèle de distribution avant de prédire une proportion hors limites.

</details>

## M11 · Baseline, capabilité attribut et incertitude

#### Tracer une référence qui résiste à un changement de volume

*CSSC · Green · CSSC Green v2.0, ch. 14, p. 193–199 · B167 et B168*

Un atelier compare les retours des pièces remises en circulation. Définis la cohorte par mois de remise, la fenêtre de suivi et la règle de comptage des retours multiples. Attends que chaque cohorte ait le même recul. Sinon, le mois le plus récent semble meilleur parce que les retours ont eu moins de temps pour apparaître.

Dans un tableur, mets les mois en A, le nombre de pièces revenues en B, le nombre de pièces admissibles en C. En D2, calcule =B2/C2 si C2 est positif et applique un format pourcentage. Une période sans exposition reste sans taux. Pour un taux par cent en format numérique, emploie plutôt =100*B2/C2. En E2, saisis =MEDIANE($D$2:$D$13) dans une interface française et recopie. Trace D et E selon A. Cette deuxième série garde la ligne médiane à la bonne hauteur lorsque les données changent.

En reconstituant les douze taux p. 195–196, les valeurs centrales triées sont 6,89655 et 7,03704 pour cent. Leur demi-somme vaut environ 6,96679. Cette ligne aide à lire les changements de niveau ou les cycles. Elle ne constitue ni une limite statistique ni une cible contractuelle. Une proportion globale pondère les mois selon leur volume, la médiane des mois les traite à égalité.

**La première cohorte compte 6 retours sur 100 et la suivante 8 sur 200. Le sponsor demande de passer à Analyze. Quel dossier présenter ?**

<details><summary>Correction</summary>

Les retours augmentent en valeur absolue mais le taux passe de 6 % à 4 %. Le taux groupé vaut 14 ÷ 300 = 4,67 % environ. Deux points ne prouvent aucune tendance. Présente la définition, les cohortes et exclusions, la fiabilité des relevés, les variations observées, les limites de l’échantillon et le niveau sigma si les opportunités sont définies. Demande une décision explicite et complète la mesure si les comparaisons restent fragiles.

</details>

#### Maintenir une référence exploitable après le projet

Fixe la population, la fenêtre, la date d’extraction et les règles de détection avant modification. Affiche effectif et résultat par période. Une proportion dépend de son dénominateur. Une baisse du nombre d’erreurs peut venir d’une baisse des volumes. Distingue stabilité dans le temps, aptitude à tenir la cible et précision de l’estimation.

Pour dix erreurs sur cent puis dix sur quatre cents, les proportions valent 10 % et 2,5 %. Le taux regroupé est 20/500 = 4 %. Une moyenne simple de 6,25 % répond à la question du taux moyen par période avec poids égaux. Recherche un changement de flux avant d’utiliser les deux périodes comme référence commune.

*PeopleCert 2.4.4 · CSSC ch. 17 et 24*

**Quand déplacer la ligne centrale ?**

<details><summary>Correction</summary>

Après avoir compris et documenté le changement, récolté des données représentatives du nouveau régime et vérifié sa stabilité. Préserver la référence précédente pour estimer le gain.

</details>

**Incertitude sur une proportion**

Pour zéro événement, la probabilité vaut (1−p)ⁿ. Recherche le taux qui rend cette observation aussi rare que le risque α choisi. La borne reste positive même si la proportion observée est nulle.

2.4.3–4 / III.F

Une baseline décrit avant intervention avec période, population, règles et sources explicites. Trace la série temporelle et stratifie : un indicateur unique peut cacher changements de volume, de mix ou de définition. Les données attribut se prêtent aux taux d'unités non conformes (binomial) et aux défauts par unité/exposition (Poisson si hypothèses). Pour p̂=x/n, une approximation simple de l'erreur standard est racine[p̂(1−p̂)/n] ; près de 0 ou 1 ou pour petit n, privilégie un intervalle Wilson ou exact. Après zéro événement sur n essais indépendants, borne supérieure unilatérale 95% ≈3/n, ordre de grandeur.

Le niveau sigma conventionnel peut être dérivé d'un rendement à une queue avec quantile normal et éventuel +1,5 selon convention ; explicite la méthode. SPC distingue stabilité et performance. Compare le rendement par produit, atelier ou classe ; évite la sélection des seuls dossiers terminés lorsque ceux ouverts sont en retard. Le livrable Measure est une baseline crédible et un plan de collecte validé, pas simplement un graphique.

**Exemple** · 0 défaut sur 100 observations ne signifie pas zéro risque : borne approximative 95% de 3%. 12 dossiers non conformes sur 200 donnent 6%, avec incertitude.

**48 unités non conformes sur 600 et 65 défauts en tout. Taux défectueux et DPU ?**

<details><summary>Correction</summary>

8% ; 65/600≈0,1083.

</details>

**Aucun échec sur 100 essais indépendants de même probabilité. Peut-on défendre un taux inférieur à 1 % avec 95 % de confiance unilatérale ?**

<details><summary>Correction</summary>

Cherche le taux p pour lequel la chance de zéro vaut 5 %. Résous (1−p)¹⁰⁰ = 0,05. La borne supérieure exacte est 1−0,05^(1/100) ≈ 2,95 %. Il faut au moins 299 essais sans échec pour passer sous 1 % avec cette méthode. Ce calcul suppose un plan fixé et des essais représentatifs.

</details>

## M12 · Combinatoire et distributions d'inférence

#### Pourquoi rencontre-t-on les lois t, χ² et F ?

Quand l’écart-type de population est inconnu, la moyenne centrée divisée par son erreur standard estimée suit une loi t sous échantillonnage normal indépendant. Ses queues plus épaisses traduisent l’incertitude sur la dispersion. La somme des carrés de normales centrées réduites indépendantes suit une loi χ².

Pour n mesures normales indépendantes et une variance de référence σ₀², (n−1)s²/σ₀² suit sous H0 une loi χ² à n−1 degrés de liberté. Le rapport de deux χ² indépendants divisés chacun par leurs degrés de liberté suit une loi F. L’ordre du numérateur et du dénominateur détermine les deux degrés de liberté.

*CSSC ch. 22 · NIST §7.4.3.3*

**Avec neuf mesures, s² = 6 et une variance de référence 4, quelle statistique de variance obtient-on ?**

<details><summary>Correction</summary>

8 × 6/4 = 12 à huit degrés de liberté. La décision dépend du risque et du sens du test. Une statistique de 12 n’est pas une valeur p.

</details>

**Tirage dans un stock fini**

Conditionne le calcul au nombre connu de non-conformes. Le tirage sans remise modifie les probabilités successives. La binomiale à probabilité constante fournit seulement une approximation dans ce cas.

— / III.B–C

Pour compter les choix, demande si l'ordre compte et si les répétitions sont autorisées. Factorielle n! = n×(n−1)×…×1 ; 0!=1. Permutations de k éléments parmi n sans répétition : n!/(n−k)! ; combinaisons sans ordre : n!/[k!(n−k)!]. Les probabilités de situations équiprobables peuvent s'obtenir en divisant cas favorables par cas possibles ; ne suppose pas l'équiprobabilité sans justification.

Student t est une distribution symétrique aux queues plus lourdes que la normale pour petits degrés de liberté ; elle intervient dans l'inférence sur une moyenne lorsque la variance est inconnue. Khi-deux est positive et asymétrique, somme de carrés de normales standard indépendantes ; utilisée notamment pour variance normale et contingence. F est un rapport de variances normalisées sous hypothèses, avec deux degrés de liberté ; intervient dans ANOVA et tests de variance. Les degrés de liberté influencent quantiles et p-values.

Pour un graphique de fréquence, classe les observations, calcule fréquence et fréquence cumulée ; un stem-and-leaf plot préserve la granularité des données (par exemple 12,13,16 → tige 1 et feuilles 2,3,6 si unité=1). Un check sheet est une fiche de collecte standardisée, pas une analyse de causalité.

**Exemple** · Choisir 3 dossiers parmi 8 donne C(8,3)=56 ; les ordonner donne 8×7×6=336.

**Combien de paires différentes parmi 10 techniciens sans ordre ?**

<details><summary>Correction</summary>

C(10,2)=45.

</details>

**Une commission choisit trois dossiers parmi huit sans remise. Deux des huit sont erronés. Calcule la probabilité d’en détecter au moins un.**

<details><summary>Correction</summary>

Il existe C(8,3) = 56 choix équiprobables sans ordre. Parmi eux, C(6,3) = 20 évitent les erreurs. Le complément donne 36/56 = 64,3 %. Le tirage suit un schéma hypergéométrique. Avec remise, les probabilités resteraient constantes et le complément vaudrait 1−(6/8)³. Ne mélange pas permutations et combinaisons.

</details>

## M13 · Cpm, court terme, long terme et conversion sigma

#### Décoder une conversion en niveau sigma

Pour un défaut unilatéral de probabilité p, la distance normale équivalente vaut Φ⁻¹(1−p). Φ est la fonction de répartition de la normale centrée réduite. Une convention industrielle ajoute 1,5 à cette valeur pour communiquer un niveau sigma avec décalage. Ce décalage est une convention de compte rendu. Il ne prouve aucune dérive particulière dans ton atelier.

Avec 1 350 défauts par million d’opportunités, p = 1 350/1 000 000 = 0,00135. Le quantile de 0,99865 est voisin de 3. Avec la convention +1,5, le résultat devient environ 4,5. Si les défauts sont répartis sur deux queues symétriques, il faut expliciter la probabilité par queue avant de calculer une distance à une limite.

*ASQ Green III.F.4 · CSSC ch. 1*

**Peut-on comparer directement deux sites si un seul utilise le décalage ?**

<details><summary>Correction</summary>

Revenir aux défauts, opportunités et horizons. Uniformiser le calcul et la convention. Un même DPMO ne prouve pas une capabilité identique dans deux procédés.

</details>

**Écart à la cible**

Ajoute le carré de la distance moyenne-cible à la variance, puis prends la racine. Cette échelle augmente en présence d’un biais, même si les deux limites ne bougent pas.

2.4.1 / III.F

Cp mesure le potentiel lié à la dispersion ; Cpk combine dispersion et distance à la spécification la plus proche ; Pp/Ppk utilisent la dispersion globale. Cpm pénalise également l'écart à la cible T : Cpm=(USL−LSL)/[6√(σ²+(μ−T)²)], avec conventions d'estimation explicites. Le centrage à la cible peut être important même lorsque les unités sont dans les spécifications. Un indice ne remplace ni analyse de stabilité, ni validation des mesures, ni étude des queues de distribution.

Le court terme cherche à estimer la variation interne dans des conditions homogènes ; le long terme inclut d'autres sources de variation (lots, dérives, changements de conditions). Le sigma shift peut être estimé comme la différence entre mesures standardisées short-term et long-term définies de façon cohérente ; le décalage 1,5 sigma est une convention de conversion, non une propriété universelle. Pour un DPMO exprimant une proportion d'opportunités non conformes d, une conversion conventionnelle est Z_LT=Φ⁻¹(1−d), Z_ST=Z_LT+1,5 lorsque cette convention est retenue. Ne l'applique pas sans préciser si défauts, unités ou opportunités sont mesurés.

Des valeurs Cp=1,5 et Pp=0,9 indiquent une dispersion globale supérieure à la variation interne estimée, et invitent à étudier les changements entre périodes.

Exemple de convention sigma. Si la proportion hors exigence est 0,00135, le rendement est 0,99865. Le quantile normal standard correspondant est voisin de 3. Avec la convention ajoutant 1,5, la valeur annoncée devient 4,5. Ne mélange pas ce calcul unilatéral équivalent et une dispersion centrée avec deux limites à ±3σ, qui laisse environ 0,00270 hors limites. Le décalage conventionnel ne constitue pas un déplacement mesuré sur tes données.

**Exemple** · LSL=8, USL=12, μ=10,5, T=10, σ=0,5. Cpm=4/[6√(0,25+0,25)]≈0,943.

**LSL=90, USL=110, T=100, μ=100, σ=2. Cpm ?**

<details><summary>Correction</summary>

20/(6×2)=1,667 ; égale Cp dans cet exemple centré à la cible.

</details>

**Limites 40 et 60, cible 50, moyenne 54 et sigma 3. Comment la perte par rapport à la cible modifie-t-elle l’indice ?**

<details><summary>Correction</summary>

La moyenne quadratique autour de la cible combine variance et biais au carré. La racine vaut √(9+16) = 5. Cpm vaut 20/(6×5) = 0,667. Cp vaut 1,111. Cpk vaut aussi 0,667 ici par coïncidence. Cpm pénalise l’éloignement de la cible, Cpk se fonde sur la limite la plus proche.

</details>

## M14 · Durées de vie, loi exponentielle et Weibull

#### Choisir une loi continue par son domaine et ses queues

*CSSC · Green · CSSC ch. 21, p. 319–326 · B213 Green · NIST/SEMATECH §1.3.6.6 (galerie des lois)*

Pour une durée bornée de deux à dix heures, une uniforme donne à tout intervalle de même largeur à l’intérieur des bornes la même probabilité. Une durée constante à six heures, comme dans l’idée d’une dimension identique de la page 323, concentre toute la masse en une valeur. C’est une loi dégénérée. Si les mesures semblent toutes identiques, examine aussi la résolution de l’appareil.

Une triangulaire ajoute un mode, par exemple trois heures. Sa moyenne vaut (minimum + mode + maximum)/3 = (2 + 3 + 10)/3 = 5 heures. Les bornes sont supposées infranchissables. Si le dépannage peut se prolonger, simule un scénario de dépassement distinct. Pour une fraction continue entre zéro et un, la bêta admet deux paramètres positifs a et b. Sa moyenne vaut a/(a+b). Avec a = 2 et b = 8, elle vaut 0,2. Pour compter les échecs parmi dix essais à probabilité fixée, la binomiale convient mieux.

La gamma de forme k et d’échelle θ a pour moyenne kθ et pour variance kθ². Avec k entier, elle décrit notamment une somme de k attentes exponentielles indépendantes de même moyenne θ. Pour trois étapes de deux heures en moyenne, la durée moyenne est de six heures. Attention aux logiciels demandant le taux 1/θ.

Pour des écarts signés symétriques, observe le centre et les extrêmes. La logistique possède des queues plus lourdes que la normale. Laplace a un sommet pointu et deux côtés exponentiels. La Cauchy peut sembler centrée mais sa moyenne théorique et sa variance n’existent pas. Utilise plutôt sa médiane et des quantiles pour la décrire. Ces modèles autorisent les deux signes.

**Entre deux et dix heures, quelle probabilité une uniforme donne-t-elle à un délai de plus de huit heures ? Et la triangulaire de mode trois ?**

<details><summary>Correction</summary>

L’uniforme donne (10 − 8)/(10 − 2) = 1/4. Pour la triangulaire, la hauteur du sommet vaut 2/8, puis la hauteur à huit heures vaut (2/8) × (2/7). L’aire restante vaut base × hauteur ÷ 2 = 2 × (2/8) × (2/7) ÷ 2 = 1/14, soit environ 7,14 %. Le choix de forme change fortement la réserve à prévoir.

</details>

#### Séparer délais multiplicatifs et vieillissement

*CSSC · Green · CSSC ch. 21, p. 316–319 · B211–212 Green · NIST/SEMATECH §§1.3.6.6.8–9*

Imagine que plusieurs facteurs multiplient le délai de réparation. Prendre le logarithme transforme les produits en sommes. Si ln(T), avec T exprimé en heures, suit une normale de moyenne ln(4) et d’écart-type 0,5, la durée suit une lognormale. Sa médiane est 4 h et sa moyenne vaut 4 × exp(0,5²/2) ≈ 4,53 h. Pour fixer un délai couvrant 95 % du modèle, utilise le quantile normal 1,645. On obtient exp[ln(4) + 1,645 × 0,5] ≈ 9,10 h. Le délai associé à la moyenne manquerait donc la cible.

Pour des temps jusqu’à panne, examine aussi la Weibull de survie exp[−(t/η)^β]. La forme β régit le taux instantané. Le graphique de la page 318 avec β = 0,2 donne un taux décroissant. Malgré sa silhouette, il ne correspond pas à l’exponentielle, qui impose β = 1. Avec β = 1,5 ou 4, le taux croît, même si la densité finit par redescendre. Le taux conditionne par les survivants, dont le nombre diminue.

Recense les unités encore en observation et les changements de service. Compare des modèles tenant compte de la censure à droite, inspecte un graphique de probabilités et vérifie l’erreur près du quantile de décision. Un histogramme asymétrique ne suffit pas pour décider entre ces familles.

**Pour β = 2 et η = 1 000 h, à quel âge 10 % des unités sont-elles théoriquement tombées en panne ?**

<details><summary>Correction</summary>

Il reste 90 % de survivants. Résous exp[−(t/1 000)²] = 0,90. Le logarithme donne (t/1 000)² = −ln(0,90). La racine positive donne t ≈ 324,59 h. Cette estimation sous modèle ne constitue aucune périodicité prescrite.

</details>

#### Identifier le mécanisme avant de choisir une loi continue

Une durée strictement positive issue d’effets multiplicatifs peut être lognormale. Le logarithme suit alors une normale. Une exponentielle suppose un taux de défaillance constant. Pour une Weibull à deux paramètres, la survie à t vaut exp[−(t/η)^β]. η est une échelle dans l’unité de temps et β une forme sans unité. β inférieur à 1 donne un taux décroissant, β = 1 un taux constant, β supérieur à 1 un taux croissant. Ce constat statistique ne démontre pas à lui seul un mécanisme d’usure.

Avec η = 1 000 heures et β = 2, la survie à 500 heures vaut exp[−(0,5)²] = exp(−0,25) ≈ 0,7788. À 1 000 heures, elle vaut exp(−1) ≈ 0,3679. Parmi les survivants à 500 heures, la fraction théorique survivant à 1 000 heures vaut 0,3679/0,7788 ≈ 0,4724. Conserver les unités encore en service comme observations censurées.

Pour une simulation, une uniforme répartit la densité également entre deux bornes. Une triangulaire ajoute un mode supposé. Une bêta sur [0,1] modélise des proportions continues. La logistique symétrique a des queues plus lourdes que la normale. Laplace présente une pointe centrale et des queues exponentielles. Une Cauchy n’a ni moyenne ni variance finie. Ne choisis pas une loi sur la seule proximité visuelle d’un histogramme.

*CSSC ch. 21, p. 312 s. · NIST §8.1.6.2*

**Un délai ne peut pas être négatif. Une loi logistique standard convient-elle sans précaution ?**

<details><summary>Correction</summary>

Elle donne une probabilité à des valeurs négatives. Évaluer cette masse et préférer un modèle respectant le domaine si elle compromet la décision. Distinguer une hypothèse de simulation d’un ajustement validé.

</details>

**Passer d’une durée de vie à une probabilité de survie et reconnaître les hypothèses d’un modèle de fiabilité.**

Ajuster un paramètre de forme pour représenter des régimes de défaillance différents dans une même famille de durées.

CSSC 2026 ch. 21, p. 314–320 · NIST §8.1.6

T est le temps positif avant la première défaillance. R(t) = P(T > t) désigne la probabilité de survie au-delà de t. F(t) = 1−R(t) est la probabilité cumulée de défaillance avant ou à t. Le taux instantané concerne uniquement les actifs encore en service. Une proportion cumulée et un taux par heure n’ont pas la même unité.

Sous taux constant λ par heure, R(t) = exp(−λt). Le produit λt est sans unité. La moyenne vaut 1/λ et la médiane ln(2)/λ. Dans une Weibull à deux paramètres, R(t) = exp[−(t/η)^β]. η est une durée, β une forme positive. À t = η, R = exp(−1) ≈ 36,8 %. Le taux décroît si β < 1, reste constant si β = 1 et croît si β > 1.

Des durées dont le logarithme suit une normale sont lognormales. Si ln(T) a pour moyenne μ et variance σ², la médiane vaut exp(μ) et la moyenne exp(μ+σ²/2). Examine les mécanismes et les données censurées. Un équipement encore actif à la fin de l’étude apporte de l’information. L’exclure raccourcit artificiellement les durées observées.

**Exemple** · Suppose η = 1 000 heures et β = 2. À 500 h, t/η = 0,5. Son carré vaut 0,25 puis exp(−0,25) ≈ 0,7788. À 1 000 h, R ≈ 0,3679. Parmi les survivants à 500 h, la fraction attendue à 1 000 h est 0,3679/0,7788 ≈ 47,24 %.

**Sous λ = 0,001/h, calcule la survie pendant les 500 prochaines heures d’une unité ayant déjà survécu 500 h.**

<details><summary>Correction</summary>

R(1 000)/R(500) = exp(−1)/exp(−0,5) = exp(−0,5) ≈ 60,65 %. La propriété sans mémoire provient du modèle exponentiel. Elle ne s’étend pas à la Weibull de forme 2.

</details>

**On souhaite une seule famille à deux paramètres dont le risque instantané peut diminuer, rester constant ou augmenter selon la forme. Quel modèle ?**

<details><summary>Correction</summary>

Loi de Weibull. Ajuster un paramètre de forme pour représenter des régimes de défaillance différents dans une même famille de durées.

</details>

## M15 · Essais jusqu’au succès et échantillonnage séquentiel

#### Choisir la règle d’arrêt puis comparer les coûts

*CSSC · Green · CSSC ch. 21, p. 340–342 · B217–218 Green*

Une équipe contrôle des dossiers indépendants de risque de rejet constant p = 0,1. Si elle fixe 20 dossiers puis compte les rejets, la loi est binomiale. Si elle attend le premier rejet, le rang T de ce rejet suit une géométrique. Si elle attend le troisième rejet, le nombre total de contrôles suit une binomiale négative. Les figures du manuel comptent les essais. Certains logiciels décomptent les seuls échecs avant le succès recherché.

Si le premier rejet survient au quatrième contrôle, les trois premiers sont conformes. La probabilité est 0,9³ × 0,1 = 0,0729. Si le troisième rejet survient au quatrième contrôle, il faut exactement deux rejets parmi les trois premiers et un rejet final. On obtient C(3,2) × 0,1³ × 0,9 = 0,0027. Pour atteindre trois rejets, le nombre moyen de contrôles vaut 3/0,1 = 30. Cette moyenne ne borne pas le travail à fournir.

Relie ensuite les probabilités à la décision. Sur 1 000 opportunités, un défaut de probabilité 0,001 coûtant 5 000 € représente 1 000 × 0,001 × 5 000 = 5 000 € de perte moyenne. Un autre défaut de probabilité 0,1 coûtant 30 € représente 3 000 €. Vérifie les coûts communs et les conséquences extrêmes avant de sommer ou de hiérarchiser. Les contraintes impératives restent prioritaires.

**Une intervention de 1 500 € divise par deux le premier risque sur ces 1 000 opportunités. Quel gain moyen en attendre et que ne dit-il pas ?**

<details><summary>Correction</summary>

La perte attendue descend à 2 500 €. L’économie brute de 2 500 € moins 1 500 € de coût donne 1 000 € de gain attendu. Cela ne garantit aucun gain sur une série particulière. Vérifie la crédibilité de la réduction de risque et la capacité à absorber une conséquence grave.

</details>

#### Calculer une probabilité de troisième succès

*CSSC v2, ch. 21, pp. 327–341*

Pour une suite d’essais indépendants à probabilité constante p, note T le rang du troisième succès. Pour que T = 5, il faut exactement deux succès dans les quatre premiers essais et un succès au cinquième. Parmi les quatre premiers emplacements, les deux succès peuvent être placés de 4 × 3 / 2 = 6 façons.

Avec p = 0,8, chaque séquence admissible a une probabilité 0,8³ × 0,2² = 0,02048. Le total est 6 × 0,02048 = 0,12288, soit 12,288 %. Un logiciel comptant les échecs avant le troisième succès reçoit ici la valeur 2. Un logiciel comptant tous les essais reçoit 5.

**Pourquoi ne pas utiliser toutes les combinaisons de trois succès parmi cinq ?**

<details><summary>Correction</summary>

Les dix combinaisons incluent des séquences où le troisième succès survient avant le cinquième essai. Le calcul binomial donne 10 × 0,02048 = 0,2048 pour exactement trois succès en cinq essais, une autre question.

</details>

#### Savoir ce qui reste fixe dans une expérience discrète

Une binomiale fixe le nombre d’essais indépendants à probabilité constante et compte les succès. L’hypergéométrique compte les succès dans un tirage sans remise d’une population finie. Une Poisson modélise un nombre d’événements sur une exposition donnée, avec un taux constant dans le modèle homogène et des incréments indépendants.

La géométrique attend le premier succès. La binomiale négative peut compter les échecs avant le succès numéro r. Précise la convention, car certains logiciels comptent les essais. Avec une probabilité de réussite 0,8, obtenir le deuxième succès au troisième essai exige un succès et un échec dans les deux premiers, puis un succès. Probabilité = 2 × 0,8 × 0,2 × 0,8 = 0,256.

*CSSC ch. 21*

**Un lot contient deux erreurs parmi dix pièces. Quelle probabilité de tirer deux erreurs sans remise ?**

<details><summary>Correction</summary>

2/10 × 1/9 = 1/45 ≈ 2,22 %. Avec remise, on aurait 0,2² = 4 %. Le premier tirage modifie le second.

</details>

**Identifier ce qui est fixé dans un plan de collecte et ce qui reste aléatoire.**

Fixer le rang du succès recherché et laisser varier le nombre d’essais nécessaires pour l’atteindre.

CSSC 2026 ch. 14, p. 191–192 et ch. 21, p. 340–341

Dans une binomiale, le nombre d’essais est fixé et le nombre de succès varie. Dans une géométrique, on attend le premier succès. Le mot succès signifie ici événement recherché, même si on détecte un défaut. Avec essais indépendants et probabilité p constante, la probabilité d’un premier succès à l’essai k est (1−p)^(k−1)p.

La loi binomiale négative généralise l’attente au rᵉ succès. Si N compte tous les essais, P(N=n) = C(n−1,r−1)p^r(1−p)^(n−r). Le dernier essai est forcément un succès et les r−1 précédents se placent dans les n−1 premiers essais. Certains logiciels donnent le nombre d’échecs N−r. Vérifie la convention avant de comparer.

Un plan séquentiel prévoit les seuils de décision, les risques et les conditions d’arrêt avant d’examiner les résultats. Consulter périodiquement une valeur p classique et arrêter dès qu’elle passe sous 5 % modifie le risque de fausse alarme. Pour un sondage systématique vérifie aussi qu’une périodicité du procédé ne coïncide pas avec le pas choisi.

**Exemple** · Si p = 0,2, la probabilité que le premier défaut arrive au troisième contrôle vaut 0,8×0,8×0,2 = 0,128. Le nombre moyen d’essais en comptant le succès vaut 1/0,2 = 5. Le nombre moyen d’échecs avant ce succès vaut 4.

**Quelle probabilité que le deuxième défaut soit détecté précisément au quatrième essai ?**

<details><summary>Correction</summary>

Il faut exactement un défaut dans les trois premiers contrôles puis un défaut au quatrième. Trois positions possibles donnent 3×0,2²×0,8² = 3×0,04×0,64 = 0,0768, soit 7,68 %.

</details>

**Le nombre de contrôles varie et l’on s’arrête au troisième événement indépendant de probabilité constante. Quelle loi décrit le nombre total de contrôles ?**

<details><summary>Correction</summary>

Loi binomiale négative. Fixer le rang du succès recherché et laisser varier le nombre d’essais nécessaires pour l’atteindre.

</details>

## A01 · Stratification, Pareto et Multi-Vari

#### Green · Vérifier les graphiques du manuel plutôt que suivre la ligne

*CSSC · Green · CSSC v2, ch. 15, p. 205–212 · NIST §1.3.5.17*

Sur un Pareto, additionne les effectifs et divise le cumul par le total. La ligne descendante visible pages 205 et 206 ne peut pas représenter un cumul de quantités positives. Page 206, les neuf postes totalisent 13 245 refus. Les deux premiers totalisent 3 512 + 2 779 = 6 291. Leur part vaut 6 291 / 13 245 = 47,50 % environ. C’est une priorité possible en volume. Pour comparer le risque de refus, demande combien de dossiers ont été déposés auprès de chaque organisme. Vérifie aussi si le groupe « autres » masque un défaut grave.

Dans un tableur, dispose les deux groupes en colonnes, ajoute une ligne de titres et insère une boîte à moustaches (Box and Whisker). Indique unité et convention de quartile. En excluant la médiane des deux moitiés, la première série des pages 207–208 donne Q1 = 13,05 et Q3 = 17,80 min. L’écart interquartile vaut 4,75. La borne supérieure de Tukey vaut 17,80 + 1,5 × 4,75 = 24,925 min. La moustache s’arrête à la dernière valeur observée sous cette borne, soit 20,1 min. Les 29 min justifient une enquête. Une explication crédible ne suffit pas à exclure un cas réel appartenant à la population visée.

Pages 209–211, chaque colonne comporte 25 observations de production horaire. Les médianes sont 5 et 9. Les moyennes valent 131 / 25 = 5,24 et 228 / 25 = 9,12. Une boîte compare les distributions. Elle ne montre ni l’identité des opérateurs ni le sens des écarts individuels.

**Peut-on attribuer les 3,88 unités supplémentaires par heure au second écran ?**

<details><summary>Correction</summary>

La différence descriptive est 9,12 − 5,24 = 3,88. Il manque le plan d’attribution et la comparabilité des tâches. Fais travailler les mêmes agents dans les deux conditions en équilibrant l’ordre de passage. Analyse les différences par agent en tenant compte des observations répétées et surveille le taux d’erreur.

</details>

#### Lire une boîte à moustaches et enquêter sur un point isolé

*CSSC v2, ch. 15, pp. 207–212 · NIST §1.3.3.7*

Classe huit durées en minutes, 2, 3, 4, 5, 6, 7, 8, 20. Adoptons ici les médianes des deux moitiés. Q1 = (3+4)/2 = 3,5. Médiane = (5+6)/2 = 5,5. Q3 = (7+8)/2 = 7,5. L’écart interquartile IQR = 7,5−3,5 = 4. D’autres conventions logicielles interpolent différemment les quartiles.

Avec les clôtures de Tukey à 1,5 IQR, borne basse = 3,5−6 = −2,5 et borne haute = 7,5+6 = 13,5. Les moustaches vont ici à 2 et 8, valeurs extrêmes observées encore à l’intérieur des bornes. Le 20 apparaît séparément. Distingue les bornes calculées des extrémités effectivement tracées.

Pour comparer des ateliers, conserve une même échelle, précise les effectifs et affiche les points bruts si possible. Vérifie si le dossier de 20 minutes correspond à une reprise légitime, un type d’actif différent ou une erreur de saisie.

**Un collègue supprime automatiquement le 20. Quel effet sur la moyenne ?**

<details><summary>Correction</summary>

Somme initiale 55, moyenne 55/8 = 6,875. Sans le 20, moyenne 35/7 = 5. Documenter la cause et examiner la sensibilité avant une exclusion. Un point atypique peut être précisément le problème opérationnel.

</details>

#### Décomposer la variation avec une étude Multi-Vari

Sépare la variation à l’intérieur d’une pièce, entre pièces consécutives et entre périodes. Pour chaque créneau, conserve plusieurs pièces et mesure les mêmes positions. Trace pour chaque pièce ses positions reliées verticalement, puis compare les centres des pièces et des créneaux. Conserve les identifiants pour éviter de compter plusieurs positions comme des pièces indépendantes.

Le matin, deux pièces présentent les couples gauche-droite (10,14) et (11,15). Le soir, (15,19) et (16,20). Chaque écart interne vaut 4. Les moyennes des pièces sont 12, 13, 17 et 18. Entre pièces voisines, l’écart vaut 1. Les moyennes des créneaux sont 12,5 et 17,5, soit 5 d’écart. Explorer à la fois la position et le créneau. Ce graphique ne répartit pas formellement les composantes de variance.

*PeopleCert 3.1.1 · ASQ Green IV.A.1*

**Les opérateurs changent en même temps que le créneau. Comment isoler l’effet ?**

<details><summary>Correction</summary>

Croiser les opérateurs et créneaux, équilibrer les lots, vérifier le système de mesure et répéter sur plusieurs jours. Une seule comparaison matin-soir confond temps et personnes.

</details>

**Variation emboîtée**

Conserve la hiérarchie des mesures et compare successivement dispersion interne, écarts entre pièces puis entre périodes. Un changement simultané de fournisseur et d’équipe reste un facteur de confusion.

3.1.1 / IV.A

Avant de choisir un test statistique, explore les données. Stratifie par variables pertinentes : type de matériel, équipe, heure, volume, urgence, fournisseur, méthode. Compare taux et non simples nombres lorsque les dénominateurs diffèrent. Un Pareto classe catégories, mais un effet agrégé peut disparaître ou s'inverser après stratification (paradoxe de Simpson). Un diagramme Multi-Vari distingue variation au sein d'une unité, entre unités et dans le temps ou selon un autre plan. Il aide à repérer les sources dominantes de variation sans prouver automatiquement leur causalité.

Définis la source possible, le mécanisme et la donnée nécessaire pour chaque hypothèse. Vérifie que le système de mesure est valide, que les groupes sont comparables et que les observations sont indépendantes ou que la dépendance est modélisée. Utilise des graphiques avant les tests : boxplots, scatter plots, séries temporelles et distributions. Une association observée peut refléter un facteur confondant.

**Exemple** · Équipe A a 12 défauts sur 400 dossiers ; B a 8 sur 100. Les comptes classent A en tête ; taux A=3%, B=8%. Vérifie le mix des dossiers.

**Deux fournisseurs livrent 20 défauts/1000 et 12/200. Compare.**

<details><summary>Correction</summary>

2% contre 6%. Examiner les conditions, type d'actif et incertitude avant d'attribuer l'écart au fournisseur.

</details>

**Trois pièces consécutives sont mesurées à gauche et à droite le matin puis le soir. Comment séparer les sources de variation ?**

<details><summary>Correction</summary>

Dans chaque pièce, relie les deux positions pour voir la variation interne. Compare ensuite les centres des pièces dans une même période, puis les centres des périodes. Un décalage gauche-droite constant suggère une piste spatiale. Si seul l’opérateur change le soir, heure et opérateur restent confondus. Croise les opérateurs et périodes avant de conclure.

</details>

## A02 · Inférence, distribution d'échantillonnage et théorème central limite

#### Comprendre ce qui varie entre deux échantillons

L’écart-type décrit la dispersion des observations. L’erreur standard de la moyenne décrit la variation des moyennes obtenues sur des échantillons répétés. Pour n mesures indépendantes de même variance finie, la variance de leur somme est nσ². Diviser cette somme par n divise sa variance par n². Il reste σ²/n, donc σ/√n comme erreur standard.

Avec σ = 12 minutes et n = 36, l’erreur standard vaut 2 minutes. Avec 144 observations, elle vaut 1. Le théorème central limite justifie sous conditions l’approximation normale de la moyenne pour de grands échantillons. Une longue queue peut demander beaucoup de données. Plusieurs mesures d’une même machine risquent de partager une cause.

*CSSC ch. 22–23*

**Quatre fois plus de données suppriment-elles un biais d’horloge ?**

<details><summary>Correction</summary>

Non. Elles peuvent réduire l’incertitude aléatoire sur une moyenne décalée. Comparer les horloges à une référence avant d’augmenter n.

</details>

**Précision de la moyenne**

Pour des observations indépendantes de même variance, la variance de la moyenne est σ²/n. Sa racine est σ/√n. Remplace σ inconnu par s pour l’estimer.

3.2.1,3 / III.B

Une statistique d'échantillon estime un paramètre de population inconnu. La distribution d'échantillonnage décrit les valeurs qu'elle prendrait sur des échantillons répétés. Le standard error de la moyenne vaut σ/√n (estimé par s/√n) sous indépendance. Le théorème central limite explique que, pour de nombreuses distributions à variance finie, la moyenne standardisée devient approximativement normale lorsque n augmente. Il ne rend pas les observations originales normales et ne corrige pas un échantillonnage biaisé ou une dépendance forte.

Un intervalle de confiance à 95% signifie que la méthode, répétée dans les mêmes conditions, couvre le vrai paramètre dans 95% des intervalles construits. Pour une moyenne avec σ inconnue, x̄ ± t critique × s/√n sous hypothèses usuelles. La largeur diminue avec n, mais la qualité et indépendance des données restent nécessaires.

Une différence statistiquement détectable n'est pas forcément utile. Définis l'écart minimal pertinent et présente estimation, intervalle et contexte plutôt qu'un verdict basé sur un seul p.

**Exemple** · n=25, x̄=12, s=5 : SE=1. Avec t critique 2,064 (24 ddl), IC95%≈[9,936;14,064].

**n=100, s=20, x̄=80 ; z≈1,96 pour approximation. Calcule IC95%.**

<details><summary>Correction</summary>

SE=2 ; 80±3,92 = [76,08;83,92]. Utiliser t exact si approprié.

</details>

**Une population de délais a une moyenne de 30 minutes et un écart-type de 12. On moyenne 36 observations indépendantes. Estime la chance de dépasser 34.**

<details><summary>Correction</summary>

L’erreur-type de la moyenne vaut 12/√36 = 2. Le score standardisé est (34−30)/2 = 2. Sous approximation normale la queue supérieure vaut environ 2,28 %. Le théorème central limite concerne les moyennes répétées. Une forte asymétrie peut rendre l’approximation médiocre et une dépendance invalide la formule simple.

</details>

## A03 · Tests d'hypothèses, alpha, beta, puissance

#### Fixer les conséquences d’une fausse alerte et d’un signal manqué

*CSSC · Green · CSSC Green v2.0, ch. 23, p. 364–369 · NIST §7.2.2.2*

Le magasin déclenche une réorganisation si le délai moyen dépasse une cible. H₀ représente ici un délai au plus égal à la cible. Une erreur de type I engage le coût du changement alors que H₀ est vraie. L’erreur de type II laisse passer une détérioration réelle. Le risque β dépend de la détérioration choisie. Demande par exemple la probabilité de manquer deux minutes, puis celle de manquer dix minutes. Inverser le sens de la décision change qui en supporte le coût. Les expressions producer risk et consumer risk se comprennent dans le contexte d’acceptation d’un lot.

La page 367 confond des niveaux de confiance élevés avec des valeurs d’alpha élevées. Pour le couple test et intervalle correspondant, confiance = 1 − α. À 99 %, α = 0,01. À 99,9 %, α = 0,001. Rendre le seuil plus exigeant à effectif inchangé peut rendre plus difficile la détection d’un effet réel. Augmenter l’effectif améliore généralement la puissance pour un effet donné, sans modifier le seuil nominal fixé.

La marge d’erreur est la demi-largeur d’un intervalle symétrique. Avec une estimation de 93 % à plus ou moins 2 points, les limites sont 91 % et 95 %. Le gain Δ à détecter est un autre choix. Pour un sondage d’estimation, pars de la précision voulue. Une valeur de β choisie par défaut ne suffit pas à définir cette précision.

**Quelle puissance correspond à un risque de 10 % de manquer une hausse de deux minutes ? Cette puissance s’applique-t-elle à une hausse de dix secondes ?**

<details><summary>Correction</summary>

1 − 0,10 = 0,90 pour deux minutes. Dix secondes représentent un effet douze fois plus petit. Recalcule la puissance pour cet effet avant de lui attribuer le même degré de détection.

</details>

#### Du signal statistique à une décision sur les ordres de travail

*CSSC · Green · CSSC Green v2.0, ch. 22, p. 343–345, 352–354 et 362–363 · NIST §7.2.2*

En Analyze, un atelier constate davantage de réouvertures la nuit. L’écart pourrait venir du mélange d’interventions. Définis la population, le délai de réouverture et l’unité, puis vérifie la qualité du codage. Compare les équipes à charge et criticité comparables. Une association sert à orienter l’enquête. Attribuer une faute individuelle demanderait des éléments supplémentaires.

En Improve, on pilote une fiche de clôture. Choisis à l’avance la proportion à comparer, l’écart minimal utile et le sens du test. H₀ porte sur le processus, par exemple un taux égal au taux de référence. H₁ traduit la différence recherchée. Une amélioration et une dégradation méritent souvent un test bilatéral. Fixe α, dimensionne la collecte, contrôle les hypothèses, calcule la statistique et sa probabilité de queue sous H₀. Confronte p à α, puis chiffre l’effet et son intervalle. Si une même équipe traite tout un lot, vérifie la dépendance avant de compter chaque fiche comme une observation indépendante.

En Control, conserve une surveillance chronologique avec une règle de réaction. Répéter un test au seuil de 5 % sur 12 mois indépendants alors que H₀ est toujours vraie donne, si le risque par mois est exactement 5 %, une probabilité d’au moins une fausse alerte de 1 − 0,95¹² ≈ 46 %. Distingue une recherche exploratoire de la confirmation prévue au protocole.

**Au seuil de 5 %, que dire si p vaut 0,13 puis si un autre essai prévu affiche 0,000 ?**

<details><summary>Correction</summary>

Pour le premier, les données ne suffisent pas à rejeter H₀. La formulation de la p. 354 qui rejette aussi l’alternative est trompeuse. Pour le second, avec un arrondi à trois décimales, écris p < 0,001. Même une valeur minuscule ne mesure ni la probabilité d’avoir fait une erreur de type I dans ce dossier, ni l’importance économique de l’effet. Cherche aussi la taille du gain et les coûts induits.

</details>

#### Préparer une analyse de puissance pour une proportion

*CSSC v2, ch. 23, pp. 364–381*

Pour détecter une diminution d’un taux, saisis une valeur nulle p₀, une valeur alternative p₁, le seuil, le sens et la puissance. Définis l’événement avec soin. Si le logiciel attend les succès et que tu comptes les défauts, vérifie le sens de l’alternative. Choisis quel paramètre résoudre au lieu de confondre puissance et taille d’échantillon.

Exemple unilatéral de diminution avec p₀ = 0,10, p₁ = 0,05, risque de première espèce 5 % et puissance 80 %. Approximation normale sans correction de continuité pour un échantillon. Additionne 1,645√(0,10 × 0,90) ≈ 0,4935 et 0,842√(0,05 × 0,95) ≈ 0,1835. Divise la somme par l’écart 0,05 puis élève au carré. On obtient environ 183,34, soit 184 observations indépendantes après arrondi supérieur.

Reproduis le plan dans un outil de puissance en imposant les mêmes paramètres et examine la puissance obtenue. La loi binomiale est discrète. Une procédure exacte, une correction de continuité ou d’autres quantiles peuvent changer le nombre requis. À 184 observations, le nombre moyen de défauts sous l’alternative vaut seulement 9,2.

**Peut-on utiliser ce résultat pour deux dépôts mesurés chacun sur un échantillon ?**

<details><summary>Correction</summary>

Non. Le taux de référence était traité comme fixé. Deux proportions estimées apportent deux incertitudes. Définis les volumes et la répartition des observations dans le plan à deux groupes.

</details>

#### Prévoir la puissance avant de collecter

Alpha est le risque de rejeter l’hypothèse nulle quand elle est vraie. Bêta dépend de la valeur véritable sous l’alternative. La puissance 1−β est la probabilité de détecter un effet donné. Commence par choisir la différence minimale utile δ, puis une dispersion σ estimée, le sens du test et les risques acceptables.

Pour deux groupes indépendants équilibrés, approximation normale bilatérale avec variances égales, n par groupe ≈ 2 × (z₁₋α/₂ + z₁₋β)² × σ²/δ². Pour α = 5 %, puissance 80 %, σ = 6 et δ = 3, n ≈ 2 × (1,96 + 0,84)² × 36/9 = 62,72. Prévoir au moins 63 par groupe avant pertes. Utiliser une méthode t adaptée pour affiner le plan quand la variance est estimée.

*CSSC ch. 22–23 · NIST §7.2.2.2*

**Que se passe-t-il si la différence utile tombe à 1,5 ?**

<details><summary>Correction</summary>

Le dénominateur est divisé par quatre. Repartir du résultat non arrondi donne 250,88, soit 251 par groupe. La précision d’une estimation et la puissance d’un test répondent à deux questions différentes.

</details>

**Probabilité de détecter un effet**

Définis l’écart minimal utile, le risque de fausse alarme et la dispersion attendue. La puissance concerne un effet et un plan donnés. Elle ne s’interprète pas comme la probabilité que l’hypothèse soit vraie.

3.3.1–4 / IV.B

Un test compare des données à une hypothèse nulle H0 (par exemple différence moyenne=0) et une alternative H1. Définis avant la collecte si le test est bilatéral ou unilatéral selon la question ; ne choisis pas le sens après avoir vu les données. Alpha est la probabilité de rejeter H0 lorsqu'elle est vraie (type I) sous les conditions du test. Beta est le risque de ne pas rejeter H0 pour un effet alternatif spécifié (type II), puissance=1−beta. Augmenter n tend à augmenter puissance pour un effet donné.

La p-value est la probabilité, sous H0 et le modèle, d'obtenir une statistique au moins aussi extrême que celle observée ; ce n'est pas la probabilité que H0 soit vraie. Si p≤alpha, rejeter H0 ; sinon ne pas rejeter. Ne pas rejeter ne prouve pas l'égalité ; pour établir équivalence, il faut une méthode dédiée et une marge pertinente. Vérifie hypothèses, taille d'effet et intervalle de confiance.

Les comparaisons multiples augmentent le risque de faux positifs ; planifie analyses et corrections appropriées. La signification opérationnelle doit être évaluée séparément de la signification statistique.

Dimensionner un test de proportion. Pour H0 à p₀ = 0,10, une valeur à détecter p₁ = 0,06, un seuil bilatéral de 5 % et une puissance cible de 80 %, une approximation normale est n ≈ [1,96√(p₀(1−p₀)) + 0,84√(p₁(1−p₁))]²/(p₁−p₀)². Les racines valent 0,3 et environ 0,23749. On obtient (0,588 + 0,19949)²/0,0016 ≈ 387,6, donc 388 observations. Il s’agit d’une approximation pour une référence fixée, à confirmer par la méthode de test retenue. Un intervalle à marge donnée répond à une autre question.

Pour comparer une seule moyenne à une cible avec σ anticipé de 4 et un écart utile de 2, l’approximation normale à 5 % bilatéral et 80 % de puissance donne [(1,96+0,84)×4/2]² = 31,36, soit 32 mesures. Avec σ estimé et un test t, affine par la loi t non centrale. Pour chaque n, la non-centralité vaut 2√n/4 et les degrés de liberté n−1. Le premier n atteignant la cible est 34 sous les hypothèses du test.

**Exemple** · p=0,03, alpha=0,05, différence moyenne 0,1 min alors que le projet exige 5 min : résultat statistiquement significatif mais peu pertinent.

**p=0,08, alpha=0,05. Quelle conclusion et limite ?**

<details><summary>Correction</summary>

Ne pas rejeter H0 ; données insuffisantes pour conclure à une différence au seuil choisi, mais pas preuve d'égalité.

</details>

**Un gain estimé de 0,4 minute a un IC à 95 % de 0,1 à 0,7. Le gain minimal utile est une minute. Décide.**

<details><summary>Correction</summary>

Avec le test bilatéral associé, zéro est exclu mais toute la plage reste sous le seuil métier. Fixe avant collecte l’effet à détecter. Pour deux moyennes indépendantes équilibrées, approximation normale n par bras ≈ 2(1,96+0,84)²σ²/δ² à 5 % bilatéral et 80 % de puissance. Avec σ = 3 et δ = 1, arrondis 141,12 à 142 puis affine pour le test réel.

</details>

## A04 · Choisir le test statistique : arbre de décision

#### Faire varier le plan avant de choisir le test

*CSSC · Green · CSSC Green v2.0, ch. 22, p. 345–352 · NIST §§7.3.1.1 et 1.3.5.3*

Imagine une campagne de diagnostic. Si le résultat est une durée, demande si le centre, la dispersion ou la forme de sa distribution intéresse le responsable. Une moyenne comparée à une cible fixe appelle un test t lorsque l’écart type est estimé et les hypothèses le permettent. Pour deux équipes indépendantes, compare les moyennes par Welch. Si chaque appareil est testé par les deux méthodes, calcule sa différence et fais le test t sur cette série. L’ordre de passage peut lui-même modifier le résultat. Équilibre-le dès la conception.

Pour un résultat conforme ou non, une cible connue conduit au test d’une proportion. Deux lots indépendants appellent deux proportions, avec un test exact de Fisher possible pour de petits tableaux. Si les mêmes appareils reviennent après modification, utilise les discordances de McNemar. La p. 347 réutilise les mêmes personnes dans un exemple à deux proportions. Ce lien change le calcul de l’incertitude.

Pour une variance comparée à une cible σ₀² sous normalité, utilise (n − 1)s²/σ₀². Pour deux variances indépendantes sous normalité, le rapport des variances suit une loi F sous égalité. Ne remplace pas un échantillon de référence incertain par une constante sans le justifier. Un test de normalité ou d’ajustement répond encore à une autre question.

**Le second passage contient lui aussi 30 mesures, mais les numéros de série ont disparu. Peut-on apparier ligne par ligne ?**

<details><summary>Correction</summary>

Non. Le nombre identique de lignes ne garantit pas la correspondance. Récupère les identifiants ou une clé vérifiable. Si une partie du parc est commune, supposer deux groupes indépendants serait aussi fragile. Documente la limite avant toute comparaison.

</details>

#### Construire le raisonnement avant de sélectionner le test

Identifie l’unité indépendante, la nature de la réponse, le nombre de groupes, la présence de paires et la quantité recherchée. Une durée moyenne, une médiane et une probabilité de dépasser une heure conduisent à des analyses différentes sur les mêmes données.

Deux dépôts avec équipements distincts et durée moyenne visée orientent vers Welch. Les mêmes équipements avant et après orientent vers les différences appariées. Un résultat binaire sur des paires conduit à McNemar. Trois équipes indépendantes et une réponse continue orientent vers une ANOVA adaptée. Vérifie ensuite hypothèses, valeurs aberrantes, tailles et puissance. Un test de rang ne répond pas automatiquement à une question sur les moyennes.

*CSSC ch. 22 · ASQ Green IV.B.2*

**Une équipe veut prouver que deux méthodes sont équivalentes. Une valeur p de 0,40 au test d’égalité suffit-elle ?**

<details><summary>Correction</summary>

Non. Définir une marge d’équivalence justifiée avant collecte et utiliser deux tests unilatéraux ou l’intervalle correspondant. Une étude peu puissante peut ne détecter aucune différence importante.

</details>

**Décisions binaires appariées**

Compte les passages oui vers non et non vers oui. Sous égalité marginale, les deux directions sont équiprobables parmi les discordances. Utilise le calcul exact si elles sont rares.

3.3.4 / IV.B

Commence par le type de réponse (continue, rang, proportion, comptage), le nombre de groupes, la question (centre, dispersion, association) et le plan (indépendant, apparié, blocs). Pour une moyenne continue : t à un échantillon versus référence, t apparié sur différences pour avant/après des mêmes unités, t de Welch pour deux groupes indépendants si variances possiblement différentes, ANOVA à un facteur pour plusieurs groupes. Pour des données non normales ou ordinales, évalue méthodes à rangs, transformation ou modèle adapté. Pour proportions : tests à une ou deux proportions ou exacts lorsque effectifs faibles ; khi-deux pour association entre catégories.

Vérifie indépendance, distribution pertinente (différences pour le t apparié, résidus pour ANOVA), outliers, taille d'échantillon, variance et conditions d'approximation. Choisis l'hypothèse en fonction du paramètre réellement testé : un test de rang ne teste pas toujours strictement l'égalité des médianes.

Les observations avant/après non appariées ne deviennent pas appariées parce que les périodes sont proches. Si les mêmes actifs sont mesurés deux fois, exploite le lien. Documente sélection, assumptions, estimation, IC et conclusion métier.

**Exemple** · Même 25 appareils mesurés avant/après une modification approuvée : t apparié sur différences si approprié ; deux groupes d'appareils indépendants : Welch.

**Choisis un test pour la proportion de dossiers rejetés dans deux groupes indépendants et pour trois moyennes d'ateliers.**

<details><summary>Correction</summary>

Test de deux proportions (ou exact selon effectifs) ; ANOVA ou Welch ANOVA selon hypothèses.

</details>

**On compare deux outils en chronométrant les mêmes 18 personnes. Puis on classe chaque essai conforme ou non. Peut-on garder le même test ?**

<details><summary>Correction</summary>

Pour le temps, travaille sur les 18 différences et vérifie leur distribution pour un t apparié. Randomise l’ordre pour limiter l’apprentissage. Pour la conformité appariée, McNemar exploite les paires discordantes. Avec peu de discordances, une version binomiale exacte est appropriée. Les 36 enregistrements ne représentent pas 36 personnes indépendantes.

</details>

## A05 · Tests t et variance : calcul et interprétation

#### Refaire les deux calculs t du manuel

*CSSC · Green · CSSC Green v2.0, ch. 22, p. 347–350 et 356–359 · NIST §§7.2.2 et 1.3.5.3*

Dans le premier cas, suppose la cible 168 fixée et 500 observations indépendantes. La moyenne est 175 et l’écart type estimé 2,2. L’erreur standard vaut 2,2 ÷ √500 ≈ 0,09839. L’écart à la cible est de 7 unités. La statistique vaut donc 7 ÷ 0,09839 ≈ 71,15 avec 499 degrés de liberté. Le calcul repose sur les valeurs non arrondies. Une surface de 500 acres n’établit pas à elle seule l’existence de 500 mesures indépendantes. Une météo commune et une référence historique estimée méritent un examen.

Pour les durées des pages 357–358, les sommes sont de 468 et 436 minutes pour 34 observations par groupe. Les moyennes valent 13,7647 et 12,8235 minutes. Les écarts types corrigés sont 6,5554 et 5,0720. Sous indépendance, l’erreur standard de Welch vaut √(6,5554²/34 + 5,0720²/34) ≈ 1,4215 minute. Divise la différence de 0,9412 minute par 1,4215. On trouve t ≈ 0,6621. La formule de Welch donne environ 62,09 degrés de liberté et la probabilité unilatérale A > B vaut 0,2552.

La borne inférieure unilatérale à 95 % est environ 0,9412 − 1,670 × 1,4215 = −1,43 minute. Une borne négative ne confirme pas que A est plus lent. Le résultat ne démontre pas l’équivalence. Pour l’établir, conviens d’une marge métier et d’une procédure d’équivalence avant la collecte.

**Les deux moyennes sont sous 15 minutes. Peut-on en déduire qu’aucune tâche ne dépasse le forfait ?**

<details><summary>Correction</summary>

Non. Le tableau contient notamment des durées de 30 et 32 minutes. Si le risque concerne les dépassements, calcule leur proportion et leur coût, puis examine le type de tâche. La comparaison de deux moyennes répond à une autre question.

</details>

#### Trois emplois du χ² et une limite importante du manuel

*CSSC v2, ch. 22, pp. 348–351 · NIST §1.3.5.8 · Minitab, 1 Variance*

Le χ² d’adéquation compare des effectifs à une loi théorique. Le χ² d’indépendance compare les cellules d’un tableau à ce que prédisent ses marges. Le test d’une variance utilise une autre construction. Si des observations indépendantes suivent une même loi normale et que la variance vaut σ₀², (n−1)s²/σ₀² suit une loi χ² à n−1 degrés de liberté.

La suggestion de la page 350 d’appliquer directement ce dernier test aux données non normales demande une réserve. Sans la normalité, cette loi exacte de référence ne tient généralement plus. Un grand n ne justifie pas automatiquement la calibration classique. Vérifie l’indépendance et les queues. Pour une seule variance, étudie une méthode telle que Bonett selon les conditions documentées par Minitab. Pour plusieurs groupes, Levene répond à une autre question.

Exemple, n = 16, écart-type observé 6 et valeur de référence 4. Sous les hypothèses classiques, χ² = 15 × 36/16 = 33,75 avec 15 degrés de liberté. Pour un test unilatéral supérieur au seuil de 5 %, la borne est environ 24,996. On rejette la valeur de référence dans le sens d’une dispersion supérieure. Le sens a été fixé avant analyse.

**Les durées présentent une forte asymétrie et quelques arrêts interminables. Peut-on garder la même conclusion ?**

<details><summary>Correction</summary>

Le calcul numérique de 33,75 reste possible. L’interprétation par la loi χ² n’est plus établie. Examiner les mécanismes de mélange, la pertinence de l’écart-type et les hypothèses de la méthode de remplacement.

</details>

#### Lire un résultat de test sans surinterpréter la valeur p

Pour des mesures appariées, réduis chaque paire à sa différence et analyse ces différences. Pour des échantillons indépendants, le test de Welch accepte des variances différentes. Choisis l’hypothèse unilatérale ou bilatérale avant de consulter les résultats. Vérifie indépendance, valeurs influentes et forme des distributions, surtout à faible effectif.

Supposons 25 différences indépendantes, une moyenne de −3 minutes et un écart-type de 5. Erreur standard = 5/√25 = 1. Sous une différence nulle, t = −3/1 = −3 avec 24 degrés de liberté. Avec t critique bilatéral 2,064 à 95 %, l’intervalle est −3 ± 2,064, soit [−5,064 à −0,936]. L’écart nul est exclu mais un gain inférieur à deux minutes reste plausible.

*CSSC ch. 22 · ASQ Green IV.B.2*

**Peut-on garantir le gain contractuel de deux minutes ?**

<details><summary>Correction</summary>

Non. La borne la moins favorable correspond à 0,936 minute de gain. Utilise un protocole et une borne adaptés à l’affirmation exacte. La valeur p ne mesure pas la probabilité que H0 soit vraie.

</details>

**Deux moyennes indépendantes**

Additionne les variances estimées de chaque moyenne puis prends la racine. Divise l’écart de moyennes par cette erreur-type et utilise les degrés de liberté de Welch. Des mesures répétées changeraient le plan.

3.4.1–2 / IV.B

Pour un échantillon, t=(x̄−μ0)/(s/√n), ddl=n−1. Pour un t apparié, calcule di=après−avant puis t=(d̄−0)/(sd/√n). Pour deux échantillons indépendants, Welch utilise t=(x̄1−x̄2)/√(s1²/n1+s2²/n2) et ddl approchés ; le t pooled suppose variances égales et utilise une variance combinée. Les tests supposent indépendance et distribution appropriée des données/différences ; robustesse dépend de taille et forme.

Pour tester une variance de population normale, χ²=(n−1)s²/σ0² avec ddl=n−1. Les tests F de deux variances sont sensibles à non-normalité ; Levene ou Brown-Forsythe sont souvent plus robustes. L'égalité des variances ne doit pas être déduite automatiquement d'un p>0,05.

Calcule statistique, ddl, p ou compare au seuil critique ; donne la différence estimée et son intervalle. Si une procédure teste de nombreuses variables, anticipe multiplicité et évite sélection a posteriori des résultats.

Deux groupes indépendants. Pour n₁ = n₂ = 10, moyennes 15 et 12, écarts-types 4 et 2, pose a = 16/10 et b = 4/10. Welch donne t = 3/√(a+b) = 2,121. Les degrés de liberté valent (a+b)²/[a²/9+b²/9] ≈ 13,24. Le seuil bilatéral de 5 % est proche de 2,16. Le résultat ne permet pas de rejeter l’égalité. Ce n’est pas une preuve d’équivalence.

Pour tester l’égalité des variances de ces deux populations supposées normales, le rapport fixé dans cet ordre est 16/4 = 4. Les degrés de liberté sont 9 et 9. La borne supérieure bilatérale à 5 % est environ 4,026. Le rapport est juste en dessous. N’utilise pas ce résultat comme preuve que les variances sont identiques. Une analyse de sensibilité avec Levene centré sur la médiane est utile quand les queues sont lourdes.

**Exemple** · n=25, moyenne=12, s=5, H0 μ=10 : t=(12−10)/(5/5)=2, ddl24. Bilatéral à 5%, critique≈2,064 : ne pas rejeter ; ne prouve pas égalité.

**n=16, différence moyenne appariée −3, sd=4. t et ddl ?**

<details><summary>Correction</summary>

SE=1 ; t=−3 ; ddl=15. Comparer à t critique selon alpha ; interpréter le signe.

</details>

**Seize différences indépendantes approximativement normales ont moyenne 3 et écart-type 4. Teste une moyenne nulle et prépare un test de variance contre 9.**

<details><summary>Correction</summary>

Erreur-type = 4/4 = 1. Le t observé vaut 3 avec 15 degrés de liberté. La valeur critique bilatérale à 5 % vaut environ 2,131. L’intervalle est [0,869 ; 5,131]. Pour la variance, χ² = 15×16/9 = 26,67 avec 15 degrés de liberté. Compare aux bornes 6,262 et 27,488. La variance de référence reste compatible au seuil bilatéral de 5 %.

</details>

## A06 · ANOVA, égalité des variances et post-hoc

#### Après le test global, choisir une comparaison défendable

Dans une ANOVA classique, les observations indépendantes fluctuent autour de la moyenne de leur groupe. Sous l’égalité des moyennes, le carré moyen entre groupes et le carré moyen résiduel estiment la même variance. Un rapport F élevé indique que la séparation des moyennes dépasse ce qu’explique le bruit interne selon ce modèle.

Vérifie résidus contre ajustements, ordre temporel et graphique de normalité. Des variances très différentes avec tailles inégales fragilisent le test classique. Envisager Welch pour des groupes indépendants. Pour comparer toutes les paires dans le cadre classique, Tukey contrôle le risque familial. Pour plusieurs traitements contre un seul témoin, envisager Dunnett. Planifie les contrastes et la taille d’échantillon à partir des écarts utiles.

*NIST §7.4.3.3 · CSSC ch. 22–23*

**Pourquoi ne pas lancer six tests à 5 % pour quatre groupes ?**

<details><summary>Correction</summary>

Quatre groupes forment 4 × 3/2 = 6 paires. Chaque test crée une occasion d’erreur. Bonferroni affecterait 0,05/6 ≈ 0,00833 à chaque comparaison pour borner le risque familial, même sans indépendance entre tests.

</details>

**Plusieurs moyennes indépendantes**

Compare variation expliquée par les ateliers et variation résiduelle en tenant compte des degrés de liberté. Un rejet global appelle des contrastes planifiés ou des comparaisons ajustées.

3.4.3 / IV.B

Une ANOVA à un facteur compare les moyennes de k groupes indépendants. H0 : toutes les moyennes égales ; H1 : au moins une diffère. Décompose somme des carrés totale en variation entre groupes (SSB) et dans groupes (SSW). ddl entre=k−1, ddl dans=N−k ; MS=SS/ddl ; F=MSB/MSW. Une grande statistique F indique que variation entre groupes domine la variation interne.

Hypothèses classiques : indépendance, résidus approximativement normaux et variances homogènes. Inspecte graphiques de résidus, Q-Q plots et tests de variance ; Welch ANOVA est une alternative pour variances différentes. Si F significatif, le test global ne dit pas quels groupes diffèrent : utilise comparaisons post-hoc adaptées (Tukey sous hypothèses usuelles, Games-Howell pour variances inégales), correction de multiplicité et taille d'effet.

Dimensionne l'expérience selon effet minimal et dispersion, avec répartition représentative et mesures indépendantes. Ne traite pas des répétitions du même actif comme groupes indépendants. Les blocs ou mesures répétées demandent un modèle adapté.

Planifier une ANOVA. Pour trois groupes équilibrés de moyennes attendues 10, 12, 14 avec sigma commun 4, la moyenne générale cible vaut 12. L’effet standardisé f = √[(4+0+4)/3]/4 ≈ 0,408. Pour n par groupe, cherche le premier n donnant au moins la puissance voulue sous une loi F non centrale, degrés de liberté 2 et 3n−3, non-centralité 3nf². Le seuil critique vient de la F centrale au quantile 1−α. Prévois les exclusions avant de lancer les mesures. À α = 5 % et pour une puissance de 80 %, on obtient 21 observations par groupe, soit 63 au total et une puissance calculée de 81,5 %.

Normalité et dispersion. Sur un graphique quantile-quantile des résidus, inspecte les extrémités, puis les écarts par groupe. Un Shapiro-Wilk à p = 0,18 ne prouve pas la normalité. Un Levene à p = 0,01 fournit un signal contre l’homogénéité au seuil de 5 %. Si les observations sont indépendantes et le modèle de moyenne pertinent, compare l’ANOVA de Welch au résultat classique. En cas de répétitions sur les mêmes personnes, revois d’abord le plan.

**Exemple** · 3 groupes, N=30, SSB=80, SSW=135 : MSB=80/2=40 ; MSW=135/27=5 ; F=8, ddl(2,27). Comparer au seuil ou p du logiciel.

**4 groupes, N=40, SSB=90, SSW=180 : F ?**

<details><summary>Correction</summary>

MSB=30 ; MSW=5 ; F=6, ddl(3,36).

</details>

**Trois groupes indépendants de cinq observations donnent une somme des carrés intergroupes de 48 et résiduelle de 36. Construis l’ANOVA.**

<details><summary>Correction</summary>

Les degrés de liberté valent 2 et 12. Les carrés moyens valent 24 et 3. F = 8 dépasse le seuil à 5 % voisin de 3,89. Au moins une moyenne diffère. Examine indépendance, graphique normal des résidus et dispersion par groupe. Si les variances sont très différentes, envisage Welch. Pour localiser les différences, contrôle la multiplicité avec une procédure adaptée comme Tukey sous variances communes.

</details>

#### Quel atelier explique la variation ?

Les délais en heures de trois ateliers indépendants sont A (2, 3, 4), B (5, 6, 7), C (8, 9, 10). Construis le rapport F de l’ANOVA à un facteur et interprète-le avec un seuil critique fourni de 5,14.

<details><summary>Solution et variante</summary>

Les moyennes sont 3, 6 et 9. La moyenne générale est 54/9 = 6. Variation entre ateliers = 3 × [(3 − 6)² + (6 − 6)² + (9 − 6)²] = 54. Variation interne = 3 × (1 + 0 + 1) = 6. Degrés de liberté respectifs = 3 − 1 = 2 et 9 − 3 = 6. Carrés moyens = 54/2 = 27 et 6/6 = 1. F = 27/1 = 27 dépasse 5,14. Sous indépendance, erreurs normales et variance commune, on rejette l’égalité globale. Des comparaisons ajustées restent nécessaires pour localiser les écarts.

Si les mêmes trois machines passent dans chaque atelier, les mesures sont liées. Bloquer par machine, examiner les effets d’ordre et reconsidérer le modèle. Trois données par groupe renseignent très peu sur la normalité.

[NIST · 7.4.3.3](https://www.itl.nist.gov/div898/handbook/prc/section4/prc433.htm)

</details>

## A07 · Tests non paramétriques et données ordinales

#### Quand les rangs répondent à une autre question que le client

*CSSC · Green · CSSC Green v2.0, ch. 22, p. 351–352 et 359–362*

L’exemple de la page 362 fournit 52 comptages. Douze valent exactement 3. Le calcul des rangs signés avec exclusion des écarts nuls en conserve 40, dont 33 au-dessus et 7 en dessous. Classe les amplitudes des écarts à 3 en donnant aux ex æquo le rang moyen. Les 13 écarts absolus de 1 reçoivent le rang 7. Les 17 écarts de 2 reçoivent le rang 22, les 8 écarts de 3 le rang 34,5 et les 2 écarts de 4 le rang 39,5. Les 7 écarts négatifs ont une somme de rangs de 4 × 7 + 3 × 22 = 94. Sur 40 × 41 ÷ 2 = 820, il reste 726 de rangs positifs, comme dans la sortie du manuel.

Pour interpréter Wilcoxon comme un test de position, vérifie notamment la symétrie des écarts sous le modèle. Des données discrètes comportant de nombreuses égalités demandent de préciser le traitement des zéros et la méthode de calcul. Pour deux groupes indépendants, Mann-Whitney utilise les rangs communs. Lire son résultat comme un simple écart de médianes suppose des distributions de forme comparable.

**Le responsable veut savoir si plus de la moitié de tous les dossiers contiennent au moins quatre lignes. Faut-il enlever les douze dossiers à trois lignes ?**

<details><summary>Correction</summary>

Non. Transforme chaque observation en indicateur « au moins quatre ». On obtient 33/52 ≈ 63,46 %. Pour une proportion frontière de 0,5 et des observations indépendantes, la probabilité binomiale d’au moins 33 succès vaut environ 0,0352. C’est une autre hypothèse que la symétrie autour de 3. Supprimer les égalités aurait donné 33/40 et changé la population.

</details>

#### Mood, Kruskal-Wallis, Friedman ou Wilcoxon ?

Commence par le plan. Pour plusieurs groupes indépendants, Kruskal-Wallis classe les observations ensemble. Mood compare les fréquences de part et d’autre de la médiane commune. Il perd l’information sur les distances et peut manquer de puissance. Pour des blocs complets utilise Friedman. Pour deux relevés appariés, les rangs signés de Wilcoxon exploitent l’amplitude ordonnée et le signe, sous symétrie des différences pour une interprétation de position.

Exemple de Mood. Sur trois dépôts indépendants de 20 délais chacun, la médiane globale sépare sans égalités les observations en deux moitiés. Au-dessus on compte 4, 10 et 16. En dessous 16, 10 et 4. Chaque case attendue vaut 30 × 20/60 = 10. Les quatre écarts non nuls ont une amplitude de 6. χ² = 4 × 36/10 = 14,4 avec (2−1)(3−1) = 2 degrés de liberté. Au seuil de 5 %, la valeur critique proche de 5,99 est dépassée. Le résultat global ne désigne pas les paires responsables.

Définis le traitement des égalités à la médiane avant l’analyse. Pour les rangs globaux, un ex æquo aux places 3 et 4 reçoit 3,5. La correction de Kruskal-Wallis divise H brut par 1 − Σ(t³−t)/(N³−N), avec t la taille de chaque groupe d’ex æquo. Si toutes les observations sont égales, ce diviseur est nul. Aucune discrimination par les rangs n’est alors possible.

*PeopleCert Green 3.5.2–6 · NIST Dataplot, Median Test, Friedman, Signed Rank*

**Les mêmes véhicules sont chronométrés dans les trois dépôts. Peut-on conserver ce test de Mood pour groupes indépendants ?**

<details><summary>Correction</summary>

Les véhicules forment des blocs. Utiliser un plan apparié, vérifier l’effet de l’ordre de passage et envisager Friedman pour les trois mesures par véhicule.

</details>

**Plusieurs traitements appariés**

Classe les traitements à l’intérieur de chaque bloc puis compare les sommes de rangs. Les blocs doivent être indépendants entre eux. Un test pour groupes indépendants perdrait la structure du plan.

3.5.1–6 / IV.B

Les tests non paramétriques ne sont pas exempts d'hypothèses. Mann-Whitney compare deux groupes indépendants sur les rangs (interprétation de décalage de médiane seulement si formes compatibles). Kruskal-Wallis étend aux groupes indépendants multiples ; Mood's median test compare des proportions de valeurs de part et d'autre d'une médiane commune, sous conditions. Friedman compare plusieurs traitements appariés/blocs via rangs. Le test du signe analyse le sens des différences autour d'une médiane ; Wilcoxon signed-rank utilise rangs des différences appariées et suppose notamment une symétrie appropriée pour l'interprétation de décalage.

Choisis selon indépendance, appariement, échelle et paramètre d'intérêt. Les valeurs égales et petits effectifs affectent le calcul exact ; utilise logiciel/table adaptés. Les méthodes de rang peuvent détecter une différence de distribution qui n'est pas seulement une différence de médiane. Présente médianes, quantiles et effets pratiques.

Un délai très asymétrique peut justifier une transformation, un modèle adapté ou un test de rang selon la question. Ne choisis pas le test qui donne le plus petit p après essais multiples.

Deux groupes indépendants. Pour A = 1, 2, 4 et B = 3, 5, 6, classe les six valeurs ensemble. La somme des rangs de A est 7. U_A = 7 − 3×4/2 = 1 et U_B = 9−1 = 8. Sur les 20 répartitions équiprobables de trois rangs, deux donnent U_A ≤ 1. Par symétrie p bilatérale exacte = 4/20 = 0,20. Un petit U ne suffit donc pas pour conclure avec si peu de données.

Trois groupes indépendants. Pour A = 1,2, B = 3,4 et C = 5,6, les sommes de rangs sont 3,7,11. Kruskal-Wallis donne H = 12/[6×7] × (9/2+49/2+121/2) − 3×7 ≈ 4,57. Les groupes sont trop petits pour privilégier l’approximation χ². Sur 90 répartitions étiquetées, les six permutations des trois paires adjacentes maximisent H. La probabilité exacte vaut 6/90 ≈ 0,067. Corrige les ex æquo dans les cas réels.

Test de la médiane de Mood. A = 1,2,3,8 et B = 4,5,6,7. La médiane commune est 4,5. A compte trois valeurs en dessous et une au-dessus. B en compte une et trois. Les effectifs théoriques valent deux partout. Utilise ici Fisher bilatéral, 34/70 ≈ 0,486, plutôt que le χ² asymptotique. Précise le traitement des égalités à la médiane. Réduire les valeurs à deux catégories fait perdre de l’information.

Trois méthodes dans quatre blocs. Classe les temps à l’intérieur de chaque bloc. Si chaque bloc donne A premier, B deuxième et C troisième, les sommes sont 4, 8 et 12. Friedman donne 12/(4×3×4) × (16+64+144) − 3×4×4 = 8. Sous permutations indépendantes dans chaque bloc, six configurations sur 6⁴ atteignent ce maximum, soit p ≈ 0,00463. La variabilité du niveau moyen entre agents est ainsi neutralisée.

**Exemple** · Trois fournisseurs indépendants avec délais très asymétriques : Kruskal-Wallis si la question porte sur distributions/rangs ; pour mêmes actifs soumis à trois méthodes, Friedman.

**Même 20 techniciens notent deux interfaces sur échelle ordinale ; quelles options ?**

<details><summary>Correction</summary>

Test du signe pour direction des différences, ou Wilcoxon signed-rank si les différences/rangs et hypothèses conviennent.

</details>

**Différences appariées +1, −2, +3, +4, +5, +6. Calcule le test du signe et prépare Wilcoxon.**

<details><summary>Correction</summary>

Cinq signes positifs sur six. Sous équiprobabilité, p bilatérale exacte = 2×(6+1)/64 = 0,21875. Pour Wilcoxon, classe les valeurs absolues puis restitue les signes. W+ = 1+3+4+5+6 = 19 et W− = 2. Sous symétrie et sans ex æquo, seules les sommes 0, 1 et 2 dans chaque queue sont aussi extrêmes, soit 6/64. Aucune des deux méthodes ne rejette à 5 %.

</details>

#### Wilcoxon et signes des écarts

On soustrait le délai initial du délai final de cinq ordres comparables appariés. Écarts en minutes −4, +1, −2, −5, +3. Calcule les deux sommes de rangs et distingue-les d’un test du signe.

<details><summary>Solution et variante</summary>

Vérifier que les paires sont indépendantes entre elles. Classer les amplitudes 1, 2, 3, 4, 5 puis rétablir les signes. W+ = 1 + 3 = 4 et W− = 4 + 2 + 5 = 11 en valeur absolue. Contrôle = 4 + 11 = 15 = 5 × 6/2. Le minimum bilatéral vaut 4. Certains logiciels donnent W+ même en bilatéral. Le test du signe ne retiendrait que 2 hausses sur 5.

Pour tester un centre nul avec les rangs signés on suppose la symétrie des différences. En cas d’asymétrie forte, revenir au test du signe pour une question de médiane. Déclarer la convention sur les zéros et les ex æquo avant le calcul.

[NIST · Dataplot · Signed Rank](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/signrank.htm)

</details>

#### Friedman et effet de bloc

Chaque technicien teste trois écrans A, B et C dans un ordre randomisé. Temps par technicien en secondes (10,12,14), (22,20,24), (4,5,6). Les différences de vitesse individuelle sont fortes. Classe les interfaces dans chaque bloc.

<details><summary>Solution et variante</summary>

Un bloc regroupe les trois mesures d’une même personne. Attribuer le rang 1 au temps le plus court. Les lignes deviennent (1,2,3), (2,1,3), (1,2,3). Cumuls par écran 4, 5 et 9. Pour b = 3 blocs et k = 3 interfaces, Q = 12 × ΣR²/[bk(k+1)] − 3b(k+1) = 12 × (16 + 25 + 81)/36 − 36 ≈ 4,667. C finit dernier dans chaque bloc. Sur si peu de blocs, évaluer la significativité par permutation dans chaque ligne sous H0.

Un technicien abandonne avant le troisième écran. La formule suppose des blocs complets. Examiner la cause de l’abandon et le biais possible avant d’écarter ce bloc. Utiliser une méthode adaptée aux données incomplètes si nécessaire.

[NIST · Dataplot · Friedman](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/friedman.htm)

</details>

#### Kruskal-Wallis et rangs globaux

Trois groupes indépendants de délais donnent A (1, 4), B (2, 3), C (5, 6). Quelle statistique H obtient-on sans ex æquo ? Pourquoi ne pas classer chaque atelier séparément ?

<details><summary>Solution et variante</summary>

Réunir les N = 6 délais. Leurs valeurs coïncident ici avec leurs rangs. Les sommes R sont 5, 5 et 11. Leur somme doit valoir N(N+1)/2 = 21. Avec nᵢ observations par groupe, calculer Σ(Rᵢ²/nᵢ) = 25/2 + 25/2 + 121/2 = 85,5. Alors H = 12 × 85,5/(6 × 7) − 3 × 7 ≈ 3,429. Un classement interne donnerait 1 et 2 partout et détruirait l’information recherchée.

Avec deux observations par groupe, préférer une permutation exacte sous échangeabilité à l’approximation du khi-deux. Les ex æquo exigent des rangs moyens et une correction. Des distributions de formes différentes compliquent toute conclusion sur les seules médianes.

[NIST · 7.4.1](https://www.itl.nist.gov/div898/handbook/prc/section4/prc41.htm)

</details>

## A08 · Proportions, tableaux de contingence et khi-deux

#### Reconstruire la probabilité d’un excès de défauts

*CSSC · Green · CSSC Green v2.0, ch. 22, p. 345–347 et 354–355*

L’exemple du manuel donne 38 événements sur 142 essais. Pour le transposer, imagine 142 demandes indépendantes dont 38 réouvertes. Le taux observé vaut 38 ÷ 142 = 0,2676. La référence fixée avant l’étude vaut 0,20. L’écart observé est donc de 6,76 points. Si la référence est elle-même issue d’un petit échantillon, reprends la comparaison en tenant compte des deux sources d’incertitude.

Pour un excès fixé à l’avance, H₀ est p ≤ 0,20 contre p > 0,20. Le cas frontière donne la probabilité maximale d’observer autant d’événements sous H₀. Le modèle binomial suppose un nombre fixé d’essais indépendants à probabilité constante. Pour exactement k échecs, multiplie le nombre de combinaisons de k essais parmi 142 par 0,20ᵏ puis par 0,80 à la puissance 142 − k. Additionne ces probabilités de 38 à 142. Avec une fonction de répartition F, saisis 1 − F(37). On obtient 0,03130, ce qui confirme la sortie p. 355.

À α = 0,05, ce signal justifie une enquête. À α = 0,01 fixé à l’avance, le même échantillon ne franchit pas le seuil. Le calcul seul ne dit pas si un outil, la sélection des demandes ou l’organisation a produit l’écart.

**Pourquoi le raccourci 1 − F(38) serait-il incorrect ?**

<details><summary>Correction</summary>

Il exclut les 38 cas effectivement observés. « Au moins 38 » inclut 38. Le complément porte donc sur « 37 ou moins ». Avec une variable discrète, un décalage d’une unité peut changer la décision.

</details>

#### Lire une table de contingence à partir du mode de collecte

Un test d’indépendance étudie deux classifications dans un échantillon. Un test d’homogénéité compare la répartition des réponses de plusieurs échantillons indépendants. Le calcul de Pearson peut être identique tandis que le plan et la conclusion changent. Chaque unité doit contribuer à une seule cellule.

Établis les marges, puis calcule l’effectif attendu sous H0 en multipliant le total de ligne par celui de colonne et en divisant par le total général. Repère les petites valeurs attendues avant de choisir l’approximation. Le résidu de Pearson (O−E)/√E donne le sens de l’écart. Son carré est la contribution au χ². Examine la taille d’effet et les comparaisons multiples avant d’accuser un site.

*CSSC ch. 22 · NIST §7.4.5*

**Deux cellules présentent 12 pour 6 attendus et 106 pour 100 attendus. Où l’écart contribue-t-il le plus ?**

<details><summary>Correction</summary>

Les écarts bruts valent tous deux 6. Les contributions sont 36/6 = 6 et 36/100 = 0,36. Le premier écart pèse davantage relativement à son effectif attendu.

</details>

**Association entre catégories**

Sous indépendance, calcule chaque effectif attendu par total de ligne multiplié par total de colonne, divisé par le total général. Somme les écarts au carré divisés par les attendus. Inspecte ensuite les cellules influentes.

3.5.7–8 / IV.B

Une proportion p̂=x/n mesure un nombre d'unités avec un attribut parmi les unités observées. Pour tester une proportion contre p0 avec approximation normale, z=(p̂−p0)/√[p0(1−p0)/n]. Pour deux proportions indépendantes sous H0 d'égalité, ppool=(x1+x2)/(n1+n2), SE=√[ppool(1−ppool)(1/n1+1/n2)], z=(p1−p2)/SE. Vérifie effectifs attendus et indépendance ; pour petits comptes, méthodes exactes (binomiale, Fisher) peuvent être préférables. Pour appariement binaire, McNemar considère paires discordantes.

Un tableau de contingence croise catégories. Sous indépendance, Eij=total ligne×total colonne/total général. χ²=Σ(O−E)²/E, ddl=(r−1)(c−1). Le test signale association globale, pas causalité ni direction ; inspecte résidus et taille d'effet. Ne mélange pas taux et comptes lorsque l'exposition varie.

Les tests et IC de proportions doivent être choisis selon le plan, par exemple Wilson pour une proportion avec faible effectif ou extrêmes.

**Exemple** · Avant : 30/200=15%, après : 10/200=5%, groupes indépendants. ppool=0,10, SE≈0,03, z≈3,33 : différence détectable sous hypothèses. Examiner mix et mécanisme avant attribution.

**Tableau 2×2 : lignes 40 et 60, colonnes 30 et 70, N=100. Attendu première cellule ?**

<details><summary>Correction</summary>

40×30/100=12.

</details>

**Deux échantillons indépendants présentent 12 défauts sur 100 et 24 sur 100, au plus un par unité. Teste l’égalité.**

<details><summary>Correction</summary>

Sous H0, la proportion groupée vaut 0,18. Les effectifs attendus sont 18 et 82 par groupe. L’erreur-type sous H0 vaut √(0,18×0,82×0,02) = 0,0543. Le z vaut −2,21 et le χ² de Pearson sans correction vaut z² ≈ 4,88 à un degré de liberté. p ≈ 0,027. La différence observée est de 12 points. Pour un intervalle usuel sur la différence, estime séparément les variances.

</details>

#### Séparer proportion et effectif attendu

Le dépôt A présente 12 retours sur 60 expéditions et B en présente 8 sur 140. Calcule le khi-deux de Pearson sans correction de continuité pour des expéditions indépendantes.

<details><summary>Solution et variante</summary>

Sous indépendance, la proportion commune vaut 20/200 = 0,10. Effectifs attendus E pour retours et autres en A (6,54), en B (14,126). Comparer aux observations O (12,48) et (8,132). Chaque cellule apporte (O−E)²/E. Total = 36/6 + 36/54 + 36/14 + 36/126 ≈ 9,524. Les degrés de liberté valent (2−1)(2−1) = 1. Mesurer aussi l’écart opérationnel, 20 % − 5,71 % ≈ 14,29 points. Une différence de matériel expédié peut expliquer l’association.

Si A et B contrôlent les mêmes 60 articles, conserver les paires et examiner les discordances avec McNemar. Si les groupes sont indépendants mais les effectifs attendus trop petits, envisager Fisher pour un tableau 2 × 2.

[NIST · 7.4.5](https://www.itl.nist.gov/div898/handbook/prc/section4/prc45.htm)

</details>

## A09 · Corrélation, causalité et validation des causes

#### Pearson à la main et dans Excel, du nuage à la matrice

*CSSC · Green · CSSC ch. 20, p. 289–299 · B203–205 Green*

Associe chaque valeur de X à sa propre mesure de Y, sur une même unité d’observation. Ne trie jamais une colonne seule. Trace un nuage de points XY, puis cherche une tendance, une courbure, des groupes et les observations qui déterminent à elles seules la pente. Un nuage resserré autour d’une droite montante, avec assez de variation en X, suggère un r positif élevé. Une droite descendante peut donner un r proche de −1. Une pente visuellement faible dépend aussi des unités choisies.

Exemple fictif, X représente la longueur d’une file en dossiers et Y le délai en minutes. Saisis les couples (1, 8), (2, 6), (3, 7), (4, 3) sous deux en-têtes en A1 et B1. Les moyennes valent 2,5 et 6. Les écarts de X sont −1,5, −0,5, 0,5 et 1,5. Ceux de Y valent 2, 0, 1 et −3. La somme Sxy des produits centrés vaut −3 + 0 + 0,5 − 4,5 = −7. Les sommes de carrés Sxx et Syy valent 5 et 14. Donc r = Sxy ÷ √(Sxx × Syy) = −7 ÷ √70 ≈ −0,837. Une colonne constante rend le dénominateur nul. Avec des sommes brutes, calcule Sxy = Σxy − (Σx × Σy)/n, où n est le nombre de paires. Ici 53 − 10 × 24/4 = −7. Remplace y par x pour Sxx et x par y pour Syy.

Première méthode, utilise =CORREL(A2:A5,B2:B5) en syntaxe anglaise ou =COEFFICIENT.CORRELATION(A2:A5;B2:B5) selon la langue et le séparateur. Deuxième méthode, dans l’utilitaire d’analyse (Analysis ToolPak), choisis Correlation, les deux colonnes A1:B5, le regroupement par colonnes et la présence de libellés, puis une nouvelle feuille. Lis la cellule hors diagonale. Les 1 de la diagonale comparent chaque colonne à elle-même. La sortie de l’utilitaire doit être recalculée après modification des données.

Dans le manuel, les séries A, B, C et D de la page 295 donnent respectivement 0,9812, −0,9898, 0,1078 et 0,8606 avec le temps. Le repère 0,4 de la page 297 ne constitue pas un seuil universel. Vérifie la taille de l’échantillon, la précision utile et les causes concurrentes. Un délai plus court avec une file plus longue peut signaler un renfort aux heures de pointe.

**Teste la phrase de la page 293 sur un coefficient nul. Avec X = −1, 0, 1 et Y = 1, 0, 1, quelle relation observes-tu ?**

<details><summary>Correction</summary>

La moyenne de X vaut 0. La somme des produits centrés est −1/3 + 0 + 1/3 = 0, donc r = 0. Pourtant Y = X² exactement. L’absence de liaison linéaire ne permet pas de conclure à l’indépendance.

</details>

#### Distinguer association globale et effet à charge égale

Le coefficient de Pearson standardise une covariance et décrit une liaison linéaire. Spearman applique une corrélation aux rangs et renseigne sur une relation monotone. Trace les couples et distingue groupes, anomalies et courbure. Une corrélation nulle peut cacher une relation en U.

Dans une flotte, les dossiers lourds reçoivent plus de techniciens et durent plus longtemps. Une corrélation positive entre effectif et durée ne signifie pas que retirer du personnel accélère la tâche. La difficulté influence à la fois les moyens engagés et le résultat. Stratifier sur la difficulté mesurée avant intervention et chercher des groupes comparables.

*CSSC ch. 20*

**Si les dossiers lourds sont toujours confiés à trois personnes, peut-on mesurer l’effet d’une deuxième personne dans ces dossiers ?**

<details><summary>Correction</summary>

Aucune comparaison directe n’existe dans cette strate. Chercher des données compatibles ou tester une organisation alternative autorisée sans exposer le service.

</details>

**Association linéaire symétrique**

Standardise la covariance par les deux écarts-types. La corrélation change de signe si une échelle est inversée. Des points influents et des groupes mélangés peuvent transformer son interprétation.

4.1.1 / IV.A

Le coefficient de Pearson r mesure la relation linéaire entre deux variables quantitatives, entre −1 et +1 ; r≈0 n'exclut pas une relation non linéaire. Spearman utilise rangs et mesure association monotone. Les points influents et plages restreintes peuvent modifier r. Une relation peut être due à une troisième variable, une causalité inverse, une tendance temporelle commune ou un biais de sélection.

La validation d'une cause combine mécanisme plausible, observation au Gemba, données stratifiées, temporalité et, quand autorisé, expérimentation contrôlée. Un diagramme de dispersion et des résidus révèlent structure, non-linéarité et hétérogénéité. Utilise des tests avec hypothèses explicites ; ne présente pas une p-value comme preuve de cause.

Crée un registre des causes potentielles : mécanisme, données à vérifier, méthode, résultat, incertitude, décision. Priorise les facteurs influençables dont la preuve et l'impact sont suffisants. Pour facteurs non manipulables, envisage contrôles, segmentation ou conception robuste.

**Exemple** · Plus de demandes urgentes et plus de défauts sur les mêmes jours. Le volume et le mix peuvent expliquer les deux. Analyse par classe et charge, puis teste une intervention autorisée.

**r=0,85 entre nombre de dossiers et erreurs totales. Comment vérifier si la qualité se dégrade ?**

<details><summary>Correction</summary>

Utiliser taux par opportunité/unité, analyser le mix et la charge, contrôler facteurs confondants ; comptes seuls augmentent mécaniquement avec volume.

</details>

**L’équipe A réussit 9/10 dossiers du circuit 1 et 80/100 du circuit 2. B réussit 85/100 du circuit 1 et 7/10 du circuit 2. Le classement global est-il fiable ?**

<details><summary>Correction</summary>

A obtient 90 % contre 85 % dans la première strate et 80 % contre 70 % dans la seconde. Pourtant A totalise 89/110 contre 92/110 pour B. Ce renversement de Simpson vient du poids des strates. Standardise à 50/50 pour obtenir 85 % et 77,5 %. Le nom donné aux catégories ne détermine pas leur taux observé.

</details>

## A10 · Synthèse Analyze : preuves, décision et jalon

#### Green · Du signal statistique à la décision Analyze

*CSSC · Green · CSSC v2, ch. 15, p. 212–214 · NIST §7.1.3.1*

La formulation page 212 appelle une correction. Sous l’hypothèse nulle et le modèle choisi, la valeur p donne la probabilité d’un résultat au moins aussi extrême que celui observé selon la règle du test. Elle ne donne pas la probabilité que ta conclusion soit fausse. Le risque α concerne un rejet à tort sous l’hypothèse nulle. Le risque β concerne l’absence de rejet pour une alternative précise. Une marge de sondage de deux points de pourcentage est une largeur de précision autour d’une estimation, distincte de ces probabilités.

Sur les douze couples de la page 213, la corrélation de Pearson est proche de 0,992. La droite descriptive des moindres carrés est ŷ ≈ −6,756 + 0,03572 × température, dans les unités du tableau. Une hausse de 25 unités correspond à 25 × 0,03572 ≈ 0,893 point de score prédit. Le score de cuisson est borné et son optimum vaut 5. Augmenter indéfiniment la température pour maximiser le score détériorerait le produit. L’écart entre deux notes n’a pas forcément la même signification partout. N’extrapole pas la droite. Des facteurs qualitatifs peuvent aussi entrer dans une régression avec un codage adapté.

Pour examiner une interaction avec la durée, prépare un plan d’expériences croisant plusieurs températures et durées autorisées, avec répétitions et ordre aléatoire. Compare l’effet de la durée à chaque température. À la revue Analyze, présente les mécanismes prioritaires, les relations étayées, les alternatives encore plausibles et l’accord du sponsor sur les causes à traiter.

**Un test donne p = 0,03 avec α = 0,05, mais l’écart estimé est trop petit pour changer le service. Que conclure ?**

<details><summary>Correction</summary>

Si le test était prévu et ses conditions satisfaites, 0,03 < 0,05 conduit au rejet de l’hypothèse nulle. Compare ensuite l’intervalle d’incertitude à l’effet utile minimal. Une décision de déploiement demande aussi une cause crédible, une conséquence pratique et une solution réalisable.

</details>

#### Rédiger la matrice de vérification des causes

*CSSC v2, ch. 15, pp. 203–205 et 214*

Une ligne de matrice relie le défaut observé, la cause candidate, la prédiction, le test, la raison du choix du test, le résultat et le statut de la piste. Ajoute le responsable et la date. La priorité donnée à une hypothèse reflète le coût et la valeur de l’information attendue.

Exemple fictif, deux écrans sur la même version. Hypothèse A, les doublons suivent un appareil. Hypothèse B, ils suivent la réémission après interruption. Alterne appareils et scénarios dans un environnement d’essai, utilise des identifiants distincts et rapproche les écritures. Si les deux appareils reproduisent la duplication seulement après réémission, B est soutenue dans ce périmètre. Une couverture limitée ne permet pas de déclarer A impossible.

**Quelle preuve demander avant de passer à Improve ?**

<details><summary>Correction</summary>

Reproduire le chemin causal, vérifier les explications concurrentes, documenter les conditions de reproduction et définir une mesure qui puisse détecter la récidive après le changement.

</details>

#### Décider si une cause est assez étayée pour lancer un pilote

Distingue association, ordre temporel et mécanisme. Une cause candidate doit précéder le défaut. Une différence persistante après stratification soutient une piste sans éliminer tous les facteurs cachés. Prévois une expérience ou une comparaison crédible, une mesure principale, un critère d’arrêt et un résultat qui contredirait la piste.

Deux équipes changent de logiciel en même temps que leur planning. La baisse de délai seule ne départage pas ces facteurs. Si le protocole le permet, alterne les configurations sur des tâches comparables, bloque par équipe et observe le délai ainsi que les erreurs. Contrôle les effets d’apprentissage et les changements de volume.

*CSSC ch. 15*

**La cause principale reste incertaine au jalon Analyze. Quelle décision présenter ?**

<details><summary>Correction</summary>

Présenter les hypothèses encore compatibles, le coût d’une erreur et le plus petit test discriminant. Revenir à Measure si les données ne permettent pas de distinguer les mécanismes.

</details>

**Validation d’une piste exploratoire**

Fige la prédiction, le plan et la règle de décision avant de collecter de nouvelles données. La répétition du même calcul sur le fichier ayant servi à sélectionner la piste ne fournit pas cette confirmation.

3.3.2 / IV.C

À la fin d'Analyze, l'équipe ne doit pas simplement avoir une liste de causes possibles. Elle doit montrer quelles causes sont soutenues par les observations et analyses, quelle part du problème elles expliquent ou quelle incertitude subsiste. Compare effets avec la cible du projet et le risque ; évite d'améliorer des facteurs peu influents.

Un dossier de revue contient baseline validée, cartes et stratifications, hypothèses initiales, tests et résultats, estimation de taille d'effet, causes rejetées ou non résolues, contraintes de sécurité, et plan pour confirmer les causes avant déploiement. Documente les limites de données, les changements de périmètre et les décisions. Si la cause reste incertaine, le jalon peut demander une collecte supplémentaire ou une expérimentation plutôt que forcer une solution.

Pour un processus rare ou critique, les événements observés sont peu nombreux. Combine preuves techniques, analyse de risque et méthodes appropriées ; ne retarde pas les mesures de maîtrise urgentes pour obtenir une significativité statistique.

**Exemple** · Sur 100 dossiers retournés, 65 concernent un identifiant manquant. Un contrôle pilote bloque l'omission, mais risque de retarder les cas exceptionnels. Valide les causes du défaut et le traitement des exceptions avant Improve.

**Une cause est statistiquement détectable mais ne représente que 1% du retard alors que la cible est −30%. Que faire ?**

<details><summary>Correction</summary>

Évaluer importance pratique ; chercher les facteurs dominants, sans ignorer la cause si critique.

</details>

**Une analyse exploratoire teste vingt hypothèses indépendantes toutes nulles à 5 %. Pourquoi refaire un essai ciblé ?**

<details><summary>Correction</summary>

La probabilité d’au moins un faux positif vaut 1−0,95²⁰ ≈ 64,2 %. Déclare les analyses exploratoires, choisis une prédiction précise et valide-la sur de nouvelles données. Pour une famille de vingt tests confirmatoires, Bonferroni utilise 0,05/20 par test pour borner le risque familial. Cette protection peut réduire la puissance.

</details>

## A11 · Gap analysis et arbre de défaillances

#### Relier un écart cible à des chemins de défaillance

Une analyse d’écart compare une situation mesurée à un résultat défini. Un arbre de défaillances part d’un événement indésirable et décompose ses chemins. Une porte ET exige tous les événements enfants. Une porte OU exige au moins l’un d’eux. Vérifie les dépendances avant de multiplier des probabilités.

Si deux moyens indépendants sont indisponibles avec probabilités 0,10 et 0,20 au même instant, perte des deux = 0,10 × 0,20 = 0,02. Perte d’au moins un = 0,10 + 0,20 − 0,02 = 0,28. Le retrait de l’intersection évite de compter deux fois la perte simultanée.

*ASQ Green IV · exercice complémentaire*

**Les deux dépendent d’un même serveur. Comment corriger l’arbre ?**

<details><summary>Correction</summary>

Faire apparaître la défaillance commune comme chemin distinct. Conditionner le calcul des défaillances locales à la disponibilité du serveur et réexaminer l’indépendance restante.

</details>

**Combinaisons de défaillances**

Pars de l’événement sommet et construis les portes ET et OU. L’indépendance doit être justifiée avant de multiplier des probabilités. Une source commune impose un traitement spécifique.

— / IV.C

La gap analysis compare un état actuel et un état futur à l'aide de métriques prédéfinies. Quantifie le gap absolu (points de pourcentage, heures, CHF) et relatif si utile, avec baseline, objectif et horizon. Analyse le mécanisme de l'écart, le volume concerné et les contraintes. Un écart de 12% à 8% est une baisse de 4 points, soit 33,3% relative ; évite de confondre.

Le fault tree analysis commence par un événement redouté et le décompose en événements sous-jacents reliés par des portes logiques AND et OR. AND exige la conjonction des événements, OR au moins un. Pour événements indépendants A et B, P(AND)=P(A)P(B), P(OR)=P(A)+P(B)−P(A)P(B). Les dépendances et causes communes rendent ces formules naïves si indépendance non vérifiée. Le diagramme aide à trouver des combinaisons minimales, et peut être qualitatif sans probabilités fiables. FMEA part plutôt des modes de défaillance vers leurs effets.

Combine preuves de terrain, chronologie et données ; ne transforme pas un arbre logique en preuve de fréquence sans vérifier les hypothèses.

**Exemple** · Un service indisponible si les deux ressources redondantes tombent en panne : AND, mais une alimentation commune peut rendre l'indépendance fausse.

**Deux événements indépendants pA=0,1 et pB=0,2. P(AND), P(OR) ?**

<details><summary>Correction</summary>

0,02 et 0,28.

</details>

**Deux causes indépendantes ont des probabilités 0,1 et 0,2 pendant la même période. Calcule le sommet d’un arbre de défaillance selon la porte.**

<details><summary>Correction</summary>

ET exige les deux événements, soit 0,02. OU inclusif vaut 0,1+0,2−0,02 = 0,28. Une dépendance impose d’estimer l’intersection autrement. Pour une analyse d’écart, compare ce résultat à l’objectif et explore les événements élémentaires modifiables. Un arbre logique explicite les combinaisons là où les cinq pourquoi suivent souvent une seule branche.

</details>

## A12 · 8D, forces de changement et actions durables

#### Distinguer correction, confinement et prévention de récidive

Dans un 8D, constituer une équipe, décrire l’écart, contenir le risque, vérifier les causes d’apparition et d’échappement, choisir puis valider les actions permanentes, les déployer et confirmer leur effet, étendre les enseignements et reconnaître la contribution. Une remise en état corrige un cas. Le confinement protège les dossiers en cours. L’action sur la cause vise les cas futurs.

Pour un numéro de série dupliqué, isoler les dossiers affectés, rétablir les liens à partir des preuves puis tester la règle d’unicité sur chaque canal d’entrée. Mettre à jour la procédure opératoire standard avec champ d’application, prérequis, étapes, exceptions, enregistrements et responsable de révision. Faire démontrer la tâche par un utilisateur sur une exception.

*CSSC ch. 15–17 · ASQ Yellow IV.B, IV.D et V.B.4*

**Quand retirer la double vérification temporaire ?**

<details><summary>Correction</summary>

Après démonstration de la nouvelle barrière sur des cas représentatifs, traitement du stock de dossiers et décision du responsable selon les critères définis. Une date de mise en production ne démontre pas l’efficacité.

</details>

**Séparer protection immédiate, correction ponctuelle, cause d’apparition et cause de non-détection.**

Structurer le confinement, la vérification des causes et la validation d’actions permanentes en huit disciplines.

ASQ Y IV.B–D, V.B.3–4 · CSSC 2026 ch. 15, p. 200

Deux références sont inversées après import. Corriger les deux lignes répare les dossiers connus. Isoler les lots potentiellement touchés prévient leur utilisation pendant l’enquête. Modifier le mécanisme de création pour éviter une récidive constitue une action corrective. Traiter une vulnérabilité analogue avant tout incident relève de la prévention.

Dans une application classique de 8D, D1 réunit les compétences. D2 précise quoi, où, quand et combien, y compris ce qui reste indemne. D3 organise le confinement provisoire. D4 vérifie pourquoi le défaut a été créé et pourquoi il a franchi les contrôles. D5 choisit et vérifie une solution permanente. D6 l’implante et valide son efficacité. D7 étend la prévention aux processus exposés. D8 reconnaît la contribution de l’équipe et capitalise.

Une force-field analysis rend visibles les forces qui poussent au changement et celles qui le freinent. Pour une double validation, le coût des retours encourage le projet alors que l’allongement du traitement le freine. Teste une validation ciblée. Les votes de l’atelier n’établissent pas la causalité du défaut.

**Exemple** · L’import a tronqué un préfixe et le contrôle comparait seulement le nombre de lignes. La première cause produit une collision. La seconde la laisse passer. Vérifie le correctif avec deux références ne différant que par ce préfixe. Ajoute une recherche de doublons et un rapprochement des liens avant et après import.

**Comment distinguer instruction de travail et SOP dans ce cas ?**

<details><summary>Correction</summary>

La procédure générale décrit rôles, étapes, point d’arrêt et autorité de reprise. L’instruction précise comment exécuter le rapprochement et reconnaître une anomalie. Teste les deux avec une personne qui n’a pas conçu le changement.

</details>

**L’équipe a identifié le mécanisme d’apparition et le défaut de contrôle. Quelle méthode organise huit disciplines depuis l’équipe jusqu’au retour d’expérience ?**

<details><summary>Correction</summary>

Démarche 8D. Structurer le confinement, la vérification des causes et la validation d’actions permanentes en huit disciplines.

</details>

## A13 · Tester une distribution par les effectifs

#### Reconstruire les classes du test CSSC et détecter la queue oubliée

*CSSC · Green · CSSC ch. 19, pp. 269–287 · NIST/SEMATECH §1.3.5.15*

Reprends les 50 observations imprimées aux pages 269–270. Dans l’Utilitaire d’analyse, sélectionne Statistiques descriptives, une série en colonne et le résumé statistique. Le total de 2 438,9 donne une moyenne de 48,778. L’écart-type d’échantillon vaut environ 11,444013. La médiane de 50,2 n’est pas le centre utilisé dans le calcul du manuel. La figure p. 282 centrée sur 45 est schématique.

Pour tester l’adéquation à une normale, note F(x) la probabilité cumulée jusqu’à x. Avec les fonctions Excel anglaises, calcule =NORM.DIST(x,mean,sd,TRUE) en remplaçant les arguments par les références appropriées. Dans ]40,45], l’effectif attendu vaut 50 × [F(45) − F(40)] ≈ 7,4561. Cinq observations y figurent. Sa contribution à la statistique est (5 − 7,4561)²/7,4561 ≈ 0,8091. Répète le calcul pour toutes les classes sans arrondir les cellules avant la somme.

Le calcul imprimé s’arrête à 75. Il reproduit bien 16,7333, mais les effectifs théoriques totalisent seulement 49,4514. Même avec zéro observation au-dessus de 75, la normale y attribue 50 × [1 − F(75)] ≈ 0,5486 observation attendue. De plus, neuf des quatorze effectifs attendus sont inférieurs à cinq. Avec 14 classes et deux paramètres estimés, le manuel retient 14 − 1 − 2 = 11 degrés de liberté. En Excel anglais, =CHISQ.DIST.RT(16.7333,11) calcule la probabilité de queue droite. Le résultat p ≈ 0,116 ne suffit donc pas pour valider cette procédure.

**Quelle démarche défendrais-tu devant un examinateur ?**

<details><summary>Correction</summary>

Explique d’abord la convention utilisée pour retrouver le résultat du livre. Pour une analyse réelle, couvre les deux queues et choisis des classes suffisamment alimentées selon une règle définie avant le test. La présentation du NIST estime les paramètres par maximum de vraisemblance sur les effectifs groupés. Réajuste alors le modèle, la statistique et les degrés de liberté, ou choisis un test adapté aux données brutes. Vérifie aussi le graphique des quantiles. Un non-rejet reste compatible avec un manque de puissance.

</details>

#### Lecture critique du manuel, l’exemple de normalité

*CSSC v2, ch. 19, pp. 275–287 · NIST §§1.3.5.15 et 7.1.3*

Le manuel emploie 14 classes et deux paramètres estimés. Dans son calcul, les degrés de liberté valent 14−1−2 = 11. Pour χ² = 16,7333, la probabilité de queue droite sous la loi de référence vaut environ 0,116016. À 5 %, cette valeur ne conduit pas à rejeter le modèle. Ce résultat ne démontre ni sa vérité ni la fiabilité des prévisions en queue.

Attention à la taille de l’échantillon. Avec 50 observations pour 14 classes, le nombre attendu moyen vaut seulement 50/14 ≈ 3,57. Les 14 effectifs attendus ne peuvent donc pas tous atteindre cinq. Une valeur p calculée correctement peut reposer sur une approximation fragile. Vérifie les probabilités des classes, les queues ouvertes et la méthode d’estimation. La présentation du NIST utilise des paramètres estimés à partir des effectifs groupés pour la calibration classique.

En pratique, définis les regroupements sans chercher la valeur p souhaitée, recalcule les effectifs et les degrés de liberté, examine le graphique des quantiles et envisage un test de normalité adapté. Quand le modèle sert à prévoir une défaillance très rare, examine particulièrement la partie extrême concernée.

**Si le calcul est refait sur huit classes avec deux paramètres estimés, peut-on garder la statistique 16,7333 ?**

<details><summary>Correction</summary>

Non. Le nombre de degrés de liberté devient 8−1−2 = 5 dans ce cadre. Refaire aussi chaque contribution à partir des nouveaux effectifs observés et attendus. La statistique initiale ne se transfère pas.

</details>

#### Ajuster un modèle sans confondre deux usages du khi-deux

L’adéquation compare une série à une distribution proposée. L’indépendance compare des catégories croisées. Pour l’adéquation, transforme les bornes de chaque classe avec la fonction cumulative F. La probabilité entre a et b pour une variable continue vaut F(b)−F(a). Multiplie par N pour obtenir l’effectif attendu. Inclure les deux queues de la distribution.

Pour une normale de paramètres fixés à l’avance et 100 observations, les classes séparées à −1 et +1 écart-type attendent environ 15,87, 68,26 et 15,87 observations. Les trois effectifs imposent une somme de 100. Il reste deux degrés de liberté. Si deux paramètres sont aussi estimés à partir des fréquences groupées, le calcul usuel k−1−2 donne zéro ici. Il faut revoir les classes ou la méthode.

*CSSC ch. 19 · NIST §1.3.5.15*

**Peut-on découper les classes après observation pour obtenir une valeur p favorable ?**

<details><summary>Correction</summary>

Cela change le test en fonction de son résultat. Fixer la stratégie et les regroupements justifiés avant interprétation, puis examiner également le graphique des quantiles.

</details>

**Distinguer adéquation à une loi et indépendance de deux variables.**

Confronter les comptes d’une variable aux probabilités fixées par une distribution de référence.

CSSC 2026 ch. 21–22, p. 312–363 · NIST §1.3.5.15

Un test d’adéquation compare les fréquences observées à des probabilités fixées par un modèle. Un test d’indépendance compare deux dimensions croisées à ce que prédisent leurs marges. La même somme de Pearson apparaît dans les deux raisonnements, mais pas les mêmes effectifs attendus ni les mêmes degrés de liberté.

Choisis des classes couvrant tous les résultats possibles. Si la probabilité de la classe i est pᵢ et que tu observes N unités indépendantes, Eᵢ = Npᵢ. Compare au nombre Oᵢ réellement observé. Calcule (Oᵢ−Eᵢ)²/Eᵢ par classe puis additionne. Si les effectifs attendus sont faibles, justifie un regroupement préalable ou choisis un calcul exact ou simulé approprié.

Pour k classes et un modèle entièrement spécifié, les degrés de liberté valent k−1 car les effectifs totalisent N. Estimer des paramètres à partir des comptes peut encore réduire les degrés de liberté sous les conditions usuelles de l’ajustement. Avec des paramètres estimés autrement, la calibration asymptotique doit être vérifiée.

**Exemple** · Une répartition prévue de 50 %, 30 %, 20 % sur 100 dossiers donne 50, 30, 20 attendus. Observe 40, 35, 25. Les contributions valent 100/50 = 2, 25/30 ≈ 0,833 et 25/20 = 1,25. Total 4,083. Avec deux degrés de liberté, le seuil à 5 % vaut environ 5,991. Les données ne conduisent pas à rejeter le modèle.

**Quelle classe a la plus grande contribution et quelle conclusion éviter ?**

<details><summary>Correction</summary>

La première contribue pour 2, soit presque la moitié de la statistique. Cela oriente l’examen des données. Le non-rejet ne prouve ni la conformité du procédé ni l’égalité exacte des probabilités.

</details>

**Un seul caractère possède quatre catégories et la répartition contractuelle est fixée avant la collecte. Quel test global compare ces effectifs aux proportions prévues ?**

<details><summary>Correction</summary>

Khi-deux d’adéquation. Confronter les comptes d’une variable aux probabilités fixées par une distribution de référence.

</details>

## I01 · Générer des solutions et choisir un futur processus

#### Green · Reproduire la matrice multiplicative de sélection

*CSSC · Green · CSSC v2, ch. 16, p. 215–218*

Utilise une feuille par cause validée. Inscris le problème actualisé, la cause, chaque solution et le moyen de la mettre en œuvre. Invite les spécialistes du flux à proposer plusieurs options avant de les juger. Écarte celles qui violent une contrainte obligatoire. Pour les autres, définis ce que signifient les extrêmes des trois échelles avant de recueillir les notes.

Dans la convention de ce chapitre, les notes vont de 1 à 10. Une note élevée signifie forte efficacité sur la cause, grande faisabilité ou rapport bénéfices/coûts favorable. Multiplie ces trois notes. Le résultat est une préférence structurée, sans unité. Ne le confonds ni avec un RPN où un score élevé appelle une attention accrue, ni avec une somme pondérée. La note économique initiale devra être remplacée par une étude chiffrée.

Une validation à la saisie reçoit 8, 6 et 7. Une revue de fin de journée reçoit 6, 9 et 6. La première obtient 8 × 6 × 7 = 336 et la seconde 6 × 9 × 6 = 324. Une faible incertitude sur une note suffit ici à modifier le choix.

**La faisabilité de la validation passe à 5. Que recommander au sponsor ?**

<details><summary>Correction</summary>

La note devient 8 × 5 × 7 = 280, sous 324. Le classement dépend de la capacité technique. Vérifie cette contrainte par un essai court et chiffre les effets avant d’engager les dépenses. Si les deux mesures se complètent, évalue leur gain combiné sans compter deux fois la même erreur évitée.

</details>

#### Séparer retour sur investissement et délai de récupération

*CSSC v2, ch. 16, pp. 215–223*

Calcule le flux réellement additionnel. Un investissement de 12 000 CHF évite 6 000 CHF de dépenses par an et coûte 1 000 CHF par an de support. Le flux net est 5 000. À flux uniforme, délai de récupération simple = 12 000/5 000 = 2,4 ans. Si le paiement arrive uniquement en fin d’année, le cumul devient positif au troisième versement.

Sur trois années avec versements en fin d’année et taux de 10 %, la VAN est −12 000 + 5 000/1,1 + 5 000/1,1² + 5 000/1,1³ ≈ 434,26 CHF. L’écart de calendrier explique pourquoi un projet apparemment confortable en récupération simple peut avoir une faible marge de valeur.

**Si le coût annuel de support augmente de 200 CHF, que devient la VAN ?**

<details><summary>Correction</summary>

Le flux annuel descend à 4 800. Facteur d’actualisation cumulé ≈ 2,486852. VAN = −12 000 + 4 800 × 2,486852 ≈ −63,11 CHF. Confirmer l’hypothèse de coût avant de décider.

</details>

#### Sélectionner une solution sans laisser le score décider seul

Définis le mécanisme à corriger. Cherche plusieurs solutions, y compris suppression d’une étape, modification de séquence et prévention à la source. Élimine les options incompatibles avec les exigences obligatoires. Pour les autres, précise la direction des critères, les performances correspondant aux notes et le poids des arbitrages.

Sur une échelle commune, A vaut 9 en rapidité et 4 en facilité de maintenance. B vaut 6 et 8. Avec 60 % pour la rapidité, A = 5,4 + 1,6 = 7 et B = 3,6 + 3,2 = 6,8. Avec 50 %, A vaut 6,5 et B 7. Le choix dépend fortement des préférences.

*CSSC ch. 16*

**Où le classement bascule-t-il ?**

<details><summary>Correction</summary>

Avec w le poids de rapidité, 4 + 5w = 8 − 2w donne 7w = 4. Le seuil vaut 4/7 ≈ 57,14 %. Tester les hypothèses fragiles avant engagement.

</details>

**Classement multicritère**

Ancre les niveaux de chaque échelle, écarte les options irréalisables, calcule les scores et fais varier les poids. Une faible variation qui change le gagnant rend la décision fragile.

— / V.B

Une solution doit agir sur une cause étayée ou réduire une exposition démontrée. Commence par reformuler le mécanisme de défaillance et les CTQ. Fais participer les opérateurs, clients et experts concernés au brainstorming ; sépare génération d'idées et évaluation pour éviter le jugement prématuré. Les approches possibles incluent simplifier, éliminer un doublon, modifier un ordre de travail, rendre une erreur impossible, réduire un délai ou améliorer l'information.

Utilise une matrice de sélection avec critères définis avant notation : contribution au CTQ, sécurité, faisabilité, investissement, coûts récurrents, délai, acceptabilité, risques et dépendances. Les exigences obligatoires sont des conditions d'admissibilité, pas des points compensables. Une matrice effort-impact peut aider à distinguer actions rapides et projets complexes. Documente les hypothèses, les alternatives rejetées et les conditions du choix.

Dessine le futur état avec séquence, responsables, décisions, exceptions et contrôles. Vérifie que le changement ne transfère pas la charge ou le risque vers une autre équipe. Prépare une expérience ou un pilote avec critères de succès avant un déploiement complet.

**Exemple** · Les erreurs d'identifiant proviennent notamment de la saisie manuelle. Solutions : liste de valeurs contrôlées, lecture de code, amélioration du formulaire ou formation ciblée. Évalue les cas hors connexion et la correspondance réelle avec l'actif, pas seulement le nombre de clics.

**Une solution promet 40% de gain de délai mais ne permet pas de conserver une preuve obligatoire. Comment l'évaluer ?**

<details><summary>Correction</summary>

La solution est non admissible dans cet état ; la modifier et vérifier la preuve avant de considérer le gain.

</details>

**Deux solutions A et B obtiennent 4 et 3 sur la facilité, 2 et 5 sur la fiabilité. Poids 40 % et 60 %. Détermine le choix puis sa sensibilité.**

<details><summary>Correction</summary>

A obtient 2,8 et B 4,2. Pour un poids w sur la facilité, A = 2+2w et B = 5−2w. L’égalité survient à 75 %. Teste ensuite la faisabilité et les exigences obligatoires. Les scores représentent des jugements à documenter. Une échelle ordinale arbitraire ne justifie pas une fausse précision.

</details>

## I02 · Kaizen, flux tiré, Kanban et réduction du WIP

#### Juste-à-temps et qualité du réapprovisionnement

*CSSC · Yellow + Green · CSSC v2, ch. 5, p. 65–66 et p. 52–56*

Le client peut être le poste suivant. Si celui-ci accepte une pièce par minute et que la demande le justifie, produire deux pièces par minute augmente l’encours. Une boucle tirée autorise le remplacement de ce qui a été consommé. La prévision sert à préparer la capacité et les réserves. La consommation réelle peut ensuite déclencher chaque ordre.

Pour des documents personnalisés rarement demandés, produire à la commande évite l’obsolescence si le délai est acceptable. Pour une pièce critique avec un délai variable, mesure la demande pendant le délai et prévois un tampon validé. Réduis d’abord les retards, la fréquence des défauts et les incertitudes du fournisseur. Un faible encours peut amplifier les effets d’une livraison non conforme.

Combine les démarches. En Measure, relève file, défauts et ruptures sur la même période. En Analyze, distingue les lots lancés trop tôt des retours pour erreur. En Improve, teste la taille de lot et la prévention du défaut. En Control, surveille simultanément délai, conformité et disponibilité. Un allègement du stock qui augmente les indisponibilités mérite une révision.

**Un atelier consomme 6 pièces par jour. Le délai habituel est de 3 jours mais il atteint parfois 5 jours. Que couvre un stock disponible de 20 pièces juste après commande, sans autre réception ?**

<details><summary>Correction</summary>

À consommation constante, le besoin habituel vaut 6 × 3 = 18 pièces. Il en reste 2. Si la livraison exige 5 jours, il faut 6 × 5 = 30 pièces, soit un déficit de 10. C’est un test de scénario. Pour dimensionner le stock de sécurité, examine la distribution des délais et de la demande, le coût de rupture et l’objectif de service.

</details>

#### Conduire un Kaizen sans déplacer la file

Un événement Kaizen concentre l’observation, la conception et le test sur un périmètre précis. Avant l’atelier, réunis l’opérateur, le client interne et le propriétaire du processus. Établis la référence et les limites à respecter. Pendant l’atelier, suis un dossier réel autorisé, identifie reprises et attentes et teste une modification réversible.

Un magasin prépare les kits avant la demande alors que les ordres changent souvent. Tester un signal de consommation, une quantité maximale en attente et une règle de réapprovisionnement. Mesurer délai total, ruptures, retours et travail en cours sur toute la chaîne. Après l’atelier, mettre à jour le standard, former et vérifier le maintien du gain.

*CSSC ch. 5 et 16 · ASQ Green V.C.3*

**Le magasin vide sa file en déposant les kits dans un couloir avant contrôle. Quel résultat faut-il comparer ?**

<details><summary>Correction</summary>

Le temps jusqu’à remise complète et conforme, y compris l’attente déplacée. Revoir la définition de fin et les effets sur la sécurité et le stock.

</details>

**Réapprovisionnement tiré**

Associe un signal à une quantité et à une boucle de retour. Calcule le besoin pendant le délai et vérifie la variabilité. Trop de cartes masquent la file, trop peu provoquent des ruptures.

5.1.2 / V.C

Kaizen est une démarche d'amélioration continue impliquant les équipes, souvent par petites expérimentations. Un événement Kaizen concentre l'effort sur un problème défini pendant une période courte, mais exige une préparation et un suivi. Utilise PDCA (Plan, Do, Check, Act) : planifier un changement et ses mesures, tester à petite échelle, comparer les résultats, puis standardiser ou ajuster.

Dans un système pull, un besoin réel déclenche une activité. Un Kanban rend visible la demande ou le réapprovisionnement et limite le stock en cours. Un signal ne suffit pas : définis quantité, déclencheur, délai, propriétaire et règle pour exception. Le stock de sécurité protège contre incertitude et conséquences de rupture ; il doit être adapté à la criticité. Une formule simplifiée du nombre de conteneurs est N=arrondi supérieur de D×L×(1+s)/C, avec demande par unité de temps D, délai L, facteur de sécurité s et capacité C. Elle suppose une demande et un délai de dimensionnement cohérents.

FIFO sert à gérer l'ordre d'arrivée sauf exceptions justifiées (urgence, péremption, risque). Limiter le WIP permet de rendre les files visibles et d'éviter l'accumulation. Le flux continu, les petits lots et le lissage peuvent réduire le délai, mais vérifie capacité, coûts de changements de série et disponibilité.

**Exemple** · Une zone de traitement possède cinq emplacements autorisés. Une nouvelle tâche entre quand un emplacement est libéré, avec une file d'exception pour demandes prioritaires. Le responsable mesure délai, débit et incidents de capacité.

**D=20 pièces/jour, L=3 jours, s=20%, C=15 pièces : combien de conteneurs Kanban ?**

<details><summary>Correction</summary>

ceil(20×3×1,2/15)=ceil(4,8)=5. Valider la variabilité réelle et le risque de rupture.

</details>

**Demande de 36 pièces par heure, délai de réapprovisionnement de 25 minutes, marge de 20 %, bac de 5. Dimensionne une boucle Kanban.**

<details><summary>Correction</summary>

La demande pendant le délai vaut 36×25/60 = 15 pièces. La marge donne 18 pièces. Quatre bacs sont nécessaires avec cette convention de dimensionnement, car 3,6 bacs ne suffisent pas. Précise si la boucle inclut le bac en consommation. Mesure ensuite ruptures et encours. La marge de 20 % reste une hypothèse à tester.

</details>

## I03 · SMED, équilibrage du travail, TPM et OEE

#### Relier la TPM aux pertes de disponibilité, vitesse et qualité

La maintenance productive totale associe exploitation, maintenance et ingénierie pour éviter les pertes. Les observations et tâches autorisées de premier niveau complètent le travail spécialisé. Établir des conditions de base, rendre les anomalies visibles, classer les arrêts, traiter les causes récurrentes et intégrer les enseignements à la conception.

Sur 480 minutes planifiées, 60 d’arrêt laissent 420 minutes. Avec un cycle idéal de deux minutes, 189 unités dont 180 bonnes, disponibilité = 420/480, performance = 2 × 189/420, qualité = 180/189. Leur produit donne 360/480 = 75 %. La simplification montre que le temps idéal des bonnes unités vaut 360 minutes.

*ASQ Green VI.C.1 · CSSC ch. 5*

**Augmenter la production pour maintenir l’OEE est-il pertinent pour une réserve d’urgence ?**

<details><summary>Correction</summary>

Une réserve peut créer de la valeur sans fonctionner. Suivre disponibilité à la demande et temps de mobilisation. Éviter de créer de la production inutile pour embellir un ratio.

</details>

**Efficacité productive**

Multiplie disponibilité, performance et qualité sur le même périmètre. Vérifie le produit en divisant le temps idéal des bonnes unités par le temps planifié. Un changement du dénominateur peut créer un gain apparent.

— / V.C, VI.C

SMED (Single-Minute Exchange of Die) vise à réduire le temps d'un changement de série ou de configuration. Observe la séquence réelle et distingue opérations internes, qui exigent un arrêt, et externes, réalisables avant ou après. Convertis des tâches internes en externes lorsque c'est sûr et autorisé, prépare outils et pièces, simplifie les interfaces, standardise et vérifie. Il ne faut jamais supprimer une isolation, une vérification ou un temps technique requis.

L'équilibrage répartit les tâches en respectant séquence, compétences, ergonomie et takt ; ne déplace pas une surcharge vers une autre personne. TPM (Total Productive Maintenance) associe maintenance planifiée, participation des opérateurs dans leurs limites d'autorisation, fiabilité et amélioration des équipements.

OEE (Overall Equipment Effectiveness) = availability × performance × quality. Disponibilité = temps de marche / temps de production planifié ; performance = temps de cycle idéal × nombre total / temps de marche ; qualité = bonnes unités / nombre total. Définis la fenêtre, les exclusions et la cadence idéale ; un OEE très élevé peut refléter un périmètre artificiellement réduit. Ce n'est pas le taux de disponibilité opérationnelle d'une flotte d'urgence.

**Exemple** · Une installation a 400 min planifiées, 360 en marche, cycle idéal 1 min, 324 unités dont 315 conformes. A=0,90 ; P=0,90 ; Q=315/324≈0,9722 ; OEE=78,75%.

**A=90%, P=80%, Q=95%. OEE ?**

<details><summary>Correction</summary>

0,9×0,8×0,95=68,4%.

</details>

**Sur 480 minutes planifiées, arrêt de 60 minutes, 350 unités dont 336 bonnes, cycle idéal une minute. Retrouve l’OEE par deux voies.**

<details><summary>Correction</summary>

Disponibilité 420/480, performance 350/420, qualité 336/350. Le produit se simplifie en 336/480 = 70 %. En SMED, préparer en externe ce qui peut l’être réduit l’arrêt. En TPM, distingue ces pertes des microarrêts et défauts. Une amélioration locale n’augmente le débit global que si le système peut l’utiliser.

</details>

## I04 · Régression linéaire simple et interprétation

#### Du rapport de régression à une fenêtre de fonctionnement

*CSSC · Green · CSSC ch. 20, p. 299–311 · B206–208 Green*

Dans l’utilitaire d’analyse, sélectionne Regression. Indique en Y la réponse à prévoir et en X le prédicteur observé. Déclare les en-têtes si tu les inclus. Garde ici la constante, demande les valeurs ajustées et les résidus, puis compare le tracé (Line Fit Plot) au nuage XY. Pour annoter le graphique, ajoute une tendance linéaire sur la série observée et affiche l’équation. Pour calculer, reprends les coefficients avec leur précision complète. Tracer une droite sur les valeurs déjà prédites donnerait mécaniquement un ajustement parfait à ces prédictions.

La pente vaut Sxy/Sxx et la constante vaut la moyenne de Y moins la pente multipliée par la moyenne de X. Pour les quatre couples de la leçon A09, la pente est −7/5 = −1,4 minute par dossier et la constante vaut 6 − (−1,4 × 2,5) = 9,5 minutes. À trois dossiers on prévoit 5,3 minutes, pour 7 observées. Le résidu vaut +1,7. Le tableau indique Multiple R ≈ 0,837, valeur absolue de r en régression simple avec constante. Lis donc le signe dans la pente. R Square = 49/70 = 0,70. La part expliquée dans cet échantillon ne mesure aucune certitude causale.

Repère ensuite la dispersion résiduelle en unités de Y. Pour les données A du manuel, l’ANOVA donne environ 62,184 de somme des carrés résiduels pour 12 − 2 = 10 degrés de liberté. L’erreur standard résiduelle vaut √(62,184/10) ≈ 2,494. La valeur p de la pente teste une pente nulle sous les hypothèses du modèle. En présence de mesures successives, inspecte la dépendance temporelle. Pour juger l’ajout de prédicteurs, R² ajusté = 1 − (1 − R²) × (n − 1)/(n − p − 1) avec n observations, p prédicteurs et une constante. Avec n = 12, p = 1 et R² ≈ 0,96269, on trouve 1 − 0,03731 × 11/10 ≈ 0,95896. Vérifie aussi la précision sur de nouvelles données. Pour la série C, R² ≈ 0,0116 et une droite quasi horizontale fournissent peu d’information de prédiction linéaire.

À la page 308, le conseil sur les variables quantitatives concerne l’usage direct de Pearson. Numéroter les ateliers 1, 2 et 3 puis corréler ce code au délai impose un ordre arbitraire. On peut en revanche introduire dans une régression avec constante deux indicatrices 0/1 pour trois ateliers. Celui qui reçoit deux zéros sert de référence. La phase Analyze peut ainsi hiérarchiser des pistes. Improve doit encore vérifier le changement par un essai approprié, puis Control surveille la réponse. Pour la série A, 5 minutes donnent environ 44,31 degrés par la droite, contre 41 observés. La valeur de 111,30 à 25 minutes est une extrapolation hors de l’intervalle de 1 à 12. Une équipe ne doit pas fonder une consigne sur ce seul calcul.

**La droite du manuel vaut environ ŷ = 27,56061 + 3,34965x. Quelles durées placent la moyenne estimée entre 40 et 50 degrés ? Peut-on en déduire une garantie pour chaque lot ?**

<details><summary>Correction</summary>

Soustrais 27,56061 puis divise par la pente positive. La borne basse vaut 12,43939 ÷ 3,34965 ≈ 3,71 minutes. La borne haute vaut 22,43939 ÷ 3,34965 ≈ 6,70 minutes au centième. Cette plage porte sur la moyenne ajustée. Examine les intervalles de prédiction, les conditions physiques et les résultats d’essais avant de fixer une plage opérationnelle.

</details>

#### Vérifier une régression Excel à la main

*CSSC v2, ch. 20, pp. 294–308 · Microsoft Support, COEFFICIENT.CORRELATION*

Saisis en A2:A5 les charges 1, 2, 3, 4 et en B2:B5 les délais 3, 4, 6, 7 en gardant les paires. En Excel francophone, la fonction COEFFICIENT.CORRELATION utilise les deux plages en arguments. Le nom anglais est CORREL. Le séparateur d’arguments dépend des paramètres régionaux. Pour l’utilitaire de régression, affecte le délai à Y et la charge à X. Vérifie la présence d’en-têtes et conserve la constante ici.

Les moyennes valent 2,5 et 5. Les écarts de X sont −1,5, −0,5, 0,5, 1,5. Ceux de Y sont −2, −1, 1, 2. La somme des produits vaut 3 + 0,5 + 0,5 + 3 = 7. Sommes des carrés respectives 5 et 10. r = 7/√50 ≈ 0,990. La pente vaut 7/5 = 1,4 et la constante 5 − 1,4 × 2,5 = 1,5. En régression simple avec constante, R² = 49/50 = 0,98.

Pour X = 3, ŷ = 1,5 + 1,4 × 3 = 5,7. Le résidu vaut 6−5,7 = 0,3. Vérifie les quatre résidus, l’ordre temporel et le contexte avant de conclure. Quatre observations constituent ici une démonstration de calcul.

**Si les colonnes X et Y sont inversées, que reste-t-il identique ?**

<details><summary>Correction</summary>

r reste le même. La nouvelle pente vaut 7/10 = 0,7 et prédit la charge à partir du délai. Inverser les variables change les écarts minimisés.

</details>

#### Diagnostiquer une droite avant d’utiliser ses prévisions

Le résidu est l’observation moins sa valeur ajustée. Un résidu positif signifie que le modèle sous-estime le résultat observé. Trace les résidus contre les valeurs ajustées pour détecter courbure et dispersion variable, puis dans l’ordre temporel pour repérer les séries de signes. Un graphique de quantiles examine la forme des erreurs. Un coefficient de détermination élevé ne valide aucune de ces conditions.

Pour une droite avec constante et erreurs indépendantes de même variance, l’incertitude de la moyenne ajustée à x₀ vaut s√h, avec h = 1/n + (x₀−x̄)²/Σ(xᵢ−x̄)². Ici s est l’écart-type résiduel et n le nombre de points. Une nouvelle observation ajoute son propre bruit, donc s√(1+h). Multiplie par le quantile t à n−2 degrés de liberté pour la demi-largeur de l’intervalle classique sous erreurs normales.

*CSSC ch. 20 · NIST §4.1.3.2*

**Pour n = 25, s = 5 et x₀ = x̄, quelles sont les deux erreurs standards ?**

<details><summary>Correction</summary>

h = 1/25 = 0,04. La moyenne donne 5 × 0,2 = 1. Le nouvel ordre donne 5√1,04 ≈ 5,10. S’éloigner du centre augmente les deux, sans garantir la validité d’une extrapolation.

</details>

**Prédiction avec un facteur**

La pente rapporte la covariation à la variation du prédicteur. Calcule la constante à partir des moyennes puis examine les résidus. Ne prolonge pas la droite au-delà du domaine observé sans justification.

4.1.1–3 / IV.A

La régression linéaire simple modélise Y=β0+β1X+ε. La méthode des moindres carrés estime une droite minimisant la somme des résidus au carré. La pente estime le changement moyen de Y pour une unité de X, dans la plage et sous le modèle. L'interception représente la valeur ajustée pour X=0, qui peut être hors du domaine utile. R² mesure la proportion de variation de Y expliquée dans l'échantillon par le modèle, pas la causalité ni la performance future garantie. Dans une régression simple avec constante, R²=r².

Vérifie résidus vs valeurs ajustées pour détecter courbure, variance non constante et outliers ; résidus vs ordre pour dépendance et dérive ; Q-Q plot pour l'inférence normale si nécessaire. Les résidus = observé−prédit. Un point à fort levier peut influencer la pente ; ne le retire pas sans investigation.

Une droite peut être utile pour prévoir dans la plage observée, mais extrapoler au-delà est risqué. Présente un intervalle de confiance pour la réponse moyenne et un intervalle de prédiction pour une observation nouvelle, plus large à conditions égales. La corrélation ou régression ne démontre pas à elle seule une cause.

Quantifier l’incertitude. Pour n = 12, x̄ = 5, Σ(x−x̄)² = 40 et écart-type résiduel 2, au centre x₀ = 5 le levier h = 1/n + (x₀−x̄)²/40 vaut 1/12. Avec t critique 2,228, demi-largeur pour la moyenne = 2,228×2√h ≈ 1,29. Pour une observation, remplace h par 1+h, soit 4,64. Les bandes s’élargissent en s’éloignant du centre sous les hypothèses usuelles de la régression normale à variance constante.

Vérification au tableur. Place les trois valeurs de x en A2:A4 et celles de y en B2:B4. En syntaxe anglaise, utilise =CORREL(A2:A4,B2:B4), =SLOPE(B2:B4,A2:A4) et =INTERCEPT(B2:B4,A2:A4). Retrouve r en divisant la somme des produits centrés par la racine du produit des deux sommes de carrés centrées. Compare la prédiction calculée à chaque valeur réelle. Les noms de fonctions et séparateurs dépendent de la langue.

**Exemple** · Un modèle de délai Y=4+0,5X (heures, X nombre de dossiers en file) donne à X=8 une prédiction de 8 h. Un dossier observé à 10 h a un résidu +2 h.

**Y=2+1,2X. À X=5, Y observé=9. Prédiction et résidu ?**

<details><summary>Correction</summary>

8 ; résidu=9−8=+1.

</details>

**Pour x = 1, 2, 3 et y = 2, 4, 3, estime la droite et les résidus.**

<details><summary>Correction</summary>

Les moyennes valent 2 et 3. La somme des produits centrés vaut 1 et la somme des carrés de x vaut 2. La pente vaut 0,5 et l’ordonnée à l’origine 2. Les prédictions sont 2,5, 3 et 3,5. Les résidus observé moins prédit valent −0,5, 1 et −0,5. SSE = 1,5 et SST = 2 donnent R² = 0,25. Trois points ne valident pas la forme du modèle.

</details>

#### Réserver un créneau pour un futur ordre

Un modèle prévoit 40 minutes. L’erreur standard de la moyenne ajustée vaut 2 minutes et l’écart-type résiduel 6 minutes. Avec un multiplicateur t fourni de 2, compare les intervalles pour la moyenne et pour un futur ordre indépendant.

<details><summary>Solution et variante</summary>

L’intervalle de confiance de la moyenne est 40 ± 2 × 2, soit [36,44]. Un nouvel ordre introduit son propre aléa. Les variances indépendantes s’ajoutent. Erreur de prévision = √(2² + 6²) = √40 ≈ 6,325. L’intervalle de prédiction est 40 ± 12,65, soit environ [27,35 à 52,65] minutes. Pour dimensionner un créneau individuel, examiner la borne de prédiction et le coût du dépassement. Un seuil unilatéral exige le quantile approprié.

Un graphique en entonnoir montre que les délais deviennent plus variables quand la charge augmente. Une seule variance résiduelle peut sous-estimer le risque en période chargée. Réexaminer la dispersion, la forme du modèle et la validation hors échantillon.

[NIST · 4.1.3.2](https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd132.htm)

</details>

## I05 · Régression multiple, non-linéarité et transformations

#### Distinguer courbure, interaction et colinéarité

Une régression multiple décrit la réponse moyenne conditionnelle à plusieurs facteurs. Un coefficient représente l’évolution associée à une unité supplémentaire quand les autres termes permettent cette comparaison. Un modèle quadratique est courbe en x mais linéaire en ses coefficients. Un modèle de saturation comme a × x/(b+x) est non linéaire en b et demande une estimation adaptée et un contrôle de convergence.

Dans ŷ = 8 + 2x − 3z + 4xz, x est la charge et z vaut 1 pour le nouveau circuit, 0 sinon. À z = 0, la pente vaut 2. À z = 1, ŷ = 5 + 6x. L’écart entre circuits vaut −3 + 4x et s’annule à 0,75. Affirmer que le nouveau circuit économise toujours trois minutes serait faux. Vérifie la plage observée et la présence de données comparables.

Pour le facteur j, VIF = 1/(1−Rⱼ²), où Rⱼ² vient de sa régression sur les autres facteurs. Si Rⱼ² = 0,9, VIF = 10. Examiner les variables redondantes. Un point éloigné en x a du levier. Une observation influente modifie sensiblement l’ajustement. Vérifier la saisie et comparer les conclusions avec et sans le point avant tout retrait.

*PeopleCert Green 4.2.1–5 · NIST §4.4.5.2*

**Quand choisir une transformation Box-Cox ?**

<details><summary>Correction</summary>

Pour une réponse positive, examiner le profil de vraisemblance de λ et les résidus, préférer une valeur interprétable dans la plage défendable puis valider les prévisions sur l’échelle initiale. Estimer la transformation sur les seules données d’apprentissage.

</details>

**Association ajustée**

Précise les variables de référence et les interactions avant de lire les coefficients. Des prédicteurs presque redondants rendent les estimations instables. Un ajustement ne supprime pas les facteurs omis.

4.2.1–5 / IV.A

Une régression multiple Y=β0+β1X1+…+βkXk+ε estime les associations ajustées pour les autres prédicteurs du modèle. La pente représente le changement attendu de Y pour une unité de Xj, autres variables maintenues constantes, dans les conditions du modèle. Des variables catégorielles utilisent des indicateurs de référence. Une interaction indique que l'effet d'un facteur dépend du niveau d'un autre ; elle modifie l'interprétation des effets principaux.

La colinéarité entre prédicteurs rend les coefficients instables ; un VIF élevé indique un problème possible, à interpréter avec le contexte. R² augmente ou reste constant avec de nouveaux prédicteurs, même inutiles ; R² ajusté, validation hors échantillon et résidus aident à évaluer la pertinence. Un modèle trop complexe peut surajuster.

Des termes quadratiques ou transformations (log, racine, Box-Cox pour réponses positives) peuvent représenter courbure ou stabiliser variance. Pour Box-Cox, la forme usuelle est (y^λ−1)/λ pour λ≠0, ln(y) si λ=0. Ne transforme pas simplement pour obtenir un p faible ; interprète correctement l'échelle et la retransformation. Des réponses binaires nécessitent souvent une régression logistique plutôt qu'un modèle linéaire. Les intervalles de prédiction doivent tenir compte du modèle et de ses hypothèses.

Courbure ou non-linéarité. Le modèle a + bx + cx² est courbe en x mais linéaire en ses coefficients. Pour y = a(1−exp(−bx)), le paramètre b entre non linéairement. On peut minimiser numériquement la somme des résidus au carré en proposant plusieurs valeurs initiales. Compare les erreurs sur l’échelle métier et sur des données réservées. Une bonne interpolation ne justifie pas une extrapolation.

**Exemple** · Délai prévu=3+0,4×file+2×urgence−0,1×file×urgence. Pour non-urgent, pente 0,4 ; pour urgent, pente 0,3. L'effet de la file dépend de la classe.

**Y=5+2X1−0,5X2. X1=4 et X2=6 : prédiction ? Interprète β2.**

<details><summary>Correction</summary>

10 ; à X1 fixé, une unité de X2 est associée à −0,5 unité de Y sous le modèle.

</details>

**Le modèle prévoit ln(délai) = 2 + 0,10×charge − 0,20×outil, outil codé 0 ou 1. Comment lire l’effet ?**

<details><summary>Correction</summary>

À charge identique, le rapport des médianes conditionnelles est exp(−0,20) ≈ 0,819 si les erreurs ont une médiane conditionnelle nulle. Soit environ 18,1 % de moins. Pour la moyenne, tenir compte de la retransformation. Box-Cox sur y positif donne (y^λ−1)/λ et ln(y) à λ = 0. Vérifie courbure, variance et ordre des résidus, colinéarité et validation hors échantillon.

</details>

#### Transformer avant de prédire

Des temps positifs présentent une variance croissante. Avec la convention Box-Cox non normalisée g(y) = (y^λ − 1)/λ pour λ non nul, transforme 9 et 25 minutes avec λ = 0,5. Que donne la transformation inverse de leur moyenne transformée ?

<details><summary>Solution et variante</summary>

Pour 9, (3 − 1)/0,5 = 4. Pour 25, (5 − 1)/0,5 = 8. Moyenne transformée = 6. Inverse y = (1 + λg)^(1/λ) = (1 + 0,5 × 6)² = 16. La moyenne initiale vaut (9 + 25)/2 = 17. L’inversion directe ne conserve donc pas nécessairement la moyenne. Comparer les erreurs sur l’échelle pertinente et examiner les résidus après ajustement.

À λ = 0, utiliser ln(y) par continuité. Un zéro invalide cette famille standard sur données strictement positives. Vérifier si une saisie à zéro représente un délai nul ou une donnée absente avant de choisir une transformation.

[NIST · 4.4.5.2](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd452.htm)

</details>

## I06 · Design of Experiments : facteurs, effets et interactions

#### Calculer une interaction dans un plan factoriel

Deux facteurs à deux niveaux créent quatre combinaisons. Répéter indépendamment les essais pour estimer le bruit. Randomiser l’ordre et bloquer une source connue de variation. Une mesure répétée du même essai renseigne surtout sur la mesure. Elle ne remplace pas la remise en condition du procédé.

Temps moyens fictifs. Sans guidage, l’ancien écran prend 12 minutes et le nouveau 8. Avec guidage, l’ancien prend 9 et le nouveau 11. Effet simple du nouvel écran sans guidage = −4. Avec guidage = +2. Différence des effets = 6. Dans la convention factorielle à niveaux −1 et +1, l’effet d’interaction vaut 6/2 = 3 et le coefficient du terme produit vaut 3/2 = 1,5.

*ASQ Green V.A.2*

**Que masquerait l’effet moyen du nouvel écran ?**

<details><summary>Correction</summary>

La moyenne des effets vaut (−4 + 2)/2 = −1 minute. Elle masque une dégradation avec guidage. Examiner les combinaisons et l’incertitude avant généralisation.

</details>

**Expérimentation croisée**

Construis toutes les combinaisons de niveaux et randomise leur ordre dans les limites du plan. Réplique indépendamment pour estimer l’erreur. Des mesures répétées sur la même unité ne sont pas autant de répétitions indépendantes.

— / V.A

Le DOE planifie des essais pour étudier plusieurs facteurs simultanément. Définis réponse, facteurs contrôlables, niveaux, contraintes, unité expérimentale et effet minimal pertinent. Randomiser l'ordre limite les effets de dérive ; réplication estime l'erreur expérimentale ; blocs regroupent une nuisance connue. La répétition de lectures sur une même unité n'est pas une réplication indépendante. Un plan factoriel complet à deux niveaux de k facteurs comporte 2^k combinaisons par réplication ; il estime effets principaux et interactions sous hypothèses.

L'effet principal est la différence de réponse moyenne entre niveaux haut et bas ; interaction : l'effet d'un facteur change selon un autre. Un graphique d'interaction avec lignes non parallèles suggère une interaction. Un plan fractionnaire 2^(k−p) économise des essais au prix d'alias : des effets sont confondus. La résolution III peut confondre effets principaux et interactions à deux facteurs, IV sépare principaux des interactions à deux facteurs mais peut confondre celles-ci entre elles, V sépare principaux et interactions à deux facteurs entre eux (sous structure appropriée).

Les points centraux aident à détecter une courbure dans un plan à deux niveaux. Toute expérimentation sur un processus critique exige un cadre approuvé, des limites sûres, un plan de test et un retour arrière. Ne fais pas d'expérimentation sur des fonctions de sécurité en production sans autorisation.

**Exemple** · Plan 2² : niveau A−B−=20 ; A+B−=14 ; A−B+=18 ; A+B+=8. Effet A=(14+8)/2−(20+18)/2=−8 ; effet B=(18+8)/2−(20+14)/2=−4 ; effet interaction AB=(20+8−14−18)/2=−2.

**Plan factoriel complet à 4 facteurs, 2 niveaux et 3 répétitions indépendantes. Nombre d'essais ?**

<details><summary>Correction</summary>

2⁴×3=48.

</details>

**Plan 2². Les moyennes pour (−,−), (+,−), (−,+), (+,+) valent 10, 14, 12, 24. Calcule les effets.**

<details><summary>Correction</summary>

L’effet A vaut (14+24)/2−(10+12)/2 = 8. B vaut 6. L’effet de A passe de 4 à 12 selon B. L’effet factoriel AB vaut (10+24−14−12)/2 = 4. Avec codage ±1, les coefficients de régression sont la moitié des effets. Randomise les essais, bloque les nuisances identifiées et prévois des répétitions indépendantes pour estimer l’erreur.

</details>

## I07 · Pilote, validation et plan d'implémentation

#### Green · Du premier essai au passage en Control

*CSSC · Green · CSSC v2, ch. 16, p. 220–223*

Un prototype vérifie le fonctionnement. Un pilote observe aussi la manière dont le changement s’insère dans le travail. Pour une modification coûteuse ou difficile à inverser, commence par les scénarios isolés et les exceptions. Dans une première vague limitée, recherche les erreurs de conception avec des utilisateurs disponibles. Élargis ensuite aux différentes équipes et situations, y compris les moins favorables. Distingue une limitation dans le temps d’une limitation à un seul service. Une correction mineure et réversible peut parfois être déployée directement avec suivi documenté.

Planifie pour chaque action un responsable, une date, une dépendance et une preuve de fin. Dans un exemple HxGN EAM fictif, le responsable métier valide le scénario hors connexion avant la formation. L’administrateur prépare les profils et le retour arrière, le formateur démontre un cas réussi et un échec, puis un relais forme la relève suivante sous observation. Conserve dans un emplacement contrôlé les calculs, la procédure opératoire (SOP), les exceptions, la version de référence et les supports courts. Retire les versions périmées des points d’usage.

À la revue Improve, justifie la sélection économique, vérifie les résultats du pilote contre les critères prévus et consigne les réserves de l’équipe. Obtiens la décision de déploiement de l’autorité compétente. Vérifie les compétences clés et prépare avec le propriétaire les indicateurs, accès et consignes de réaction. Control vérifiera la tenue du résultat après le transfert.

**Le pilote de jour est concluant. La nuit, personne ne peut rétablir l’ancien flux si le réseau tombe. Le sponsor demande de passer au déploiement général. Que manque-t-il ?**

<details><summary>Correction</summary>

La capacité de reprise nocturne reste non démontrée. Teste le scénario avec la relève concernée, identifie l’autorité de retour arrière et vérifie récupération et absence de doublons. Maintiens le périmètre autorisé tant que le risque critique reste ouvert.

</details>

#### Décider avant l’essai de ce qui autorise la généralisation

Une preuve de concept vérifie la faisabilité d’un mécanisme. Un pilote teste son usage dans un périmètre réel maîtrisé. Choisir les équipes, volumes, cas rares, horizon et référence. Définir indicateur principal, seuil utile, effets secondaires, autorité d’arrêt et moyens de retour arrière.

Pour une nouvelle affectation des ordres, mesurer le délai jusqu’à prise en charge plutôt que le clic d’affectation. Comparer des équipes et charges équivalentes. Vérifier les exceptions, la fatigue de saisie et les interventions reportées. Distinguer le temps d’apprentissage de la période stabilisée.

*CSSC ch. 16 · ASQ Green V.B*

**Le délai moyen baisse mais les urgences s’allongent. Que décider ?**

<details><summary>Correction</summary>

Suspendre l’extension si la contrainte d’urgence est franchie. Examiner la règle de priorité, corriger puis tester à nouveau sur un ensemble incluant les pics.

</details>

**Comparaison de deux évolutions**

Mesure les variations sur la même période et dans la même unité. Cherche les chocs spécifiques et les effets de diffusion vers le témoin. Les tendances parallèles avant traitement soutiennent une hypothèse sans la prouver.

— / V.B

Définis le pilote avant de tester : hypothèse, périmètre, critères d'entrée et sortie, population, durée, taille, indicateurs, risques, responsables et conditions de retour arrière. Mesure les mêmes CTQ et garde-fous qu'à la baseline. Si possible, utilise un groupe de comparaison ou une alternance planifiée ; sinon, examine les tendances et les facteurs confondants. Un avant/après peut refléter volume, saison, mix ou apprentissage. Vérifie le système de mesure après changement.

Documente les cas limites : indisponibilité, erreur d'interface, données manquantes, reprise, changement de rôle. Réalise les essais dans un environnement autorisé, prévois revue technique, formation, communication et validation du process owner. Définis ce qui constitue un échec et comment interrompre le pilote.

Évalue l'effet pratique avec estimation et incertitude, coûts réels et réactions utilisateurs. Si succès, déploie progressivement avec une période de stabilisation, puis transfère les contrôles. Si échec, apprends, modifie et reteste plutôt que de déclarer un gain non démontré.

**Exemple** · Un formulaire pilote réduit le temps médian de 18 à 12 min mais augmente les dossiers sans preuve de 1 à 4%. Le CTQ de qualité se dégrade : le pilote doit être ajusté.

**Prépare les critères d'un pilote de scan RFID sur données fictives.**

<details><summary>Correction</summary>

Identité correcte, doublons et exceptions, temps de traitement, concordance avec preuves, taux d'erreurs, tests hors connexion, autorisation, rollback, critères d'acceptation et owner.

</details>

**Un pilote réduit le délai de 20 à 14 minutes. Sur un site témoin il baisse de 18 à 15. Estime l’amélioration différentielle.**

<details><summary>Correction</summary>

La variation du pilote vaut −6, celle du témoin −3. La différence des différences vaut −3 minutes. Une lecture causale exige notamment des tendances parallèles crédibles sans intervention et l’absence de choc spécifique. Examine plusieurs périodes avant le changement, contrôle le mix et fixe les conditions de retour arrière.

</details>

## I08 · Preuve de concept, simulation et try-storming

#### Dérouler une simulation de file à la main

Une simulation à événements discrets met à jour le système aux arrivées et fins de traitement. Pour un unique poste en ordre d’arrivée, le début est le maximum entre arrivée et fin précédente. Attente = début − arrivée. Fin = début + durée. Vérifie le modèle sur quelques lignes avant de tirer des durées aléatoires.

Trois kits arrivent aux minutes 0, 3 et 5. Durées 5, 4 et 2. Le premier sort à 5. Le deuxième commence à 5 et sort à 9. Le troisième commence à 9 et sort à 11. Attentes 0, 2 et 4, moyenne 6/3 = 2 minutes. Simuler ensuite plusieurs journées, comparer aux files réelles et étudier les quantiles, les phases de démarrage et les dépendances.

*ASQ Green V.B*

**Pourquoi répéter les scénarios si les durées sont tirées au hasard ?**

<details><summary>Correction</summary>

Un seul tirage mélange effet de la solution et hasard. Répéter avec des tirages comparables entre options et quantifier l’incertitude sur leurs différences.

</details>

**Expérimenter sur un modèle de flux**

Spécifie les règles d’arrivée et de traitement. Vérifie le modèle sur un cas simple puis compare les sorties à une période indépendante. Fais plusieurs répétitions pour mesurer l’incertitude.

— / V.B

Une preuve de concept vérifie qu'une idée est techniquement possible dans un périmètre limité ; elle ne démontre pas la performance en production. Le try-storming consiste à tester rapidement des solutions simples et réversibles avec les utilisateurs, par exemple un prototype de formulaire. Une simulation représente le système et ses hypothèses, permet d'explorer volumes, files, ressources et scénarios ; sa validité dépend des données, du modèle et de la vérification des résultats. Un pilote teste une solution dans des conditions représentatives et autorisées avec critères d'entrée, de succès, de sécurité et de retour arrière.

Choisis un moyen de preuve proportionné au risque et à l'incertitude. Pour un workflow EAM, crée un jeu de données synthétiques, des parcours normaux et exceptions, des droits par rôle, des tests de doublons et de reprise. Vérifie la traçabilité, la qualité, le délai et la charge. Ne compare pas seulement l'aspect de l'interface.

Une amélioration doit être validée par les personnes habilitées, intégrée au processus et aux documents, puis observée pendant la stabilisation. La décision de généralisation doit mentionner les limites de l'essai, conditions restantes, coût, formation et propriétaire.

**Exemple** · Un prototype montre qu'une lecture RFID peut remplir un identifiant. Le pilote doit encore vérifier les correspondances, exceptions, erreurs de lecture, doublons et contrôle d'acceptation.

**Quelle preuve demander avant d'étendre un pilote réussi sur un seul type de matériel à dix classes ?**

<details><summary>Correction</summary>

Tests représentatifs des classes et exceptions, validation des règles métier, mesure des CTQ, risques et plan de retour arrière.

</details>

**Un modèle de file annonce un délai moyen de cinq minutes. Comment valider une simulation avant déploiement ?**

<details><summary>Correction</summary>

Vérifie d’abord la logique avec une arrivée et un service connus. Compare ensuite le modèle au fonctionnement historique sur une période réservée. Observe médiane, queue de distribution et encours. Répète avec des graines différentes et teste les pointes. Une maquette physique rapide permet de déceler des gestes oubliés par le modèle.

</details>

## I09 · Prédire sans utiliser le futur

#### Présenter une prévision qui résiste au temps

Sépare l’historique disponible à la date de prévision des événements futurs. Estime les transformations, paramètres et seuils uniquement sur le passé. Compare à une règle simple telle que la dernière semaine comparable. Recommence le test sur plusieurs dates d’origine en gardant un horizon identique.

Pour trois demandes réelles 10, 20, 30 et prévisions 12, 16, 33, erreurs prévision moins réel = 2, −4, 3. Biais moyen = 1/3. Erreur absolue moyenne = (2+4+3)/3 = 3. Racine de l’erreur quadratique moyenne = √[(4+16+9)/3] ≈ 3,11. Le biais proche de zéro masque des écarts qui se compensent.

*CSSC ch. 20 et 25*

**Quelle mesure choisir si une sous-prévision provoque une rupture très coûteuse ?**

<details><summary>Correction</summary>

Définir une perte asymétrique avec les responsables, évaluer les quantiles et le service obtenu hors échantillon. Une moyenne des erreurs absolues traite les deux sens de la même façon.

</details>

**Distinguer qualité d’ajustement, utilité prédictive et pertinence d’une décision de capacité.**

Entraîner exclusivement sur le passé puis évaluer sur une fenêtre ultérieure pour respecter la date de décision.

CSSC 2026 ch. 20 et 25, p. 289–311 et 415 et suivantes · ASQ G IV.A

Prévoir lundi le délai d’un ordre demande les données disponibles lundi. La date de clôture et le code de cause finale peuvent améliorer artificiellement l’ajustement puisqu’ils ne sont connus qu’après intervention. Fige l’instant de prévision, les variables admissibles et le résultat à prédire.

Pour simuler un usage chronologique, entraîne sur les périodes anciennes puis prédis la période suivante. Avance la fenêtre en conservant uniquement les informations connues à chaque date. Sépare la sélection du modèle de son évaluation finale. Compare toujours à un modèle simple, par exemple la dernière semaine comparable.

Note e = réel−prévu. Le biais moyen conserve le signe, MAE moyenne les valeurs absolues et RMSE est la racine de la moyenne des carrés. RMSE donne davantage de poids aux grandes erreurs. Si une rupture coûte plus cher qu’une réserve inutilisée, chiffre explicitement ces coûts au lieu de choisir mécaniquement le plus petit RMSE.

**Exemple** · Les demandes réelles 12, 20, 13 et les prévisions 15, 16, 14 donnent −3, 4, −1. Biais = 0/3 = 0. MAE = (3+4+1)/3 ≈ 2,67. RMSE = √[(9+16+1)/3] ≈ 2,94. Le bilan signé cache la pénurie de quatre unités en deuxième période.

**Valorise ces erreurs si une unité manquante coûte 30 € et une unité en excès 5 €, sans report entre périodes.**

<details><summary>Correction</summary>

Les excédents représentent 3+1 = 4 unités, soit 20 €. La pénurie vaut 4×30 = 120 €. Le coût total est 140 €. Comparer ce total à une référence sur les mêmes semaines permet d’apprécier l’utilité métier.

</details>

**Quel protocole évite qu’un modèle de délais soit évalué sur des périodes antérieures à ses données d’apprentissage ?**

<details><summary>Correction</summary>

Validation chronologique. Entraîner exclusivement sur le passé puis évaluer sur une fenêtre ultérieure pour respecter la date de décision.

</details>

## C01 · Standardiser, Poka-Yoke et plan de réaction

#### Réviser l’AMDEC avant de transmettre le contrôle

*CSSC v2, ch. 17, pp. 224–231*

Après Improve, reprends chaque mode de défaillance initial. Note la preuve que la fréquence ou la détection a changé. Cherche les nouveaux risques introduits par la solution. Pour une saisie automatisée, la faute de frappe devient moins probable mais un mauvais paramétrage peut affecter tout un lot. Définis la version de configuration et la population potentiellement touchée.

Relie chaque risque important à un contrôle. Pour une synchronisation, le propriétaire compare chaque jour les identifiants attendus et reçus, examine les doublons, conserve la preuve et transmet les écarts non résolus. Décris la réaction, le délai et la condition de reprise. Après la formation, simule une anomalie et demande au propriétaire de conduire la réponse sans l’équipe projet.

**L’outil détecte les doublons plus tôt. Peut-on diminuer les trois notes de l’AMDEC ?**

<details><summary>Correction</summary>

Revoir la détection si sa performance est démontrée. La fréquence d’apparition et la gravité doivent chacune être justifiées séparément. Rechercher aussi les erreurs que le nouveau dispositif ne peut pas voir.

</details>

#### Écrire un plan de réaction exploitable pendant un shift

Un contrôle utile relie la caractéristique à une méthode, un échantillon, une fréquence, un propriétaire, une règle de décision, une réponse et une preuve. Un poka-yoke préventif empêche une erreur définie. Une alerte la signale et dépend de la réponse humaine.

Lors de la clôture d’un ordre, un champ obligatoire évite un vide mais accepte parfois une valeur incohérente. Ajouter une vérification contre la configuration autorisée et une voie d’exception tracée. Lors d’un signal, confirmer la donnée, contenir les décisions affectées, informer le responsable, investiguer, corriger, vérifier et autoriser la reprise.

*CSSC ch. 17*

**Une alerte se déclenche pendant une panne de connexion. Quel point le standard doit-il préciser ?**

<details><summary>Correction</summary>

La procédure de continuité autorisée, l’identité du décideur, les preuves à conserver et la réconciliation lors du retour du réseau. Une simple désactivation de l’alerte rendrait l’erreur invisible.

</details>

**Prévention des erreurs**

Conçois une contrainte vérifiable et teste une combinaison valide, une invalide et une indisponibilité de la référence. Vérifie qu’une fausse acceptation ne remplace pas l’erreur initiale.

5.1.3 · 5.3.3 / VI.B

Le contrôle vise à maintenir le résultat sans dépendre de la présence du Green Belt. Le standard work fixe la méthode validée, les conditions, les étapes de vérification, les exceptions et le propriétaire. Forme les personnes, vérifie leur compétence réelle, mets à jour les documents et retire les versions obsolètes selon les procédures. La formation n'est pas à elle seule une preuve d'adoption.

Un poka-yoke est un dispositif de prévention ou de détection d'erreur. Il peut empêcher physiquement ou logiquement une action incorrecte, ou signaler une anomalie avant que le résultat soit accepté. Une alerte que les utilisateurs contournent fréquemment n'est pas un contrôle robuste. Analyse les effets des exceptions, notamment les risques de faux positifs, faux négatifs et contournements.

Le plan de contrôle associe chaque caractéristique critique à une définition, méthode, fréquence, taille d'échantillon, limite ou règle, responsable, preuve et action de réaction. Le plan de réaction décrit qui contient le problème, vérifie, informe, corrige et autorise la reprise. Distingue spécification client, seuil d'action métier et limite statistique.

**Exemple** · Un formulaire EAM interdit la clôture si l'identifiant et la preuve requise sont absents, avec voie d'exception autorisée et journalisée. Le propriétaire vérifie les cas bloqués et les erreurs résiduelles.

**Propose un contrôle pour éviter de confondre deux références de pièces.**

<details><summary>Correction</summary>

Identification distincte, validation de référence selon besoin, confirmation contrôlée avant utilisation, test de cas limites, responsable et réaction aux anomalies.

</details>

**Le formulaire exige un numéro mais accepte 0000. Propose une prévention et un test négatif.**

<details><summary>Correction</summary>

Un champ obligatoire assure la présence. Vérifier format, existence et compatibilité avec l’objet sélectionné réduit les erreurs de contenu. Teste un identifiant valide associé au mauvais dossier, un doublon et une source indisponible. Prévois une procédure d’exception tracée et un responsable de résolution.

</details>

## C02 · Variation commune, spéciale et règles SPC

#### Interpréter une file de travail sans confondre débit et service

*CSSC · Green · CSSC Green ch. 24, p. 403–408 et 413 · NIST/SEMATECH §1.3.5.3 · complément Yellow*

Le service traite régulièrement des demandes. Le stock ouvert reste-t-il maîtrisé ? Reconstitue les encours heure par heure. Stock final = stock initial + entrées − sorties, sous réserve d’aucun autre transfert. Le cas du manuel part de zéro. Les 179 entrées et 173 clôtures sur 19 heures laissent 6 tickets ouverts. À l’heure 17, le solde antérieur de 4 augmente de 17 − 12 = 5 et atteint 9.

Les règles illustrées p. 406 cherchent notamment un point au-delà de trois écarts types, neuf points successifs du même côté du centre, deux points sur trois au-delà de deux écarts types du même côté ou quatre sur cinq au-delà d’un écart type du même côté. Ces seuils décrivent une convention de détection. Ici, un stock cumulé reprend le solde précédent. Cette dépendance peut produire des séries longues. Conserve sa courbe pour la gestion et examine séparément les flux, l’âge des tickets et les variations nettes avant de conclure à une cause spéciale.

Une baisse peut venir d’une procédure améliorée, d’un incident de capture ou de clôtures prématurées. Vérifie un échantillon de résolutions et les événements de la période. Contiens les effets d’un incident identifié. Si la variation provient du fonctionnement habituel et que la cible reste manquée, agis sur le système de capacité et de priorité.

**Le test à deux échantillons de la page 407 donne p ≈ 0,822. Peut-on garantir que les deux flux s’équilibrent ?**

<details><summary>Correction</summary>

Non. Les flux sont mesurés pendant les mêmes heures. Examine les 19 différences horaires. Leur moyenne vaut 6 ÷ 19 ≈ 0,316 et leur écart type 2,001. Sous hypothèses adaptées, le test apparié donne t ≈ 0,688, p bilatérale ≈ 0,500 et un intervalle à 95 % d’environ −0,65 à +1,28 ticket par heure. Vérifie la dépendance entre heures avant d’utiliser cet intervalle. Ni ce résultat ni celui du manuel ne prouvent l’équivalence. Fixe une marge acceptable et étudie les délais des demandes ouvertes.

</details>

#### Green · Huit signaux à reconnaître sur une carte de contrôle

*CSSC · Green · CSSC v2, ch. 17, p. 228–230 · convention de ce chapitre*

Lis les points dans leur ordre d’acquisition. Pour une carte de moyenne classique, la ligne centrale estime la moyenne de référence. L’allusion à la médiane p. 228 est incohérente avec cette carte. Utilise l’écart type de la statistique tracée. Pour une moyenne de n observations indépendantes de même variance, il vaut σ/√n. De part et d’autre du centre, la zone C occupe le premier écart type, B le deuxième et A le troisième. Les limites à trois écarts types ne sont pas des tolérances produit.

Premiers signaux. 1. Un point dépasse une limite. 2. Neuf points consécutifs du même côté évoquent un changement de niveau. 3. Six valeurs strictement croissantes ou décroissantes suggèrent une dérive. 4. Quatorze valeurs alternant hausse et baisse évoquent une alternance de moyens ou une surcorrection. Aucun de ces profils ne désigne à lui seul la cause.

Autres motifs. 5. Deux points sur trois au-delà de deux écarts types du même côté. 6. Quatre sur cinq au-delà d’un écart type du même côté. 7. Quinze points de suite dans la bande centrale à moins d’un écart type, tous côtés confondus. 8. Huit points de suite hors de cette bande, répartis des deux côtés. Les deux derniers invitent à vérifier le découpage en sous-groupes, la dispersion de référence ou un mélange de populations. Ces règles ne s’appliquent pas indistinctement à toute carte. Définis la convention avant le suivi.

Pour des observations normales indépendantes et des paramètres connus, le risque par point du premier signal vaut environ 0,27 %. Ajouter des règles augmente les occasions de fausse alarme. Vérifie mesure, événements et changements de régime. Même un changement voulu doit être confirmé avant de fixer une nouvelle référence stable. Élargir automatiquement les limites pour faire disparaître un signal détruit le diagnostic.

**Trois points standardisés valent +2,4, −0,3 et +2,2. Aucune limite à trois écarts types n’est franchie. Faut-il investiguer ?**

<details><summary>Correction</summary>

Oui sous la règle 5 retenue ici. Deux valeurs sur trois dépassent +2. Si la dernière valait −2,2, les deux extrêmes se trouveraient de côtés différents et cette règle ne se déclencherait pas.

</details>

#### Décider si une intervention locale est justifiée

Les causes communes proviennent du fonctionnement habituel du système. Une cause spéciale correspond à une modification identifiable de ce fonctionnement. Les limites statistiques dépendent du processus, les spécifications viennent du besoin. Ajuster systématiquement un réglage après chaque fluctuation ordinaire peut ajouter de la variation.

Une carte stable peut produire trop de dossiers hors délai. Revoir la conception du flux, la capacité et les ressources. À l’inverse, un signal dans les limites client mérite une recherche de changement avant que le client ne soit affecté. Analyser les règles choisies et la séquence des points avant d’attribuer une cause.

*CSSC ch. 17 et 24*

**Une seule commande dépasse la spécification mais ne déclenche aucun signal statistique. Que traiter ?**

<details><summary>Correction</summary>

Traiter la non-conformité de la commande selon la procédure et examiner l’aptitude générale du processus. Le dépassement ne démontre pas à lui seul une cause spéciale.

</details>

**Variabilité inhérente**

Compare la série chronologique à une base cohérente. Modifier un réglage après chaque écart ordinaire risque d’accroître la variation. Une amélioration durable nécessite souvent une modification du système.

5.2.1,10 / VI.A

Statistical Process Control (SPC) surveille le comportement d'un processus dans le temps. Les causes communes sont la variation inhérente au système actuel ; les causes spéciales sont des changements ou événements atypiques. Une carte de contrôle comporte des données dans l'ordre, une ligne centrale et des limites calculées selon le modèle. Les limites de contrôle décrivent la variation attendue d'un processus stable, pas les exigences du client. Une valeur conforme peut être un signal statistique, et un processus stable peut être incapable.

Des règles de détection typiques incluent un point au-delà de 3σ et certaines séquences ou tendances. Les ensembles de règles diffèrent (Western Electric, Nelson), augmentent la sensibilité mais aussi les fausses alertes ; choisis et documente les règles avant surveillance. Ne recalculer les limites que sur une base justifiée, après changement stable ou correction documentée de causes spéciales.

Une réaction à chaque variation ordinaire (tampering) peut augmenter la dispersion. Pour une cause spéciale, investigue contexte et données, contiens le risque selon exigences, corrige la cause et vérifie. Pour les causes communes, améliore le système plutôt que de blâmer un individu.

**Exemple** · Un délai est inférieur à l'exigence 24 h mais dépasse la limite supérieure de contrôle de 18 h. Il est conforme à cette exigence, mais un signal mérite investigation.

**Un processus stable produit 8% de défauts au lieu des 2% attendus. Quelle action ?**

<details><summary>Correction</summary>

Améliorer les causes communes du système et vérifier sa capabilité ; ne pas déplacer les spécifications ni ajuster chaque observation.

</details>

**Sous un modèle normal indépendant avec paramètres connus, quelle est la fréquence des fausses alarmes au-delà de ±3σ ?**

<details><summary>Correction</summary>

La probabilité par point vaut environ 0,0027. La longueur moyenne avant signal est donc 1/0,0027 ≈ 370 points. Sur 100 points, le risque d’au moins un signal est 1−0,9973¹⁰⁰ ≈ 23,7 %. Des règles de séries additionnelles changent cette fréquence. Fige les règles et enquête avant de régler le procédé.

</details>

## C03 · Carte I-MR : observations individuelles

#### Identifier la bonne paire sur une carte I-MR

*CSSC · Green · CSSC ch. 24, p. 396–399 · NIST/SEMATECH §6.3.2.2*

Sur la carte I, chaque point correspond à une observation. Sur la carte MR, la première étendue existe à la deuxième date. Pour une étendue de longueur deux, MRᵢ = valeur absolue de la différence entre les observations i et i − 1. Le rang du point indique donc la fin de la paire. Ne trie jamais les mesures par grandeur avant de calculer les différences.

Dans le tableau du manuel, il y a 22 valeurs quotidiennes et 21 écarts absolus totalisant 43. MR̄ = 43 ÷ 21 ≈ 2,048. La limite haute des étendues vaut 3,267 × 43 ÷ 21 ≈ 6,69. Les positions 15, 16 et 17 valent 24, 16 et 15. Le saut de 8 se produit entre 15 et 16, contrairement à la phrase p. 398. La paire suivante donne seulement 1. Le graphique porte sur des jours. La référence au mois dans le texte ne change pas cette unité.

**Une différence brusque sur la carte MR révèle-t-elle laquelle des deux mesures est erronée ?**

<details><summary>Correction</summary>

Non. L’écart absolu perd même le sens du changement. Reviens aux deux valeurs et au contexte. Compare reports de saisie, exposition et jours ouvrés. Ici, les ventes sont des comptages. Si les opportunités varient, examine un taux ou un modèle de comptage avant d’interpréter cette carte comme un modèle fiable.

</details>

#### Construire une carte individuelle sans perdre la chronologie

Utilise une carte I-MR quand une seule mesure continue comparable est disponible à chaque instant. Conserve l’ordre. L’étendue mobile est la valeur absolue de l’écart entre deux voisins. Pour des observations normales indépendantes et une étendue de deux, estime σ en divisant la moyenne des étendues par 1,128. Les limites individuelles se placent à la moyenne plus ou moins trois fois cette estimation.

Sur 10, 12, 11, 13, les étendues valent 2, 1, 2. La moyenne est 11,5 et l’étendue moyenne vaut 5/3 ≈ 1,667. σ estimé ≈ 1,478. Les limites individuelles illustratives sont 7,07 et 15,93. Pour la carte des étendues, la borne basse vaut zéro et la haute 3,267 × 5/3 ≈ 5,45. Quatre mesures servent à apprendre le calcul, pas à établir une référence opérationnelle.

*CSSC ch. 24 · ASQ Green VI.A.3*

**Quel effet produit un tri croissant ?**

<details><summary>Correction</summary>

Les étendues deviennent 1, 1 et 1. La dispersion locale estimée diminue artificiellement. Restaurer l’ordre d’acquisition et examiner une éventuelle autocorrélation.

</details>

**Mesures individuelles**

Place chaque mesure dans l’ordre et calcule les étendues mobiles. Le lissage ou une autocorrélation marquée peuvent fausser l’estimation de la variation à court terme.

5.2.2 / VI.A

Utilise Individuals–Moving Range lorsque les données continues sont recueillies une par une, dans un ordre pertinent, sans sous-groupe rationnel. Calcule moyenne x̄, puis MRi=|xi−xi−1| pour paires successives et moyenne MR̄. Pour étendue mobile de deux, estimation σwithin=MR̄/1,128 ; limites I=x̄±3×MR̄/1,128, soit environ x̄±2,66MR̄. Carte MR : CL=MR̄, LCL=0, UCL=3,267MR̄ (constantes pour n=2). Vérifie les deux cartes, stabilité et contexte.

Les observations autocorrélées ou les intervalles irréguliers peuvent perturber l'interprétation. Si plusieurs données sont prises sous mêmes conditions, une carte à sous-groupes peut mieux distinguer variation interne et temporelle. Ne force pas une limite I à zéro sans justification statistique ; pour variables physiquement bornées et très asymétriques, un autre modèle peut être adapté.

Construis d'abord des limites de référence sur une période représentative, investigue les signaux, puis utilise des limites fixes pour suivre le processus. Un changement durable et validé peut justifier une nouvelle baseline.

**Exemple** · Valeurs 10,12,11,13,12 : x̄=11,6 ; MR=2,1,2,1 ; MR̄=1,5. Limites I≈7,61 et 15,59 ; UCL MR≈4,90. Cinq points sont seulement un exemple de calcul, insuffisants pour une baseline robuste.

**x̄=20 et MR̄=2. Limites I approximatives ?**

<details><summary>Correction</summary>

20±2,66×2 = [14,68;25,32]. UCL MR=6,534.

</details>

**Mesures successives 10, 12, 11, 15, 12. Construis une carte I-MR illustrative.**

<details><summary>Correction</summary>

Moyenne 12. Étendues mobiles absolues 2, 1, 4, 3 de moyenne 2,5. Pour des paires, σ estimé = 2,5/1,128 ≈ 2,216. Limites individuelles 12 ± 6,65. Limite haute MR ≈ 3,267×2,5 = 8,17 et basse zéro. Cinq points illustrent le calcul mais donnent une base fragile. Vérifie autocorrélation et stabilité sur une période représentative.

</details>

## C04 · Cartes Xbar-R et Xbar-S : sous-groupes rationnels

#### Refaire la carte horaire X̄-R et lire le premier signal

*CSSC · Green · CSSC ch. 24, p. 389–396 · NIST/SEMATECH §6.3.2.1*

La feuille du manuel contient dix heures et cinq observations par heure. Saisis une colonne heure et une colonne valeur. Chaque groupe doit contenir les cinq observations prévues. Si une mesure manque, découper mécaniquement la colonne par blocs de cinq mélangerait deux heures. La première heure donne (14 + 12 + 15 + 11 + 10) ÷ 5 = 12,4 et une étendue de 15 − 10 = 5. À la deuxième heure, la moyenne vaut 72 ÷ 5 = 14,4 et l’étendue vaut 25 − 9 = 16.

Les 50 lectures totalisent 609, donc X̄̄ = 609 ÷ 50 = 12,18. Les dix étendues totalisent 63, donc R̄ = 6,3. Pour n = 5, les coefficients arrondis donnent des limites R de 0 et 2,114 × 6,3 ≈ 13,32. La dispersion de la deuxième heure dépasse cette borne. Les limites des moyennes valent provisoirement 12,18 ± 0,577 × 6,3, environ 8,545 et 15,815. Un logiciel utilisant des constantes plus précises peut différer au dernier chiffre.

**Peut-on clore l’enquête puisque 14,4 est à l’intérieur des limites X̄ ?**

<details><summary>Correction</summary>

Non. Une valeur élevée et une valeur faible peuvent se compenser sur la moyenne. Vérifie la saisie, le moment exact des relevés et les changements de charge avant d’accepter la stabilité de la dispersion. Si les mêmes appels restent dans plusieurs relevés, vérifie la dépendance. Pour apprendre la méthode avec une grandeur continue, remplace les dénombrements par des durées observées sur des demandes indépendantes.

</details>

#### Recalculer la feuille X̄ et choisir une estimation de référence

*CSSC · Green · CSSC ch. 18, pp. 249–255 · NIST/SEMATECH §6.3.2.1*

La feuille du manuel contient quatorze valeurs déjà présentées comme des moyennes. Reproduis le tracé pour apprendre à construire les séries. Dans Excel en anglais, entre les valeurs dans A2:A15. Calcule en J2 la moyenne =AVERAGE(A2:A15) et en J3 l’écart-type d’échantillon =STDEV.S(A2:A15). Leur somme initiale de 358,9 donne 358,9/14 ≈ 25,6357. Pour l’écart-type, additionne les écarts au carré, divise par 14 − 1 puis prends la racine. Tu obtiens environ 2,1150.

En B2, référence le centre avec =$J$2. En C2 et D2, utilise =$J$2-3*$J$3 et =$J$2+3*$J$3. Les références absolues restent fixes pendant la recopie. Les limites de cet exercice sont 19,2907 et 31,9807. Ajoute quatre colonnes avec ±1 et ±2 à la place de ±3. Insère une courbe chronologique, conserve les marqueurs sur les seules moyennes et vérifie que les repères horizontaux restent visibles.

Cette reproduction calcule la dispersion globale entre moyennes. Un changement de niveau peut l’élargir. Pour piloter un procédé, vérifie les sous-groupes rationnels, puis la dispersion interne sur R ou S et les limites correspondantes. Une série de moyennes sans les données internes ne permet pas de retrouver directement R̄. Si la taille des groupes varie, une même dispersion théorique des moyennes peut devenir inadéquate.

**Sous quel repère tombe la moyenne de 21,4 ? Déclenche-t-elle seule la règle du point au-delà de trois écarts-types ?**

<details><summary>Correction</summary>

Le repère à −2 est 25,6357 − 2 × 2,1150 ≈ 21,4057. La valeur de 21,4 est juste en dessous mais reste supérieure à 19,2907. Aucun signal par la seule règle des trois écarts-types. Ne modifie pas les règles après avoir vu les points.

</details>

#### Quelle dispersion doit alimenter une carte X̄ ?

*CSSC v2, ch. 18, pp. 249–255 et ch. 24, pp. 382–396 · NIST §6.3.2.1*

La feuille de calcul du chapitre 18 illustre des limites à partir de la dispersion d’une colonne. Avant de la reproduire, identifie ce que contient chaque cellule. Si chaque ligne est une moyenne, la dispersion de cette série peut intégrer les changements entre périodes. Si chaque ligne est une lecture individuelle, sa dispersion n’est pas celle d’une moyenne de plusieurs pièces.

Supposons un procédé stable de moyenne 100 et d’écart-type individuel connu 6. Pour neuf pièces indépendantes par groupe, l’écart-type de la moyenne est 6/√9 = 2. Les limites théoriques à trois écarts-types des moyennes valent 94 et 106. Utiliser 6 directement donnerait 82 et 118 et pourrait masquer une dérive. Si la colonne contient déjà des moyennes, ne divise pas une deuxième fois son écart-type par √9.

En pratique, définir les sous-groupes puis estimer la variation interne par R ou S avec les facteurs adaptés. Vérifier la dispersion avant les moyennes, garder les limites de référence pour la surveillance et tracer séparément les spécifications si nécessaire.

**Une moyenne à 108 et neuf pièces conformes aux tolérances justifient-elles une investigation ?**

<details><summary>Correction</summary>

Oui sous les hypothèses données, car 108 dépasse 106. Un signal sur la moyenne du groupe peut précéder les non-conformités individuelles.

</details>

#### Choisir ce que la variation interne doit représenter

Un sous-groupe rationnel rassemble des unités produites dans des conditions assez proches pour représenter la variation de court terme. Les changements recherchés doivent pouvoir apparaître entre les sous-groupes. Si on mélange toutes les équipes dans chaque groupe, on augmente la dispersion interne et on risque de masquer un décalage d’équipe.

Pour une carte X̄-R de taille constante, calcule moyenne et étendue de chaque ligne. Les moyennes générales X̿ et R̄ viennent des colonnes correspondantes. Vérifie R avant d’interpréter X̄. À n = 5, A₂ = 0,577, D₃ = 0 et D₄ = 2,114. Si X̿ = 30 et R̄ = 4, la carte des moyennes va de 30 − 2,308 à 30 + 2,308. La carte R va de 0 à 8,456.

Dans un tableur, chaque ligne contient cinq mesures dans B à F. En G calcule MOYENNE(B2:F2), en H la différence MAX(B2:F2)−MIN(B2:F2). Place les limites calculées à partir de la période de référence dans des cellules fixes, puis reproduis-les sur chaque ligne. Trace moyennes et limites dans l’ordre des prélèvements. En X̄-S emploie les écarts-types et les constantes propres à cette carte.

*CSSC ch. 18 et 24 · ASQ Green VI.A.3*

**Une moyenne à 32,5 est-elle signalée ici ?**

<details><summary>Correction</summary>

Oui, 32,5 dépasse 32,308. Vérifie le sous-groupe et la carte de dispersion avant d’interpréter le signal. Une limite de contrôle ne donne aucune spécification client.

</details>

**Moyenne et dispersion intragroupe**

Examine la dispersion avant les moyennes. La variabilité interne fournit l’échelle de référence pour détecter les décalages entre groupes. Utilise les constantes correspondant à la taille et à la statistique.

5.2.3,7 / VI.A

Un sous-groupe rationnel regroupe des mesures réalisées sous conditions proches afin que sa variation interne estime les causes communes de court terme. L'ordre des sous-groupes doit révéler les changements temporels. Pour Xbar-R, calcule moyenne et étendue de chaque sous-groupe, puis moyenne des moyennes X̄̄ et moyenne des étendues R̄. Limites Xbar = X̄̄±A2R̄ ; limites R = D3R̄ et D4R̄. Les constantes dépendent de la taille n ; pour n=5, A2=0,577, D3=0, D4=2,114. Contrôle la dispersion avant d'interpréter le centre.

Xbar-S utilise les écarts-types des sous-groupes, souvent préférable avec des sous-groupes plus grands. Limites Xbar = X̄̄±A3S̄ ; carte S : B3S̄ à B4S̄. Consulte les constantes correspondant à n ; ne mélange pas celles d'une carte avec une autre. Pour tailles variables, utilise les méthodes/limites adaptées.

Un point sur Xbar représente une moyenne de sous-groupe, non une unité individuelle. Les spécifications individuelles ne doivent pas être comparées directement à la largeur de la carte des moyennes.

Application X̄-S. Pour des sous-groupes de dix, utilise A₃ = 0,975, B₃ = 0,284 et B₄ = 1,716. Si s̄ = 2 et la moyenne générale 30, S va de 0,568 à 3,432. X̄ va de 28,05 à 31,95. Un sous-groupe de moyenne 30 et s = 4 signale donc une dispersion anormale malgré son centrage parfait.

Carte X̄-R sans logiciel spécialisé. Place cinq lectures par ligne dans A:E. En F2, calcule =AVERAGE(A2:E2). En G2, calcule =MAX(A2:E2)-MIN(A2:E2). Recopie par sous-groupe chronologique. Les moyennes des colonnes F et G donnent X̄̄ et R̄ si les tailles sont constantes. Construis sur des colonnes séparées les limites calculées avec les constantes du sous-groupe de cinq. Trace d’abord la carte R puis la carte des moyennes en conservant l’ordre temporel. N’utilise pas les limites de spécification comme limites de contrôle.

**Exemple** · n=5, X̄̄=100, R̄=4 : limites Xbar 97,692 et 102,308 ; limites R 0 et 8,456.

**n=5, X̄̄=40 et R̄=2. Limites Xbar et R ?**

<details><summary>Correction</summary>

[38,846;41,154] ; R [0;4,228].

</details>

**Sous-groupes de cinq, moyenne générale 50, étendue moyenne 4. Utilise A₂ = 0,577, D₃ = 0, D₄ = 2,114.**

<details><summary>Correction</summary>

Carte R de 0 à 8,456. Vérifie sa stabilité avant d’interpréter les moyennes. Carte X̄ de 47,692 à 52,308. Une moyenne de 52,5 signale une variation même si toutes les pièces satisfont leur spécification. Pour X̄-S, remplace R̄ par s̄ et utilise A₃, B₃ et B₄ adaptés à n.

</details>

## C05 · Cartes attributs p, np, c et u

#### Une carte pour les unités et une autre pour les défauts

*CSSC · Green · CSSC ch. 24, p. 386–389 et 399–413 · NIST/SEMATECH §§6.3.3.1–2*

Une carte p rapporte les unités défaillantes au total examiné. Une carte np trace leur nombre. La mention de pourcentage p. 387 contredit l’axe et la définition de np. À taille constante, multiplie la proportion par n pour retrouver ce nombre. Sur vingt groupes de cent impressions, le manuel donne 43 cartes non conformes. La proportion globale vaut 43 ÷ 2 000 = 0,0215. Sa limite supérieure approchée est 0,0215 + 3√(0,0215 × 0,9785 ÷ 100) ≈ 0,0650. Les groupes 11, 13 et 19, avec 7, 9 et 7 unités non conformes, dépassent cette limite. À seulement 2,15 unités attendues par groupe, vérifie la discrétisation et le risque d’alerte avec le modèle binomial.

Pour les pelotes p. 408–409, dix longueurs identiques sont examinées chaque jour. Les 296 défauts sur 21 jours donnent c̄ = 296 ÷ 21 ≈ 14,095 défauts par lot. Les limites de Poisson approchées c̄ ± 3√c̄ donnent 2,83 et 25,36. Les jours 2, 12 et 21 ont respectivement 2, 26 et 27 défauts. Recherche aussi l’origine de la valeur basse. On ignore comment les défauts sont répartis entre les pelotes. Le total ne suffit donc pas à établir combien dépassent le seuil individuel.

**Au centre d’appels, 115 appels ont livré 26 erreurs et 9 appels non conformes à une exigence particulière. Que tracer quand le nombre écouté varie ?**

<details><summary>Correction</summary>

Pour toutes les erreurs, ū = 26 ÷ 115 ≈ 0,226 erreur par appel. Pour le critère binaire, p̄ = 9 ÷ 115 ≈ 7,83 %. Chaque équipe reçoit des limites selon son propre effectif. Un appel comportant trois erreurs peut compter trois fois au numérateur de u mais une seule fois dans p s’il enfreint le critère. La présence de quatre groupes au-dessus de 10 % dans les cinq derniers relevés mérite une revue métier même sans point hors limites.

</details>

#### Choisir la carte à partir du dénominateur

Une commande non conforme est comptée une seule fois dans une carte p ou np, même avec trois erreurs. Une carte c ou u compte les trois erreurs. Choisis np pour le nombre d’unités non conformes à effectif fixe et p pour leur proportion. Choisis c pour un nombre d’événements à exposition fixe et u pour le taux par unité d’exposition.

Pour une carte u, calcule ū = total des défauts / exposition totale. Sous un modèle de Poisson indépendant à taux stable, l’écart-type du taux pour une exposition n vaut √(ū/n). Avec 40 défauts en 200 ordres, ū = 0,20. Pour 20 ordres, limite haute = 0,20 + 3√(0,20/20) = 0,50. Pour 80 ordres elle devient 0,35. Tronque la limite basse à zéro. Vérifie la surdispersion et les petits effectifs avant d’utiliser l’approximation.

Dans un logiciel, choisis explicitement le nombre de défauts et la colonne d’exposition. Vérifie la première ligne et une ligne de taille différente à la main. Ne saisis pas un taux déjà divisé dans le champ des comptages. Identifie les tests de signaux activés avant de comparer deux sorties.

*CSSC ch. 24 · ASQ Green VI.A.3*

**Huit erreurs dans cinq dossiers sur 40. Que tracer ?**

<details><summary>Correction</summary>

La proportion de dossiers touchés vaut 5/40 = 0,125 pour p. Le taux d’erreurs vaut 8/40 = 0,20 pour u, si chaque dossier est une exposition comparable.

</details>

**Défauts par unité exposée**

Additionne les erreurs et divise par l’exposition totale. Les limites se resserrent pour les journées chargées. Si les erreurs sont groupées par opérateur, contrôle la surdispersion avant interprétation.

5.2.4–6 / VI.A

Choisis la carte selon ce que tu comptes. p : proportion d'unités non conformes, taille n constante ou variable. CL=p̄=total non conformes/total unités ; limites à chaque lot p̄±3√[p̄(1−p̄)/ni], bornées à 0 et 1. np : nombre d'unités non conformes pour n fixe, CL=np̄, limites np̄±3√[np̄(1−p̄)] bornées à 0 et n. Les cartes p et np reposent sur un modèle binomial sous hypothèses.

c : nombre de défauts avec opportunité ou exposition constante ; CL=c̄, limites c̄±3√c̄, LCL≥0. u : défauts par unité/exposition variable ; ū=total défauts/total exposition, limites ū±3√(ū/ni), LCL≥0. c/u supposent un modèle de type Poisson ; surdispersion, dépendance ou opportunités non comparables exigent investigation et éventuellement une autre méthode.

Une unité peut contenir plusieurs défauts ; p/np et c/u ne surveillent pas le même résultat. À faibles comptes, les limites normales approximatives peuvent être peu adaptées ; envisager limites exactes ou méthodes alternatives.

Quatre cartes en chiffres. Pour 100 unités par lot et p̄ = 0,04, la carte np a pour centre 4 et pour écart-type √3,84. Pour un nombre de défauts de Poisson par surface fixe de moyenne 9, la carte c va de 0 à 18. Si la surface varie et que 45 défauts sont observés sur 15 m², ū = 3 par m². Pour 12 m², la carte u donne 3 ± 3√(3/12), soit [1,5 ; 4,5]. Une surface de 12 m² avec 48 défauts donne 4 par m², à l’intérieur des limites.

**Exemple** · p̄=0,10, n=100 : écart-type de p≈0,03, limites 0,01 et 0,19. Un lot de 20% signale selon cette règle, même si les spécifications sont différentes.

**ū=0,2 défaut/unité, n=50 : limites 3σ approximatives ?**

<details><summary>Correction</summary>

SE=√(0,2/50)=0,06325 ; LCL≈0,0103 ; UCL≈0,3897.

</details>

**Deux lots présentent 2 unités défectueuses sur 50 puis 12 sur 150. Calcule le centre p et les limites hautes.**

<details><summary>Correction</summary>

p̄ = 14/200 = 0,07. La moyenne simple des pourcentages donnerait à tort 6 %. La limite haute vaut p̄ + 3√[p̄(1−p̄)/n], soit environ 17,83 % et 13,25 %. Borne les limites à [0,1]. Avec de petits effectifs attendus, contrôle l’approximation binomiale par des limites exactes. Pour plusieurs défauts par unité et exposition variable, choisis u.

</details>

## C06 · CUSUM, EWMA et choix d'une carte

#### Choisir et paramétrer la carte avant de voir les signaux

*CSSC · Green · CSSC ch. 24, p. 382–395 et 413–414 · Minitab, Data considerations for Xbar-R chart et Using tests for special causes in control charts*

Pars de ce qu’une ligne représente. Si tu mesures en minutes une durée isolée par période, considère I-MR. Si tu prends plusieurs durées proches dans chaque période sous conditions comparables, suis la moyenne et la dispersion par X̄-R ou X̄-S. Pour un résultat binaire par ordre, suis la proportion p ou le nombre np à effectif fixe. Si un ordre peut produire plusieurs écarts, considère c à exposition constante ou u par unité d’exposition. Compter les appels en attente, comme dans le manuel, fournit des entiers. Avant de les traiter comme des mesures continues, examine leur distribution et leur dépendance temporelle.

Dans l’interface Minitab du manuel, ouvre Stat, Control Charts, puis Variables for Subgroups pour Xbar-R ou Xbar-S, Variables for Individuals pour I-MR, ou Attribute Charts pour p. Pour les mesures en colonne, sélectionne les valeurs dans leur ordre d’acquisition et indique la taille ou l’identifiant du sous-groupe. Pour p, saisis les effectifs non conformes et le nombre examiné à chaque date. Avant de valider, vérifie les lignes manquantes, l’unité et les changements de régime. Les libellés de menus peuvent varier selon la version.

Dans Options puis Tests, le livre propose de tout activer pour l’exercice. En production, choisis et consigne les règles selon le risque à détecter. Plus de règles peuvent entraîner davantage de fausses alertes. Archive les paramètres avec la période de référence. Identifie les causes spéciales documentées avant de figer les limites pour le suivi. L’absence de rouge sur dix points ne valide pas à elle seule une référence.

**Un atelier prend huit mesures comparables par lot et s’inquiète aussi d’un faible déplacement persistant. Comment lever l’ambiguïté des pages 383–384 au seuil de huit ?**

<details><summary>Correction</summary>

Les inégalités strictes du texte laissent huit de côté. Minitab conseille X̄-R jusqu’à huit et X̄-S dès neuf. Ce choix dépend de la procédure utilisée. Après validation de la dispersion, envisage une EWMA qui conserve une mémoire décroissante ou une CUSUM qui accumule les écarts à une référence. Si les écarts entre lots dominent, examine séparément la variation dans chaque lot et celle des moyennes successives avec I-MR-R/S.

</details>

#### Lire les trois graphiques I-MR-R/S et distinguer EWMA

*CSSC v2, ch. 24, pp. 413–414 · Minitab I-MR-R/S · NIST §6.3.2.4*

Pour des lots présentant une variation naturelle entre lots et à l’intérieur de chaque lot, une carte I-MR-R/S permet d’examiner les deux niveaux. La partie I représente les moyennes successives des lots. MR représente les écarts absolus entre moyennes consécutives. R ou S suit la dispersion interne par lot. Une carte I-MR ordinaire appliquée aux observations isolées ne sépare pas ces sources.

Trois lots donnent (9,10,11), (12,13,14), (9,10,11). Les moyennes sont 10, 13, 10 et les étendues mobiles des moyennes sont 3 et 3. Les étendues internes sont toutes égales à 2. La dispersion interne est identique dans cet exemple alors que le centre change. Trois lots ne suffisent pas à établir des limites fiables.

La description de l’EWMA page 414 risque de la faire confondre avec I-MR. L’EWMA trace une statistique lissée récursive. Avec Z₀ = 10, λ = 0,2 et les moyennes ci-dessus, les valeurs successives sont 10, 10,6 et 10,48. On conserve une mémoire du lot précédent même après le retour de la moyenne à 10.

**Dans quelle situation l’étendue interne pourrait-elle se dégrader sans déplacer la moyenne ?**

<details><summary>Correction</summary>

Remplacer le deuxième lot par (5,10,15) donne une moyenne de 10 et une étendue de 10. La carte des centres seule masquerait ce changement. Contrôler simultanément les deux dimensions.

</details>

#### Calibrer la mémoire d’une carte de contrôle

Une carte de Shewhart se concentre sur le point courant. Une CUSUM additionne les écarts persistants par rapport à une valeur de référence. Une EWMA donne un poids décroissant au passé. Commence par exprimer le déplacement utile en unités du procédé puis en écarts-types. Estime la dispersion sur un régime de référence défendable.

Pour une CUSUM supérieure visant un décalage d’un écart-type, une valeur de référence courante est la moitié de ce décalage. Si σ = 4 minutes, k = 2 minutes. Un point à trois minutes au-dessus de la cible augmente le cumul supérieur d’une minute. Construis symétriquement le cumul inférieur. Le seuil de décision h règle le compromis entre retard de détection et fausses alertes.

Pour EWMA, la part d’une observation vieille de j périodes vaut λ(1−λ)^j. Avec λ = 0,2, la dernière mesure pèse 0,20, la précédente 0,16 et la suivante dans le passé 0,128. Compare les longueurs moyennes de séquence avant alerte, ARL, sous stabilité puis pour plusieurs dérives. Un faible λ ne garantit pas une bonne détection de toute rupture.

*NIST §§6.3.2.3–4 · CSSC ch. 24*

**Pourquoi ne pas activer sans étude toutes les règles de signal du logiciel ?**

<details><summary>Correction</summary>

Chaque règle ajoute des occasions d’alerte et les règles peuvent dépendre les unes des autres. Calibrer l’ensemble, documenter sa réponse et examiner le coût des investigations.

</details>

**Pondération de l’historique**

À chaque observation, conserve une fraction de la valeur lissée précédente et ajoute la fraction complémentaire de la nouvelle mesure. Conçois les limites pour le paramètre de lissage choisi.

5.2.8–9 / VI.A

Les cartes Shewhart détectent bien certains changements brusques. CUSUM et EWMA sont utiles pour détecter de petits déplacements persistants. CUSUM accumule les écarts à une cible. Pour une version unilatérale standardisée, C+_t=max(0,C+_t−1+z_t−k), où k est une référence choisie ; signal si C+ dépasse h, le seuil défini. Une version inférieure suit les écarts négatifs. Le choix de k et h dépend du déplacement ciblé et du taux de fausses alertes.

EWMA calcule Zt=λXt+(1−λ)Zt−1, 0<λ≤1. Petit λ donne plus de mémoire ; λ=1 revient à la dernière observation. Pour observations indépendantes de variance σ², limites asymptotiques autour de μ0 : μ0±Lσ√[λ/(2−λ)] ; les limites initiales peuvent être plus étroites. Paramétrage et modèle doivent être adaptés.

Choisis I-MR pour données individuelles continues, Xbar-R/S pour sous-groupes continus, p/np pour unités non conformes, c/u pour défauts/exposition, CUSUM/EWMA pour petits shifts si appropriés. Ne choisis pas simplement la carte qui montre le moins d'alarmes. Documente fréquence, règles et réaction.

**Exemple** · EWMA : Z précédent 10, nouvelle valeur 14, λ=0,2 ; Z=0,2×14+0,8×10=10,8.

**Z précédent 50, X=60, λ=0,3. Calcule Z.**

<details><summary>Correction</summary>

53. Le lissage retient une partie de l'information antérieure.

</details>

**Cible 10, observations 12 puis 11. Calcule EWMA avec λ = 0,2 et CUSUM supérieur en unités brutes avec k = 0,5.**

<details><summary>Correction</summary>

Initialise Z₀ = 10. Z₁ = 0,2×12 + 0,8×10 = 10,4 puis Z₂ = 10,52. Initialise C₀ = 0. Cₜ = max(0,C précédent + x−10−0,5), donc 1,5 puis 2. Compare à un seuil h conçu pour le décalage visé. Les limites EWMA dépendent de λ, du temps et de la variabilité. Les limites de la carte I ne conviennent pas directement.

</details>

#### EWMA au démarrage

Mesures indépendantes de moyenne cible 50 et d’écart-type connu 3. La moyenne mobile exponentielle Z démarre à 50 avec λ = 0,2. Pour 56 puis 54, compare Z₂ à la limite supérieure à trois écarts-types au deuxième point.

<details><summary>Solution et variante</summary>

Z₁ = 0,2 × 56 + 0,8 × 50 = 51,2. Z₂ = 0,2 × 54 + 0,8 × 51,2 = 51,76. La cible initiale étant fixe, les coefficients aléatoires sont 0,2 et 0,16. Variance = 9 × (0,2² + 0,16²) = 0,5904. Écart-type ≈ 0,7684. Limite haute ≈ 50 + 3 × 0,7684 = 52,31. Aucun franchissement à ce point. Vérifier aussi Z₁ contre sa propre limite 50 + 3 × 0,6 = 51,8.

À long terme, la somme géométrique donne σZ = σ√[λ/(2−λ)] = 3√(0,2/1,8) = 1, donc une limite haute de 53. Des données autocorrélées changent le calcul de variance. Ne pas remplacer une spécification client par cette limite.

[NIST · 6.3.2.4](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm)

</details>

#### CUSUM et dérive persistante

Temps cible μ₀ = 20 min. Valeur de référence k = 1 min. Commencer à C₀ = 0. Mesures successives 22, 19, 24, 23, 22. Déclencher dès que C dépasse strictement 5. Quand enquêter ?

<details><summary>Solution et variante</summary>

La somme cumulée supérieure suit Cₜ = max(0, C précédent + xₜ − μ₀ − k). Le seuil de contribution positive vaut 21. Les incréments sont +1, −2, +3, +2, +1. Les cumuls deviennent 1, max(0,−1) = 0, 3, 5, 6. Première alerte au point 5 selon la règle donnée. Chercher le changement avant le franchissement et examiner les événements depuis le dernier retour à zéro.

Avec une règle ≥ 5, le signal arriverait au quatrième point. Documenter la convention. Pour une dérive descendante, suivre une somme distincte. Calibrer k et le seuil selon l’écart visé, la dispersion et la fréquence de fausses alertes acceptable.

[NIST · 6.3.2.3](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc323.htm)

</details>

## C07 · Plan de contrôle, audits, transfert et bénéfices

#### Défendre une conclusion quand les analyses divergent

*CSSC · Green · CSSC ch. 25, p. 423 et 426–428 · B252 et B253*

Un Pareto des retours en atelier classe les motifs recensés. Pour un exemple fictif de 200 défauts, les trois premiers motifs regroupent 80, 50 et 35 occurrences. Le cumul vaut (80 + 50 + 35) ÷ 200 = 82,5 %. Le graphique oriente l’enquête. Il ne démontre ni les mécanismes causaux ni la gravité relative des effets. Si un motif rare a des conséquences importantes, explique pourquoi il fait aussi l’objet d’une décision.

Pour éviter un message trompeur, inscris les effectifs et le critère de sélection sur le graphique. Identifie les catégories par texte et par contraste, même lorsque la couleur disparaît. Retire les animations qui ne servent pas à comprendre un enchaînement. Garde une deuxième figure seulement si elle répond à une autre question utile, comme l’évolution du taux rapporté au volume traité.

Quand plusieurs tests divergent, reprends la question, l’unité analysée, l’indépendance, les exclusions et la distinction entre comparaison principale et explorations. Le vote majoritaire proposé p. 428 peut être trompeur. Trois analyses portant sur les mêmes données ne constituent pas trois réplications indépendantes. Rends accessibles les résultats contradictoires, fais vérifier le calcul et indique si une collecte complémentaire est nécessaire.

**La direction voudrait retirer une semaine défavorable pour annoncer une amélioration avant la réunion. Comment réagir ?**

<details><summary>Correction</summary>

Retrouve les conditions d’exclusion fixées au départ. Si la semaine fait partie du fonctionnement visé, conserve-la. Si une panne de collecte est prouvée, documente son effet et présente une analyse de sensibilité. Signale la limite dans le courriel comme dans la réunion. La date de présentation ne justifie ni de modifier le critère ni d’interrompre la collecte à un résultat favorable.

</details>

#### Faire correspondre le graphique à la question statistique

*CSSC · Green · CSSC ch. 25, p. 418–425 · NIST/SEMATECH §§1.3.3.7 et 1.3.5.3 · B250 et B251*

Le cas p. 419 compare le débit horaire de deux processus. Les 23 observations de chaque groupe donnent des moyennes affichées de 4,00 et 6,35 dossiers par heure. Dans le sens nouveau moins ancien, la différence vaut environ +2,35. Un logiciel configuré dans le sens opposé rapporte un signe négatif. Vérifie l’ordre des colonnes et le sens de l’hypothèse avant d’interpréter le signe.

Avec les écarts types affichés de 2,76 et 3,11, l’erreur type de la différence pour deux groupes indépendants vaut √(2,76²/23 + 3,11²/23) ≈ 0,867 dossier par heure. Dans le sens ancien moins nouveau, t ≈ −2,35/0,867 ≈ −2,71. Pour une hypothèse unilatérale décidée avant observation, le calcul de Welch donne p ≈ 0,005. Les statistiques arrondies expliquent le léger décalage avec la sortie du manuel. Vérifie indépendance, valeurs atypiques, comparabilité des demandes et conditions de travail. Un test sur le débit seul ne mesure ni les reprises ni la cause du changement.

Le trait central d’une boîte à moustaches usuelle indique la médiane. Le commentaire des pages 424–425 peut induire une confusion avec la moyenne. Pour une question sur les moyennes, indique leurs valeurs et l’incertitude associée. La boîte complète ce message en montrant la dispersion. Sur une diapositive, précise en titre la question, puis l’unité, le périmètre, la période et le sens avant/après. Fais relire le visuel sans explication orale et vérifie que les libellés restent lisibles sur petit écran.

**Le gain minimal utile est de 2 dossiers par heure. Le résultat p ≈ 0,005 prouve-t-il que ce seuil est dépassé ?**

<details><summary>Correction</summary>

Le test présenté compare l’écart à zéro. La borne inférieure unilatérale à 95 % du gain, obtenue en changeant le signe de la borne affichée p. 419, vaut environ 0,889. Elle est inférieure à 2. Le gain estimé dépasse le seuil, mais le doute subsiste. Présente cette limite avec le résultat et définis la suite de l’essai.

</details>

#### Préparer une revue qui débouche sur une décision

*CSSC · Green · CSSC ch. 25, p. 415–421 · B246 à B249*

Un comité doit décider s’il étend la saisie mobile des ordres de travail à un autre site. Commence par annoncer les options, la décision attendue et l’échéance. Relis le problème formulé en Define. Si l’objectif était de réduire les dossiers incomplets, la vitesse de saisie est une information complémentaire. Elle ne suffit pas à démontrer le gain recherché.

Deux équipes traitent respectivement 100 et 250 demandes. Douze puis quinze dossiers sont incomplets. Le nombre augmente de trois mais la proportion passe de 12/100 = 12 % à 15/250 = 6 %. L’écart est de six points, soit une baisse relative de (12 − 6)/12 = 50 %. Donne aussi la période, la définition d’incomplet et les règles de sélection. Si le nouveau site traite des demandes plus simples, l’écart brut ne permet pas de prédire l’effet du déploiement. Compare les mêmes familles et chiffre l’incertitude avant un engagement coûteux.

Pour la direction, relie l’effet aux ressources nécessaires, aux risques et à la condition d’arrêt. Pour l’équipe de terrain, montre sur un cas quelle étape change, comment corriger une erreur et qui contacter. La finance distingue le temps libéré d’une dépense réellement évitée. La conformité demande quelles preuves restent disponibles. Les utilisateurs peuvent confirmer si la baisse des reprises se traduit par une réponse plus exploitable. Conserve les mêmes chiffres et limite les informations sensibles aux personnes habilitées.

**Le sponsor dispose de deux minutes et l’analyste souhaite présenter chaque résultat. Que garder ?**

<details><summary>Correction</summary>

Commence par la demande de pilote sur un deuxième site. Montre les deux taux avec leurs effectifs, le risque de différence de clientèle et la mesure de contrôle prévue. Garde le protocole et les analyses détaillées en annexe. Toute limite susceptible de modifier la décision figure dès la présentation principale.

</details>

#### Green · Écrire et faire essayer le plan de contrôle

*CSSC · Green · CSSC v2, ch. 17, p. 225–227 et 231*

Le propriétaire de la préparation des pièces signe un plan identifié et daté. Inscris service, processus, rédacteur, version, responsable des mises à jour et lien vers la procédure applicable. À chaque étape sensible, liste le critère critique pour le client (CTQ), l’unité, le domaine acceptable, le moyen de mesure, les occasions contrôlées, le responsable, la fréquence et le lieu d’enregistrement.

Dans un magasin fictif, prévois un rapprochement entre référence commandée et référence scannée pour chaque ligne avant remise. Conserve dans le journal l’identifiant, l’heure, l’écart et la décision. Le magasinier isole une ligne en écart et fait rectifier la préparation. Un défaut de table de correspondance sort de sa délégation. Il signale les lignes concernées au responsable des données, qui identifie la période exposée. La remise reprend selon la décision autorisée après vérification sur un cas correct et un cas erroné. Une sonde automatisée exige aussi un contrôle de disponibilité. Un journal vide peut signaler une panne.

À la revue finale, demande au propriétaire d’exécuter le scénario sans assistance. Compare performance, stabilité et aptitude au besoin. Rapproche le résultat des gains annoncés, documente les écarts, les accès et les responsabilités de suivi, puis informe le sponsor des risques résiduels. La rétrospective donne la parole aux équipes de jour et de nuit. Reconnais les contributions, conserve ce qu’il faut répéter ou éviter et enregistre les propositions futures avant de les sélectionner.

**Le tableau de bord est vert depuis un mois, mais le registre des scans est vide depuis mardi. Quelle preuve exiger avant clôture ?**

<details><summary>Correction</summary>

Réconcilie les remises et les scans attendus par jour. Détermine le début de la perte de données et vérifie les opérations exposées. Fais tester au responsable la détection d’une interruption et la reprise de la consigne. La période sans données ne constitue pas un mois de conformité.

</details>

#### Quand plusieurs analyses racontent des histoires différentes

*CSSC v2, ch. 25, pp. 415–428 · NIST §7.4.7.3*

La page 428 suggère de privilégier en général la conclusion soutenue par le plus de tests après vérification. Pour décider, reviens d’abord à la question, aux hypothèses et au critère principal convenu. Plusieurs analyses du même jeu de données peuvent être fortement dépendantes. Une majorité ne constitue pas un niveau de preuve calibré.

Dix délais initiaux valent tous dix minutes. Après modification, neuf valent six minutes et un vaut trente minutes. La moyenne passe de 10 à (9 × 6 + 30)/10 = 8,4 minutes. La médiane passe de 10 à 6. Pourtant, la fraction au-delà de vingt minutes passe de zéro à 10 %. Si le service s’engage à limiter ces dépassements, la baisse de la moyenne ne suffit pas pour déployer. Ces dix cas illustrent un arbitrage, pas une preuve généralisable.

Présente les effectifs et les incertitudes. Identifie les analyses exploratoires et les règles prévues pour les comparaisons multiples. Pour cinq tests indépendants à 5 % sous cinq hypothèses nulles vraies, la probabilité d’au moins une fausse alerte vaut 1−0,95⁵ ≈ 22,62 %. Pour une famille de cinq comparaisons, Bonferroni peut borner ce risque à 5 % en affectant au plus 1 % à chacune.

**Trois analyses de temps moyen sont favorables, mais la contrainte prioritaire sur les retards est franchie. Que faire ?**

<details><summary>Correction</summary>

Vérifier le cas extrême et le périmètre, suspendre l’extension si la règle prévue le demande et étudier le mécanisme de retard. Présenter en parallèle le bénéfice typique et le risque de queue.

</details>

#### Présenter la preuve et remettre les clés au propriétaire

Structure le compte rendu autour de la décision demandée. Rappelle la population, la référence et la période. Montre le changement, sa taille, son incertitude et les contreparties. Une direction a besoin du coût et du risque résiduel. Le propriétaire du processus a besoin du plan de réaction. L’analyste doit pouvoir reproduire filtres, exclusions et hypothèses.

Un taux passe de 30/150 = 20 % à 18/150 = 12 %. Gain absolu = 8 points. Réduction relative = 8/20 = 40 %. Pour deux échantillons indépendants, l’erreur standard approximative de la différence vaut √[(0,20 × 0,80 + 0,12 × 0,88)/150] ≈ 0,0421. L’intervalle bilatéral approximatif à 95 % du gain va de 0,08 − 1,96 × 0,0421 à 0,08 + 1,96 × 0,0421, soit environ −0,25 à 16,25 points. Conserver la prudence sur l’effet réel et sa cause.

À la clôture, remettre standard versionné, responsables, échéances, contrôles, preuves de formation, bénéfices validés et limites. Programmer une revue ultérieure et assigner les actions ouvertes. Conserver les analyses défavorables pour éviter de sélectionner seulement les indicateurs flatteurs.

*CSSC ch. 17 et 25 · ASQ Green II.C.8*

**Peut-on annoncer 40 % d’économies budgétaires ?**

<details><summary>Correction</summary>

La variation porte sur un taux observé. Il faut relier défauts évités, coûts réellement supprimés, volume et coût de maintien. Présenter l’incertitude et la période de vérification.

</details>

**Maîtrise dans la durée**

Spécifie ce qui déclenche la réponse, qui protège les résultats affectés et quelle preuve autorise le retour au fonctionnement normal. Vérifie la capacité de réaction par un exercice.

5.3.1–3 / VI.B

La clôture d'un projet exige un transfert durable vers le process owner. Le plan de contrôle doit être utilisable au poste de travail : CTQ, définition, méthode, fréquence, seuil, preuve, propriétaire et réaction. Assure la disponibilité de ressources, accès et compétences. Le plan de réaction distingue containment, investigation, correction et autorisation de reprise. Les audits vérifient la conformité au processus et l'efficacité des contrôles ; les revues de management examinent résultats, ressources et décisions d'amélioration.

Compare la performance à la baseline sur une durée suffisante, avec les mêmes définitions, et surveille les garde-fous. Vérifie gains financiers avec la finance : volumes, coûts, économies réalisées, capacité libérée, dépenses de soutien et coût initial. Ne compte pas deux fois un bénéfice partagé. Documente risques résiduels, leçons apprises, actions ouvertes et période de revue.

Un contrôle stable ne signifie pas que le processus est parfait : de nouveaux objectifs peuvent déclencher PDCA ou un autre projet DMAIC. Préserve l'historique des versions et des limites statistiques.

Présenter les résultats à un comité. Commence par la décision demandée et son coût. Montre la population, la période et un graphique avec unités, référence et incertitude. Chiffre séparément effet observé, capacité libérée et économies confirmées. Expose le risque de généralisation et propose le prochain point de décision. En annexe, donne la règle de collecte et un calcul reproductible. Évite une échelle tronquée qui amplifierait visuellement une faible différence.

**Exemple** · Un projet réduit les reprises de 18% à 5%. L'owner reçoit un plan mensuel, seuil d'alerte, audit d'échantillon, liste de règles EAM et actions si un contrôle échoue.

**Crée un plan de contrôle pour les dossiers complets.**

<details><summary>Correction</summary>

CTQ=complétude première soumission ; mesure=nombre complet/total ; fréquence hebdomadaire ; source vérifiée ; owner ; seuil défini ; action de containment, analyse et correction ; audit mensuel et revue.

</details>

**Un contrôle coûte 12 000 € au départ et 500 € par mois. Il évite 1 500 € de pertes mensuelles. Construis le transfert.**

<details><summary>Correction</summary>

Le gain net mensuel vaut 1 000 €. Le délai de récupération simple est de douze mois, sans actualisation. Documente la caractéristique, la méthode, la fréquence, le responsable, le signal et la réaction. Fais exécuter une réaction simulée par le propriétaire du processus et vérifie les économies après transfert.

</details>

## C08 · Projet intégrateur : work orders et qualité des données

#### Défendre un projet DMAIC complet en revue

Le dépôt reçoit 500 ordres dont 75 exigent une reprise. La charte vise au plus 10 % à périmètre stable et sans délai supplémentaire. Measure doit définir la reprise, apparier les versions d’un même ordre et faire relire des dossiers à l’aveugle. Le taux de référence est 75/500 = 15 %.

Analyze compare les catégories et teste la piste d’une liste de pièces périmée. Improve pilote une version contrôlée avec une équipe comparable. Sur 400 nouveaux ordres, 36 exigent une reprise, soit 9 %. L’écart brut vaut six points. À volume comparable de 400, on attendait 60 reprises au taux initial, soit 24 de plus. À 15 minutes chacune, cela représente six heures potentielles. Control suit la carte p, le délai et les exceptions sur les périodes suivantes.

*CSSC ch. 13–17 et 25 · projet fictif*

**Le sponsor annonce six heures de salaires économisés et demande une clôture immédiate. Quelle réponse donner ?**

<details><summary>Correction</summary>

Vérifier le mix, l’incertitude, l’origine de la baisse et la tenue dans le temps. Les heures libérées constituent une capacité potentielle. Une réduction de paiement exige une preuve distincte. Organiser la revue de maintien et le transfert.

</details>

**Effet des données manquantes**

Garde la population admissible au dénominateur. Pour la borne basse compte les seuls retards certains, pour la haute ajoute les inconnus. La largeur de la plage indique ce que coûterait une conclusion prématurée.

5.3.2 / VI.B

Cas fictif : un service traite 800 ordres/mois. Au départ, 18% sont retournés au moins une fois ; délai médian 18 h ouvrées ; 90e percentile 52 h. CTQ : retour ≤7%, médiane ≤12 h et aucune dégradation de la conformité documentaire. Sponsor : responsable de service ; owner : responsable du processus. Define : charte, VOC, SIPOC, limites et indicateurs. Measure : vérifier doublons et horodatages, échantillon de concordance attribut et baseline par type d'ordre. Analyze : Pareto des motifs, stratification, tests appropriés, Gemba ; le champ identifiant et la validation ambiguë sont hypothèses, à confirmer.

Improve : pilote de champs conditionnels et validation d'identité sur environnement autorisé, tests exceptionnels, groupe comparable et formation. Sur 200 dossiers avant, 36 retournés ; 200 après, 12 retournés : 18% contre 6%. Réduction absolue 12 points, relative 66,7%. ppool=48/400=0,12 ; SE≈0,0325 ; z≈3,69, différence détectable sous hypothèses d'indépendance ; le design et le mix déterminent l'attribution.

Control : carte p avec période de référence stable, contrôle documentaire, propriétaire, réponse aux dérives, standard et revue des bénéfices. À 800 dossiers/mois, 96 retours potentiellement évités ; à 12 min chacun, 19,2 h/mois de capacité. Vérifie volume, coût et adoption avant de déclarer gain cash. Présente un dossier A3 ou DMAIC avec preuve, limites, décision et actions.

**Exemple** · Données entièrement inventées : ne pas utiliser comme résultats CERN. Une preuve professionnelle nécessite données autorisées, mesure avant/après et validation du sponsor.

**Le pilote atteint 6% de retours mais conformité documentaire passe de 99% à 96%. La cible est-elle atteinte ?**

<details><summary>Correction</summary>

Non dans son ensemble : la qualité de conformité se dégrade. Contenir, rechercher la cause, ajuster et revalider.

</details>

**Sur 200 ordres, 8 doublons sont retirés. Douze des dossiers restants n’ont pas de date et 18 des dossiers datés sont en retard. Encadre le taux réel.**

<details><summary>Correction</summary>

Il reste 192 dossiers distincts dont 180 évaluables. Taux observé parmi les datés 18/180 = 10 %. Si tous les inconnus sont à temps, le taux global vaut 18/192 = 9,38 %. Si tous sont en retard, il vaut 30/192 = 15,63 %. Affiche cette sensibilité et recherche la cause des dates absentes.

</details>

## C09 · Lean controls : Andon, Jidoka, Kanban et 5S durable

#### Green · Transformer un repère visuel en décision

*CSSC · Green · CSSC v2, ch. 17, p. 227*

Pars du geste réel. Dans une zone de préparation, un emplacement marqué montre où ranger la pièce, une fiche illustrée montre son orientation et un signal Andon signale la difficulté qui exige du renfort. Le tableau d’audit récapitule la fréquence des écarts. Chacun a sa fonction. Un afficheur mensuel ne remplace pas un signal destiné à empêcher la prochaine remise erronée.

Associe texte, symbole et couleur pour distinguer « en attente de vérification », « accepté » et « écart à traiter ». Affiche la référence à la procédure et sa version. Prévois le destinataire, le délai de réponse, le relais en cas d’absence, les opérations autorisées dans l’intervalle et la condition de retour à la normale. Observe un nouvel utilisateur dans un essai à blanc avant d’adopter la consigne.

**Un voyant s’éteint dès que le responsable accuse réception. Quel risque subsiste ?**

<details><summary>Correction</summary>

Les collègues peuvent confondre prise en charge et résolution. Conserve un état visible « en traitement » jusqu’au contrôle de la correction et à la décision de reprise. Mesure séparément le délai de réponse et le délai de résolution.

</details>

#### Relier le signal visuel à une action mesurable

Un Andon rend une anomalie visible et appelle une réponse. Le jidoka organise la détection et la maîtrise du flux pour éviter de transmettre un défaut. Le Kanban autorise un mouvement ou une production selon une règle de consommation. Le 5S stabilise les emplacements et rend les écarts visibles.

Une carte revient au magasin quand un bac est consommé. Si la référence attendue est absente, l’Andon signale l’écart au responsable. Les kits incomplets sont distingués du flux accepté. Mesurer le délai d’intervention, les signaux sans réponse et les contournements. Vérifier que les niveaux de bacs restent adaptés à la consommation et au délai fournisseur.

*CSSC ch. 5 et 17*

**Un opérateur crée des cartes supplémentaires pour éviter la rupture. Quel risque apparaît ?**

<details><summary>Correction</summary>

Le plafond d’encours devient fictif. Rechercher la cause de la pénurie, vérifier le retour des cartes et ajuster officiellement la boucle si les paramètres ont changé.

</details>

**Alerte visible**

Associe le signal à un destinataire et à un délai de réponse. Mesure séparément réception et résolution. La visibilité seule ne garantit ni correction ni prévention.

5.1.1–3 / VI.C

Andon rend visible un état anormal et déclenche une réponse : voyant, tableau ou signal numérique. Jidoka désigne le principe de détecter une anomalie et interrompre ou maîtriser le processus pour éviter de transmettre un défaut ; il exige une réaction humaine ou technique adaptée et autorisée. Un système visuel utile définit anomalie, responsable, délai, escalade et retour à l'état normal. Il ne suffit pas d'afficher des couleurs.

Le contrôle Kanban vérifie quantité, seuil, délai, déclencheur et exceptions. Surveille ruptures, excès de stock et changements de demande ; revois paramètres avec le propriétaire. Un contrôle 5S définit critères simples, fréquence, personne responsable et traitement des écarts. Un poka-yoke bloque ou signale les erreurs avant acceptation, avec gestion des exceptions.

Évalue le coût et bénéfice des contrôles : entretien, temps, charge et conséquences de fausses alertes ; privilégie des mesures fiables au plus près de la source. Une situation dangereuse se traite selon les règles de sécurité et d'escalade applicables, et non par un signal purement informatif.

**Exemple** · Un tableau EAM indique les dossiers bloqués pour preuve manquante. Chaque alerte possède une échéance, un owner et une procédure de résolution, avec escalade si risque critique.

**Conçois un Andon numérique pour un stock de pièces.**

<details><summary>Correction</summary>

Seuil défini, signal visible, responsable, délai de réponse, contrôle de la commande et règle d'exception pour pièces critiques.

</details>

**Un voyant rouge apparaît mais personne ne réagit pendant une heure. Distingue signal, décision et résolution.**

<details><summary>Correction</summary>

L’Andon rend l’anomalie visible. Le jidoka intègre la détection et la capacité d’interrompre le processus concerné lorsqu’une anomalie le justifie. Définis qui accuse réception, protège le flux, détermine le périmètre touché et autorise la reprise. Sépare les horodatages du signal, de la prise en charge et de la résolution.

</details>

## C10 · Carte médiane, documentation, formation et audits

#### Former au standard et auditer son application

Une procédure indique quand et par qui agir. Une instruction précise le geste ou la saisie. Un enregistrement prouve ce qui a été fait. Fige la version, les prérequis, les critères d’acceptation, les exceptions et le chemin d’escalade. Le formateur montre une exécution puis demande une démonstration autonome sur un cas normal et une exception.

Pour une carte médiane, trie les valeurs de chaque sous-groupe et prends la valeur centrale pour une taille impaire. Pour 8, 8, 9, 10, 30, la médiane vaut 9 et la moyenne 13. L’extrême influence moins la médiane mais l’étendue de 22 mérite examen. Employer les facteurs correspondant à la statistique médiane, à la taille et à l’estimateur de dispersion. Documenter les conventions du logiciel.

Un audit rapproche le critère, la preuve et l’écart. Constitue l’échantillon sur plusieurs shifts et remonte d’une anomalie à la décision prise. Confirme les causes, attribue une action et reviens constater son efficacité. Sépare la vérification d’exécution de la validation de la compétence.

*ASQ Green VI.A.3 et VI.B.3–4*

**Cent pour cent de présence en formation et trois erreurs identiques après changement. Quelle preuve demander ?**

<details><summary>Correction</summary>

Observe une exécution réelle, vérifie les versions des supports et teste une exception. La feuille de présence seule ne permet pas de trancher entre formation, interface et charge.

</details>

**Maîtrise documentaire**

Attribue un propriétaire et un numéro de version, valide la diffusion au poste puis retire les copies obsolètes. Vérifie ensuite l’exécution sur un cas concret et conserve la preuve de révision.

5.2.10 / VI.A–B

Une carte de médianes suit la médiane de sous-groupes plutôt que la moyenne. Elle peut être plus simple à construire manuellement et moins sensible à certaines valeurs extrêmes, mais les constantes et limites sont spécifiques au plan et à la taille du sous-groupe. Utilise des tables ou logiciels adaptés et une carte de dispersion associée ; ne réutilise pas les constantes Xbar-R sans justification. Choisis selon données, modèle et sensibilité recherchée.

Le document control garantit identification, version, approbation, diffusion, accès, retrait des versions obsolètes et conservation des preuves. Un plan de formation définit publics, objectifs de compétence, méthode, évaluation pratique, autorisation et recyclage lorsque requis. Les audits de première partie sont internes, de deuxième partie sont menés par une partie intéressée telle qu'un client sur un fournisseur, et de troisième partie par un organisme indépendant. L'audit évalue des preuves contre des critères ; il n'est pas simplement un contrôle de production.

Après un projet, PDCA permet de vérifier que le processus reste maîtrisé : planifier un objectif ou changement, réaliser, vérifier les résultats, agir pour standardiser ou corriger. Une nonconformité appelle correction, analyse proportionnée de cause, action corrective et vérification d'efficacité.

Construire une carte de médianes à partir d’un modèle simple. Pour trois observations indépendantes de même loi continue par groupe, la médiane dépasse un seuil avec probabilité 3q²(1−q)+q³, où q est la probabilité individuelle de dépassement. En effet, au moins deux valeurs sur trois doivent dépasser le seuil. Pour q = 0,02, cela donne 3×0,0004−2×0,000008 = 0,001184. Sous symétrie, les deux queues totalisent 0,002368. Cet exemple utilise un modèle de référence connu et une taille précise. Il ne remplace pas la table de constantes d’une carte estimée à partir des étendues.

**Exemple** · Une nouvelle instruction de saisie est mise en vigueur. L'owner vérifie que l'ancienne version n'est plus utilisée, que les équipes savent gérer les exceptions et que les données restent conformes.

**Classer audit interne de l'atelier, audit de fournisseur par son client et certification indépendante.**

<details><summary>Correction</summary>

Première, deuxième et troisième parties, respectivement.

</details>

**Trois sous-groupes donnent (1,3,20), (2,4,6), (3,5,7). Calcule les médianes et construis un contrôle documentaire.**

<details><summary>Correction</summary>

Les médianes valent 3, 4 et 5. Leur moyenne vaut 4. Les étendues valent 19, 4 et 4. La première médiane masque une dispersion atypique. Avec une méthode médiane–étendue, utilise le facteur spécifique à n et à la convention de centrage. Documente la table utilisée, sa version, le calcul et le test de compétence. Trois groupes ne permettent pas d’établir une base robuste.

</details>

## Atelier 1 — Construire une charte de projet EAM

Cas fictif : un service clôture 500 ordres par mois. 90 sont retournés pour informations manquantes ; le délai médian est 18 h ouvrées. Le responsable demande de supprimer des étapes pour accélérer. Les preuves techniques et la traçabilité restent obligatoires.

- Rédige un problem statement sans présumer la cause et un objectif SMART.
- Construis un SIPOC avec cinq à sept étapes et identifie trois VOC distinctes.
- Définis le CTQ principal, deux garde-fous, les exclusions, le sponsor et l'owner.
- Calcule le taux de retours de départ et le volume mensuel évité si la cible de 7% est atteinte.
- Prépare les livrables et critères du tollgate Define.

Le problème est un taux de retours de 90/500=18% sur la période définie, avec délai médian de 18 h ; aucun mécanisme n'est encore établi.

Cible proposée : ≤7% de retours et médiane ≤12 h à date approuvée, sans baisse de conformité documentaire ni détérioration de la disponibilité des équipements. À valider avec les parties prenantes.

SIPOC : fournisseurs = demandeurs, magasin, référent technique ; inputs = identifiant, besoin, pièces, règles ; process = demande → validation → préparation → exécution → vérification → clôture ; outputs = équipement disponible et dossier conforme ; clients = utilisateurs, responsable opérationnel, assurance.

À 500 dossiers et mix comparable, 35 retours au seuil de 7%, soit 55 évités. Ce volume n'est pas encore un gain réel.

Le sponsor valide la charte ; le process owner est responsable du résultat durable. Livrables : périmètre, CTQ, métriques, risques, ressources, plan de collecte. Ne pas supprimer un contrôle obligatoire.

## Atelier 2 — MSA attribut et données EAM

Deux évaluateurs examinent indépendamment 50 dossiers fictifs. A classe 40 conformes et 10 non conformes ; B classe 42 conformes et 8 non conformes. Ils sont d'accord sur 38 conformes et 6 non conformes. Un expert a établi un référentiel pour les dossiers critiques.

- Reconstitue la table 2×2 et calcule accord observé.
- Calcule accord attendu par hasard et kappa de Cohen.
- Explique pourquoi cet accord ne suffit pas à démontrer l'exactitude.
- Propose une étude répétée et une procédure de résolution des désaccords.

Les cellules sont A oui/B oui=38, A oui/B non=2, A non/B oui=4, A non/B non=6. Total=50.

Accord observé Po=(38+6)/50=0,88. Accord attendu Pe=(40/50×42/50)+(10/50×8/50)=0,704. Kappa=(0,88−0,704)/(1−0,704)=0,595 environ.

Le résultat dépend de la prévalence, de la qualité du référentiel et des cas sélectionnés. Les deux personnes peuvent se tromper de la même façon ; comparer au standard permet d'étudier faux positifs et faux négatifs.

Inclure des cas limites et critiques, ordre aléatoire, répétitions à distance, règle écrite et lecture aveugle ; calculer accords intra/inter et versus référence. Investiguer les désaccords, clarifier la définition, retester avant la baseline.

## Atelier 3 — Variance, stabilité et capabilité

Dans un exercice de mesure dimensionnelle fictif, LSL=9,5 mm, USL=10,5 mm, cible=10,0 mm. La moyenne estimée est 10,15 mm, σwithin=0,10 mm, σoverall=0,14 mm. Le système de mesure est à vérifier et l'ordre temporel est disponible.

- Calcule Cp, Cpk, Pp, Ppk et Cpm (utilise σoverall pour Cpm dans cet exercice).
- Explique le décentrage et la différence court/long terme.
- Précise les vérifications avant d'utiliser ces valeurs pour prévoir des défauts.
- Propose des actions sans modifier les spécifications.

Cp=1/(6×0,10)=1,667 ; Cpk=min(0,35/0,30 ; 0,65/0,30)=1,167.

Pp=1/(6×0,14)=1,190 ; Ppk=min(0,35/0,42 ; 0,65/0,42)=0,833.

Cpm=1/[6√(0,14²+0,15²)]≈0,812. Le décentrage pénalise le côté supérieur ; la dispersion globale excède la dispersion interne.

Vérifier étude MSA, limites réellement approuvées, indépendance ou sous-groupes rationnels, stabilité et distribution. En présence de cause spéciale, investiguer avant d'interpréter la capabilité comme prédictive.

Chercher le mécanisme de centrage et les variations entre groupes, tester une modification autorisée, confirmer la stabilité et recalculer sur la nouvelle période. Ne pas élargir les spécifications pour améliorer un indice.

## Atelier 4 — Choisir et interpréter un test statistique

Dix équipements fictifs sont mesurés avant/après un changement autorisé. Les différences après−avant sont −4, −2, −5, −1, −3, −2, −4, −3, −5, −1 minutes. Le gain minimal utile est 2 min. Le seuil alpha est 5%, bilatéral.

- Explique le choix du t apparié et calcule moyenne, s, SE et t.
- Construis un IC95% des différences avec t critique 2,262 (9 ddl).
- Conclue statistiquement et pratiquement.
- Indique deux limites du design.

L'unité est l'équipement ; chaque différence exploite l'appariement. Les dix différences ont moyenne −3. Les écarts à la moyenne sont −1,1,−2,2,0,1,−1,0,−2,2 ; somme carrés=20 ; s=√(20/9)=1,491.

SE=1,491/√10≈0,4714 ; t=−3/0,4714≈−6,364, ddl 9. |t|>2,262 donc rejet de H0 sous hypothèses.

IC95%=−3±2,262×0,4714≈[−4,07;−1,93]. La baisse moyenne estimée est 3 min. Le gain utile de 2 min est légèrement à l'intérieur de l'intervalle de gains : on ne peut pas affirmer au même niveau bilatéral que le gain dépasse toujours 2 min.

Petit échantillon, éventuelle variation de conditions, dépendance entre unités et absence de contrôle parallèle limitent généralisation et attribution. Vérifier la distribution des différences et les garde-fous.

## Atelier 5 — Comparer des proportions et examiner le mix

Avant : 36 retours sur 200 dossiers ; après : 12 sur 200, échantillons indépendants. La proportion de dossiers urgents est passée de 40% à 10% après la modification. Les urgences peuvent avoir plus de retours.

- Calcule taux, différence en points et réduction relative.
- Calcule z sous H0 avec proportion combinée.
- Explique pourquoi le test ne suffit pas à établir une cause.
- Conçois une analyse stratifiée ou un pilote mieux contrôlé.

Avant=18%, après=6%, baisse absolue=12 points ; relative=12/18=66,7%.

p combinée=48/400=0,12 ; SE=√(0,12×0,88×(1/200+1/200))≈0,03250 ; z=(0,18−0,06)/0,03250≈3,69. Sous hypothèses, différence statistiquement significative à 5%.

Le mix d'urgences a changé. Il peut expliquer une partie du gain, indépendamment de l'intervention. Le résultat brut ne prouve pas sa causalité.

Comparer dans chaque strate (urgent/non urgent), utiliser populations et définitions constantes et, selon design, modèle ajusté ou pilote avec groupe comparable. Vérifier qualité documentaire et délais.

## Atelier 6 — DOE factoriel 2² et décision

Sur un environnement de test non productif, deux paramètres autorisés de formulaire sont étudiés : A (liste contrôlée oui/non) et B (aide contextuelle oui/non). Deux répétitions indépendantes par combinaison. Temps moyen de traitement des quatre cellules : A−B−=20, A+B−=14, A−B+=18, A+B+=8 min.

- Calcule effets principaux A et B et interaction AB.
- Explique randomisation, réplication et blocage.
- Indique la combinaison de délai minimal et pourquoi elle n'est pas automatiquement la meilleure.
- Prépare les critères du pilote.

Effet A=(14+8)/2−(20+18)/2=−8 min. Effet B=(18+8)/2−(20+14)/2=−4 min. Effet AB=(20+8−14−18)/2=−2 min. Le modèle codé ±1 a coefficients effet/2.

La randomisation limite les effets d'ordre ; la réplication indépendante estime l'erreur ; le blocage peut isoler une nuisance telle que l'équipe. Les seules moyennes de cellules ne suffisent pas à calculer la variance résiduelle.

A+B+ donne 8 min, mais il faut vérifier le taux de dossiers corrects, les cas limites, la charge cognitive et la conformité. Un gain de temps seul n'est pas un succès.

Pilote autorisé, population représentative, mesures de référence, critères de délai et qualité, tests d'exception et rollback, validation du propriétaire et revue après stabilisation.

## Atelier 7 — Construire une carte p et un plan de réaction

Sur une période de référence fictive, 10 lots de 100 dossiers produisent au total 80 dossiers non conformes. Un nouveau lot de 100 comporte 18 non conformes. Suppose des observations binomiales indépendantes et une baseline stable pour l'exercice.

- Calcule ligne centrale, LCL et UCL à 3σ.
- Interprète le nouveau lot par rapport aux limites.
- Compare avec un seuil métier de 5%.
- Rédige le plan de réaction et explique quand recalculer les limites.

p̄=80/1000=0,08. SE=√(0,08×0,92/100)=0,02713. LCL=max(0,0,08−3×0,02713)=0 ; UCL≈0,1614.

18% >16,14% : signal de cause spéciale selon règle 3σ. Vérifier données, mix et événement, contenir les conséquences conformément aux règles applicables.

Le seuil de 5% est une exigence métier, non une limite de contrôle. Même la baseline à 8% n'atteint pas la cible. Une action sur les causes communes est nécessaire, en plus de l'investigation du signal.

Owner reçoit alerte, vérifie les cas, prend les mesures de maîtrise, investigue et trace actions. Ne recalculer les limites qu'après changement durable justifié et nouvelle baseline stable ; conserver historique.

## Atelier 8 — Soutenir les bénéfices et constituer un portfolio

Un pilote validé réduit le taux de reprise de 18% à 7% sur 800 dossiers/mois. Chaque reprise évitée représente 15 min ; coût complet conventionnel 60 CHF/h. Projet initial 9 000 CHF ; soutien annuel 2 000 CHF. Aucun poste n'est supprimé.

- Calcule reprises et heures annuelles potentiellement évitées, valeur équivalente et payback théorique.
- Distingue valeur de capacité, coûts évités et économies de trésorerie.
- Établis un control plan et un calendrier de revues.
- Prépare un dossier de projet anonymisé pour un entretien professionnel.

Reprises évitées =800×(0,18−0,07)=88/mois ; heures=88×0,25×12=264/an ; valeur équivalente=15 840 CHF/an. Net théorique=13 840 après soutien ; payback=9000/13840≈0,65 an si cette valeur est réalisable comme flux net.

Sans réduction de dépense réelle, ne pas annoncer 15 840 CHF d'économies cash. Montrer capacité libérée, réduction d'overtime/contrats seulement si prouvée, amélioration du délai et qualité.

Plan : taux de reprise hebdomadaire, preuve conforme mensuelle, charge et délai, propriétaires et seuils ; alerte et action ; audit de standard, suivi des bénéfices à 1,3,6 mois.

Portfolio : charte, SIPOC, données synthétiques ou autorisées, mesure, analyses, cause validée, pilote, résultats avec incertitude, garde-fous, contrôles et limites. Ne pas publier des données d'employeur sans autorisation.

## Formules

**DPU** · Défauts / unités

**DPMO** · Défauts / opportunités totales × 1 000 000

**FTY** · Unités bonnes du premier coup / unités entrantes

**RTY** · Produit des rendements conditionnels

**Takt** · Temps net / demande

**Little** · WIP = débit × lead time (stabilité moyenne)

**Moyenne** · Σxi/n

**Variance échantillon** · s² = Σ(xi−x̄)²/(n−1)

**SE moyenne** · s/√n

**IC moyenne** · x̄ ± tcrit × s/√n

**n (moyenne)** · ceil((zσ/E)²), approximation indépendante

**RPN** · S×O×D (échelles ordinales)

**GRR** · σGRR=√(σrepeat²+σreprod²+composantes pertinentes)

**Cp** · (USL−LSL)/(6σwithin)

**Cpk** · min[(USL−μ)/(3σwithin),(μ−LSL)/(3σwithin)]

**Pp/Ppk** · Mêmes formes que Cp/Cpk avec σoverall

**Cpm** · (USL−LSL)/(6√(σ²+(μ−T)²))

**t (1 échantillon)** · (x̄−μ0)/(s/√n), ddl n−1

**t Welch** · (x̄1−x̄2)/√(s1²/n1+s2²/n2)

**ANOVA** · F=(SSbetween/(k−1))/(SSwithin/(N−k))

**χ² indépendance** · Σ(O−E)²/E, E=ligne×colonne/N

**Régression** · Ŷ=b0+b1X ; résidu=Y−Ŷ

**DOE 2 niveaux** · 2^k essais par réplication complète

**OEE** · Disponibilité × performance × qualité

**Kanban simple** · ceil(D×L×(1+s)/C)

**I-MR** · I : x̄±2,66MR̄ ; MR : 0 à 3,267MR̄ (n=2)

**Xbar-R** · X̄̄±A2R̄ ; R : D3R̄ à D4R̄ (constantes selon n)

**p** · p̄±3√[p̄(1−p̄)/ni], borné [0,1]

**np** · np̄±3√[np̄(1−p̄)], borné [0,n]

**c** · c̄±3√c̄, LCL≥0

**u** · ū±3√(ū/ni), LCL≥0

**EWMA** · Zt=λXt+(1−λ)Zt−1

**Payback simple** · Investissement / gain net annuel constant

**PERT** · (a+4m+b)/6 ; variance ≈[(b−a)/6]²

**Weibull** · R(t) = exp[−(t/η)^β] avec η > 0 et β > 0

**OTIF** · Commandes ponctuelles ET complètes / commandes attendues

**Rappel** · VP / (VP + FN), si le dénominateur est positif

**Précision de classification** · VP / (VP + FP), si au moins une alerte

**MAE** · Σ|réel − prévu| / n

**RMSE** · √[Σ(réel − prévu)² / n]

**Xbar-S** · X̄̄ ± A₃s̄ et B₃s̄ à B₄s̄

**CUSUM supérieur** · Cₜ = max(0, Cₜ₋₁ + xₜ − cible − k). Signal selon seuil h prévu.

## Glossaire

**DMAIC** · Define, Measure, Analyze, Improve, Control.

**DMADV** · Define, Measure, Analyze, Design, Verify.

**VOC** · Voice of Customer : attentes des clients.

**VOB** · Voice of Business : besoins et contraintes de l'organisation.

**VOE** · Voice of Employee : besoins et retours du personnel.

**CTQ** · Critical to Quality : caractéristique mesurable critique pour la qualité.

**SIPOC** · Suppliers, Inputs, Process, Outputs, Customers.

**VSM** · Value Stream Mapping : carte des flux de valeur et d'information.

**Gemba** · Lieu où le travail est réellement effectué.

**Muda** · Gaspillage.

**Mura** · Irrégularité.

**Muri** · Surcharge.

**Kaizen** · Amélioration continue.

**5S** · Sort, Set in order, Shine, Standardize, Sustain.

**Takt time** · Temps net disponible divisé par demande.

**WIP** · Work in progress : unités en cours.

**COPQ** · Coût des défaillances internes et externes, selon convention.

**DPU** · Défauts par unité.

**DPMO** · Défauts par million d'opportunités.

**FTY** · Rendement au premier passage.

**RTY** · Produit des rendements conditionnels de toutes les étapes.

**MSA** · Measurement System Analysis.

**Bias** · Écart moyen entre mesure et référence.

**Repeatability** · Répétabilité sous conditions identiques.

**Reproducibility** · Variation entre opérateurs ou conditions définies.

**Gage R&R** · Étude de répétabilité et reproductibilité du système de mesure.

**Cp** · Potentiel de capabilité : tolérance / 6σwithin.

**Cpk** · Indice tenant compte du centrage et de σwithin.

**Pp** · Indice de performance utilisant σoverall.

**Ppk** · Indice de performance et centrage utilisant σoverall.

**Cpm** · Indice pénalisant écart à la cible et dispersion.

**FMEA** · Failure Modes and Effects Analysis.

**RPN** · Produit gravité × occurrence × détectabilité, échelles définies.

**Alpha** · Risque de type I.

**Beta** · Risque de type II pour un effet alternatif spécifié.

**Power** · Puissance statistique = 1−β.

**p-value** · Probabilité d'un résultat au moins aussi extrême sous H0 et le modèle.

**ANOVA** · Analyse de variance pour comparer des moyennes.

**Regression** · Modèle d'association ou prédiction d'une réponse selon des facteurs.

**R²** · Part de variance expliquée dans l'échantillon par le modèle.

**DOE** · Design of Experiments.

**Randomisation** · Ordre ou allocation aléatoire pour limiter les biais.

**Replication** · Essais sur unités expérimentales indépendantes.

**Interaction** · Effet d'un facteur dépendant du niveau d'un autre.

**Kanban** · Signal de flux tiré ou réapprovisionnement.

**Poka-yoke** · Prévention ou détection d'erreur.

**SMED** · Réduction du temps de changement de série.

**TPM** · Total Productive Maintenance.

**OEE** · Availability × performance × quality.

**SPC** · Statistical Process Control.

**UCL/LCL** · Limites statistiques supérieure/inférieure.

**USL/LSL** · Spécifications supérieure/inférieure.

**I-MR** · Carte d'individus et étendues mobiles.

**p chart** · Carte de proportion d'unités non conformes.

**u chart** · Carte de défauts par unité/exposition.

**CUSUM** · Cumulative sum : somme cumulée d'écarts.

**EWMA** · Exponentially weighted moving average.

**Andon** · Signal visuel d'anomalie et demande de réaction.

**Jidoka** · Détection et maîtrise de l'anomalie pour éviter la propagation du défaut.

**PDCA** · Plan, Do, Check, Act.

**RACI** · Responsible, Accountable, Consulted, Informed.

**Tollgate** · Revue de phase avec décision de poursuivre.

**Process owner** · Responsable durable du processus.

**Gemba walk** · Suis une demande complète en interrogeant la personne qui l’exécute. Note interruptions, recherches et exceptions. Une visite centrée sur la conformité individuelle incite à masquer les adaptations.

**Kano** · Compare la réaction à la présence et à l’absence d’une fonction. Un besoin de base évite surtout l’insatisfaction. Une fonction attractive peut devenir attendue avec le temps.

**Project charter** · Inscris le problème mesuré, le périmètre, la cible, les responsabilités et les limites du projet. Une solution inscrite trop tôt dans la charte biaise la recherche des causes.

**PDPC** · Décompose le plan, imagine les causes d’échec et prépare une réponse pour chaque branche critique. Vérifie ensuite la faisabilité et le propriétaire des parades.

**Critical path** · Calcule les dates au plus tôt en avançant puis au plus tard en reculant. Une marge nulle signale une activité critique sous les hypothèses du réseau et des ressources.

**Operational definition** · Définis unité, événement de départ, fin, exclusions et exceptions. Compare les classements indépendants sur un échantillon limite avant de généraliser la collecte.

**Histogram** · Regroupe les durées sur des intervalles et regarde si les pics persistent quand la largeur change. Une double population peut justifier une analyse par équipe avant tout calcul global.

**Interquartile range** · Soustrais le premier quartile au troisième selon une convention annoncée. Cette étendue résiste à quelques valeurs extrêmes mais elle ne mesure ni les délais les plus longs ni le niveau moyen.

**Normal probability plot** · Trie les observations et associe-les aux quantiles théoriques. Une courbure systématique mérite enquête. Une droite approximative ne démontre ni indépendance ni stabilité temporelle.

**Stratified sampling** · Divise la population en groupes disjoints et tire au hasard dans chacun. Pour recomposer le taux, utilise la proportion réelle de chaque groupe dans la population cible.

**Multi-Vari chart** · Conserve la hiérarchie des mesures et compare successivement dispersion interne, écarts entre pièces puis entre périodes. Un changement simultané de fournisseur et d’équipe reste un facteur de confusion.

**Standard error** · Pour des observations indépendantes de même variance, la variance de la moyenne est σ²/n. Sa racine est σ/√n. Remplace σ inconnu par s pour l’estimer.

**Hypergeometric model** · Conditionne le calcul au nombre connu de non-conformes. Le tirage sans remise modifie les probabilités successives. La binomiale à probabilité constante fournit seulement une approximation dans ce cas.

**Cause and effect diagram** · Inscris un effet précis en tête et classe les mécanismes envisagés. Fais préciser une observation qui pourrait contredire chaque hypothèse. La fréquence des avis ne mesure pas l’effet.

**Process FMEA** · Décris ce qui échoue, l’effet en aval et le mécanisme déclencheur. Distingue la réduction d’occurrence d’une meilleure détection. Réévalue les risques critiques après l’action.

**Linearity study** · Répète les mesures sur plusieurs références couvrant le domaine utile et examine le biais en fonction de la référence. Un simple décalage constant ne corrige pas une pente du biais.

**Crossed Gage R&R** · Croise pièces et opérateurs, masque les lectures précédentes et randomise l’ordre. Distingue la part de variance de la part d’écart-type. Une bonne précision ne garantit pas la justesse.

**Exact binomial upper bound** · Pour zéro événement, la probabilité vaut (1−p)ⁿ. Recherche le taux qui rend cette observation aussi rare que le risque α choisi. La borne reste positive même si la proportion observée est nulle.

**Fault tree** · Pars de l’événement sommet et construis les portes ET et OU. L’indépendance doit être justifiée avant de multiplier des probabilités. Une source commune impose un traitement spécifique.

**Power analysis** · Définis l’écart minimal utile, le risque de fausse alarme et la dispersion attendue. La puissance concerne un effet et un plan donnés. Elle ne s’interprète pas comme la probabilité que l’hypothèse soit vraie.

**McNemar test** · Compte les passages oui vers non et non vers oui. Sous égalité marginale, les deux directions sont équiprobables parmi les discordances. Utilise le calcul exact si elles sont rares.

**Welch t-test** · Additionne les variances estimées de chaque moyenne puis prends la racine. Divise l’écart de moyennes par cette erreur-type et utilise les degrés de liberté de Welch. Des mesures répétées changeraient le plan.

**One-way ANOVA** · Compare variation expliquée par les ateliers et variation résiduelle en tenant compte des degrés de liberté. Un rejet global appelle des contrastes planifiés ou des comparaisons ajustées.

**Friedman test** · Classe les traitements à l’intérieur de chaque bloc puis compare les sommes de rangs. Les blocs doivent être indépendants entre eux. Un test pour groupes indépendants perdrait la structure du plan.

**Pearson chi-square** · Sous indépendance, calcule chaque effectif attendu par total de ligne multiplié par total de colonne, divisé par le total général. Somme les écarts au carré divisés par les attendus. Inspecte ensuite les cellules influentes.

**Pearson correlation** · Standardise la covariance par les deux écarts-types. La corrélation change de signe si une échelle est inversée. Des points influents et des groupes mélangés peuvent transformer son interprétation.

**Independent confirmation** · Fige la prédiction, le plan et la règle de décision avant de collecter de nouvelles données. La répétition du même calcul sur le fichier ayant servi à sélectionner la piste ne fournit pas cette confirmation.

**Weighted selection matrix** · Ancre les niveaux de chaque échelle, écarte les options irréalisables, calcule les scores et fais varier les poids. Une faible variation qui change le gagnant rend la décision fragile.

**Simple linear regression** · La pente rapporte la covariation à la variation du prédicteur. Calcule la constante à partir des moyennes puis examine les résidus. Ne prolonge pas la droite au-delà du domaine observé sans justification.

**Multiple regression** · Précise les variables de référence et les interactions avant de lire les coefficients. Des prédicteurs presque redondants rendent les estimations instables. Un ajustement ne supprime pas les facteurs omis.

**Full factorial design** · Construis toutes les combinaisons de niveaux et randomise leur ordre dans les limites du plan. Réplique indépendamment pour estimer l’erreur. Des mesures répétées sur la même unité ne sont pas autant de répétitions indépendantes.

**Difference-in-differences** · Mesure les variations sur la même période et dans la même unité. Cherche les chocs spécifiques et les effets de diffusion vers le témoin. Les tendances parallèles avant traitement soutiennent une hypothèse sans la prouver.

**Discrete-event simulation** · Spécifie les règles d’arrivée et de traitement. Vérifie le modèle sur un cas simple puis compare les sorties à une période indépendante. Fais plusieurs répétitions pour mesurer l’incertitude.

**Common cause variation** · Compare la série chronologique à une base cohérente. Modifier un réglage après chaque écart ordinaire risque d’accroître la variation. Une amélioration durable nécessite souvent une modification du système.

**I-MR chart** · Place chaque mesure dans l’ordre et calcule les étendues mobiles. Le lissage ou une autocorrélation marquée peuvent fausser l’estimation de la variation à court terme.

**X-bar and S chart** · Examine la dispersion avant les moyennes. La variabilité interne fournit l’échelle de référence pour détecter les décalages entre groupes. Utilise les constantes correspondant à la taille et à la statistique.

**EWMA chart** · À chaque observation, conserve une fraction de la valeur lissée précédente et ajoute la fraction complémentaire de la nouvelle mesure. Conçois les limites pour le paramètre de lissage choisi.

**Control plan** · Spécifie ce qui déclenche la réponse, qui protège les résultats affectés et quelle preuve autorise le retour au fonctionnement normal. Vérifie la capacité de réaction par un exercice.

**Missing-data sensitivity** · Garde la population admissible au dénominateur. Pour la borne basse compte les seuls retards certains, pour la haute ajoute les inconnus. La largeur de la plage indique ce que coûterait une conclusion prématurée.

**Document control** · Attribue un propriétaire et un numéro de version, valide la diffusion au poste puis retire les copies obsolètes. Vérifie ensuite l’exécution sur un cas concret et conserve la preuve de révision.

**Business Process Reengineering** · Reconcevoir l’enchaînement global des activités quand l’architecture actuelle est elle-même le problème.

**Rappel du classifieur** · Prendre tous les cas positifs de référence au dénominateur, y compris les oublis, pour mesurer la détection.

**Taux OTIF** · Compter l’intersection des livraisons complètes et ponctuelles au niveau de la commande client.

**Démarche 8D** · Structurer le confinement, la vérification des causes et la validation d’actions permanentes en huit disciplines.

**Loi de Weibull** · Ajuster un paramètre de forme pour représenter des régimes de défaillance différents dans une même famille de durées.

**Loi binomiale négative** · Fixer le rang du succès recherché et laisser varier le nombre d’essais nécessaires pour l’atteindre.

**Khi-deux d’adéquation** · Confronter les comptes d’une variable aux probabilités fixées par une distribution de référence.

**Validation chronologique** · Entraîner exclusivement sur le passé puis évaluer sur une fenêtre ultérieure pour respecter la date de décision.

## Références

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


## Guide du manuel CSSC

- CSSC · Ch. 1 · p. 1 · Y+G · Principes et résultats → D01, M13, D08
- CSSC · Ch. 2 · p. 12 · Y+G · Origines, acteurs et fonctions → D13, D07
- CSSC · Ch. 3 · p. 23 · Y+G · Autres démarches qualité → D13, D01
- CSSC · Ch. 4 · p. 32 · Y+G (lecture p. 22) · IA et décision humaine → D14
- CSSC · Ch. 5 · p. 51 · Y+G · Flux et gaspillages → D02, D03, I02
- CSSC · Ch. 6 · p. 67 · Y+G · Statistiques, Pareto, VOC et rendement → M03, D09, D05, D08
- CSSC · Ch. 7 · p. 88 · Y+G · Problème et causes → D06, M06, D01
- CSSC · Ch. 8 · p. 97 · Y+G · Modélisation et responsabilités → D04, D07, M01
- CSSC · Ch. 9 · p. 114 · Y+G · Coûts et exigences → D05, D09
- CSSC · Ch. 10 · p. 127 · Y+G · Sélection et viabilité → D06
- CSSC · Ch. 11 · p. 141 · Y+G · Équipe, calendrier et budget → D07, D12, D06
- CSSC · Ch. 12 · p. 154 · Y+G · DMAIC et conception → D01
- CSSC · Ch. 13 · p. 166 · G · Charte et limites → D06, D07
- CSSC · Ch. 14 · p. 178 · G · Mesure, analyse des risques et référence → M01, M05, M07, M09, M02, M08, M11
- CSSC · Ch. 15 · p. 200 · G · Vérification causale → M06, A10, A01
- CSSC · Ch. 16 · p. 215 · G · Choix et essai → I01, I07, C07, D09
- CSSC · Ch. 17 · p. 224 · G · Transfert et pilotage → C01, C02, C07, M07, C09, M10
- CSSC · Ch. 18 · p. 232 · G · Graphiques et tableur → M02, C04
- CSSC · Ch. 19 · p. 260 · G · Normale et ajustement → M04, A13, M02
- CSSC · Ch. 20 · p. 289 · G · Corrélation et prédiction → A09, I04
- CSSC · Ch. 21 · p. 312 · G · Autres lois → M04, M14, M15
- CSSC · Ch. 22 · p. 343 · G · Inférence → A03, A04, A05, A06, A07, A08
- CSSC · Ch. 23 · p. 364 · G · Dimensionnement → M05, A03, A06
- CSSC · Ch. 24 · p. 382 · G · Cartes et signaux → C03, C04, C05, C06, C02
- CSSC · Ch. 25 · p. 415 · G · Communication des résultats → C07, I09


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
