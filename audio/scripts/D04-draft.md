# D04 — Processus, SIPOC, cartographie et VSM

**Statut : manuscrit préparatoire, aucun audio.** Ne pas afficher dans le catalogue comme épisode publié. Ce texte constitue un support à valider avant synthèse. Ne pas modifier le cours écrit, ses exemples ni les QCM.

## Objectifs à maîtriser

À l'issue de ce module, l'apprenant sait délimiter un processus, construire et valider un SIPOC, distinguer événement, entrée, activité, décision, dépendance, ressource et sortie, choisir une cartographie adaptée, mesurer le délai de traversée, le temps actif et le temps créant la valeur, et appliquer la loi de Little aux moyennes d'un système stable dans un périmètre défini. Couverture prévue : B092–B104 et B108–B116, sans déclarer cette couverture audio acquise avant publication.

## Introduction — Du gaspillage au processus

Dans le module précédent, tu as appris à reconnaître les pertes : l'attente, les reprises, les déplacements, les stocks, entre autres. Maintenant, nous allons apprendre à suivre une demande du début jusqu'à la fin. Imagine que tu demandes une pièce de rechange. Quelqu'un la valide, quelqu'un d'autre la prépare, un technicien l'utilise, puis une confirmation est envoyée. À quel moment commence le processus et où se termine-t-il ? Nous allons faire trois choses : comprendre comment décrire ce chemin, apprendre à construire des cartes, puis calculer les délais et l'encours. Tu n'as pas besoin de voir un dessin pour comprendre les principes. Lorsque tu seras à l'arrêt, tu pourras les reproduire sur une feuille. Les exemples sont fictifs. Si tu conduis, contente-toi d'écouter et reporte tout exercice écrit et toute interaction avec ton téléphone à un moment sûr.

## Partie 1 — Comprendre et délimiter le processus

### 1 · Une transformation, pas un département

Imagine une boulangerie. Elle reçoit de la farine, de l'eau et une commande. Elle prépare puis cuit le pain. Elle remet le pain à son client. Ce chemin est un processus : des éléments entrent, une suite d'activités les transforme ou les utilise pour produire un résultat, et ce résultat est destiné à quelqu'un. Dans un service, un processus peut transformer de l'information, par exemple une demande de maintenance qui devient un ordre de travail autorisé. Le processus n'est pas forcément le département. Il peut traverser plusieurs équipes. Le résultat, pas l'organigramme, guide notre description.

### 2 · Commencer par le résultat

Dans un atelier fictif, le résultat pourrait être un appareil déclaré techniquement conforme. Il pourrait aussi être l'appareil effectivement remis à l'utilisateur. Ce ne sont pas les mêmes frontières. Si le technicien termine son contrôle lundi mais que l'utilisateur reçoit l'appareil mercredi, la différence de deux jours disparaît du premier calcul et reste dans le second. Demande à qui sert la sortie, quelles exigences elle doit satisfaire et quel événement prouve qu'elle a été obtenue. Il ne faut pas changer ces frontières après avoir vu les résultats.

### 3 · Préciser le début, la fin et les exclusions

Dire « de la demande à la fin de la maintenance » semble clair, mais plusieurs personnes pourraient interpréter ces mots différemment. Choisissons une définition observable : le début correspond à l'enregistrement d'une demande approuvée ; la fin correspond à la remise de la pièce avec confirmation dans le système. Les demandes annulées et celles qui ne disposent pas encore d'une autorisation forment des catégories à suivre séparément si elles sont hors de notre périmètre. Note le type de demandes, les lieux, les équipes et les horaires inclus. Vérifie que cette définition représente vraiment le besoin du client. L'objectif n'est pas de sélectionner les dossiers les plus faciles pour améliorer artificiellement un chiffre.

### 4 · Les quatre niveaux de description

Le premier niveau décrit la séquence réelle : que se passe-t-il, et dans quel ordre ? Le deuxième ajoute les durées, notamment le travail actif et l'attente. Le troisième précise les dépendances : quel résultat faut-il obtenir avant de commencer l'étape suivante ? Le quatrième ajoute les moyens et les responsabilités : qui agit, avec quelle compétence, quel accès et quel équipement ? Ces niveaux construisent progressivement la compréhension. Une jolie carte qui ne montre pas les dépendances peut pourtant conduire à une estimation de délai erronée. Ajouter les ressources révèle, par exemple, qu'un terminal partagé impose une file.

### 5 · Événement, tâche, décision

Écoute cette petite histoire. Une demande approuvée arrive au magasin. C'est l'événement qui déclenche le traitement dans notre périmètre. Le magasinier vérifie la référence et la quantité : c'est une tâche. Il demande ensuite si le stock disponible est suffisant : c'est une décision qui a plusieurs issues possibles. S'il est suffisant, le prélèvement peut commencer. Sinon, une exception ou une demande de réapprovisionnement est créée. L'élément réel qui traverse le processus peut être une pièce ou un dossier. Les flèches d'une carte montrent les relations entre ces événements et ces actions, et non une simple liste de sujets.

### 6 · Exercice : un parcours qui revient en arrière

Imagine qu'une fiche de maintenance soit incomplète. Le planificateur la reçoit, la contrôle, puis la retourne au demandeur si un renseignement manque. Après correction, la fiche revient au planificateur. Reconnais-tu le début, l'activité, la décision et la boucle ? Prends quelques secondes pour répondre lorsque tu peux le faire sans distraction. La réception déclenche le traitement, le contrôle est une activité, la question « les renseignements requis sont-ils complets ? » est la décision. Le retour, puis la nouvelle réception, forment une boucle. La sortie peut être une demande acceptée ou un avis motivé, selon la frontière fixée. Une carte ne doit pas oublier ce parcours exceptionnel, même si la procédure nominale est très simple.

### 7 · Le temps d'une tâche et le temps subi par le client

Si une demande attend neuf minutes puis subit deux contrôles de quatre et sept minutes, suivis d'une remise de deux minutes, quel est le délai ? Avant de calculer, nous devons connaître les dépendances. Les deux contrôles pourraient avoir lieu simultanément si deux personnes et les moyens nécessaires sont disponibles. La remise attend les deux résultats. L'attente initiale dure neuf minutes. Le contrôle le plus long dure sept minutes. Ajoute ensuite deux minutes pour la remise. Neuf plus sept plus deux font dix-huit minutes. La charge de travail active de ces trois tâches est treize minutes-personnes, si chacune sollicite une personne pendant toute sa durée. Ce n'est pas le délai de traversée.

### 8 · Quand les ressources changent le résultat

Reprenons les mêmes activités, mais imaginons que les deux contrôles exigent le même terminal, et qu'aucune partie ne puisse se dérouler en parallèle. Ils doivent être réalisés l'un après l'autre. Le délai devient neuf minutes d'attente, plus quatre, plus sept, plus deux. Le résultat est vingt-deux minutes. La charge active reste treize minutes-personnes dans les mêmes conditions. Une différence de quatre minutes peut provenir de la disponibilité des moyens, sans nouvelle tâche. Lorsqu'une activité représente un risque ou une exigence de conformité, ne supprime pas le contrôle pour gagner du temps. Évalue si les moyens, l'ordre ou l'information peuvent être améliorés tout en conservant la fonction de vérification.

### 9 · Une carte est une hypothèse à vérifier

Tu as peut-être déjà vu une procédure parfaitement ordonnée alors que, dans la vraie vie, les opérateurs doivent rechercher une référence, demander une autorisation supplémentaire ou attendre un accès. Une carte de l'état réel doit montrer ces variantes significatives. Ne dessine pas seulement ce que ton logiciel prévoit. Suis plusieurs dossiers, vérifie les horodatages et discute avec les personnes qui exécutent et reçoivent le travail. Les exceptions peuvent être rares, mais longues ou critiques. Si ton processus est complexe, commence par une carte générale, puis agrandis la partie qui pose problème. Le prochain outil va t'aider à définir précisément ce cadre.

## Partie 2 — Construire un SIPOC et choisir la bonne carte

### 1 · SIPOC en cinq questions

Le mot SIPOC se compose des initiales de cinq termes anglais. Suppliers : fournisseurs. Inputs : entrées. Process : processus. Outputs : sorties. Customers : clients. Retenons cinq questions : qui fournit, quoi, comment cela est transformé, qu'est-ce qui sort, et pour qui ? Cet outil donne une vue d'ensemble des interfaces du processus. Il ne décrit pas nécessairement chaque décision ou chaque minute. Tu l'utilises tôt dans un projet pour vérifier que l'équipe travaille sur le même flux.

### 2 · Dans quel ordre construire le SIPOC ?

Les colonnes se lisent de gauche à droite, du fournisseur au client. Mais pour le construire, je commence souvent par nommer le processus et tracer quelques étapes majeures. Puis je demande quelles sorties sont attendues et par quels clients. Ensuite je remonte aux entrées et à leurs fournisseurs. Par exemple, réceptionner, diagnostiquer, réparer, contrôler et remettre sont cinq grandes étapes. Tu n'as pas besoin de décrire chaque vis retirée lors du diagnostic. Le niveau de détail doit correspondre à la décision à prendre. Une autre équipe ou un autre processus peut être à la fois fournisseur et client.

### 3 · Exercice complet : un bon de sortie de magasin

Imaginons une demande de retrait de pièce. Le fournisseur interne est l'équipe qui transmet la demande autorisée, et le référentiel article peut fournir la référence correcte. Les entrées sont la référence, la quantité, le bon approuvé et, si nécessaire, la pièce. Le processus vérifie la demande, vérifie la disponibilité, prélève, confirme la remise et met à jour le stock. Les sorties sont la pièce remise et une confirmation fiable, ou une exception motivée. Les clients sont le technicien, le planificateur et le gestionnaire du stock. Vérifie que chacun peut utiliser sa sortie et que les entrées sont effectivement accessibles. Ne confonds pas le fournisseur de l'information avec le client qui en reçoit le résultat.

### 4 · Les moyens facilitateurs

Le scanner, le réseau, le terminal ou les droits applicatifs ne sont pas forcément des entrées transformées. Ils permettent au processus de fonctionner. Le manuel distingue ces moyens facilitateurs, appelés en anglais enablers. On peut les noter séparément. Si le scanner transmet réellement un message de mouvement, il intervient aussi comme fournisseur du message dans le sous-processus de traitement de cette information. La classification dépend de la frontière, pas du nom de l'objet. Ce qui compte est de rendre visible la dépendance. Si le réseau est indisponible, la confirmation électronique peut attendre, même si la pièce est déjà disponible.

### 5 · SIPOC d'un processus numérique

Prenons un cas fictif inspiré d'un EAM. Un moteur de planification reçoit une date, un identifiant d'actif et une règle de maintenance. L'arrivée de la date déclenche le traitement. Le système vérifie les critères puis crée un ordre de travail ou une exception à examiner. La sortie utile n'est pas seulement une ligne en base de données : elle doit être exploitable par la planification. Le référentiel et l'équipe responsable de la règle fournissent les données. Le planificateur et le gestionnaire des exceptions consomment les sorties. Les autorisations, l'horloge et l'interface sont des moyens. Valide les deux branches avec les personnes concernées ; n'imagine pas qu'une automatisation supprime toutes les exceptions.

### 6 · De la carte générale au logigramme

Le SIPOC délimite. Le logigramme, ou flowchart, raconte une séquence plus fine. Imagine des rectangles représentant les activités, des losanges pour les décisions, puis des flèches signalant ce qui suit. Si le dossier est incomplet, une flèche peut revenir vers l'étape de correction. Préfère des verbes précis : contrôler la référence, autoriser le prélèvement, confirmer la remise. Les symptômes importants, comme une seconde validation ou un retour d'information, doivent être visibles. Tu peux examiner un chemin nominal et différentes exceptions, sans prétendre qu'une seule carte représente chaque possibilité.

### 7 · La carte par couloirs

Une carte en couloirs, ou swimlane, répartit les activités selon les personnes, les services ou les systèmes responsables. Le passage d'un couloir à l'autre montre une transmission. Par exemple, l'utilisateur transmet sa demande au planificateur, qui la transmet au magasin. Le magasin confirme la remise, puis la planification met à jour l'ordre. Cela rend les interfaces et les responsabilités plus visibles. Une transmission n'est pas automatiquement un gaspillage : elle peut être indispensable à la séparation des responsabilités. Pose plutôt la question : sommes-nous certains que l'information complète arrive à la bonne personne au bon moment ?

### 8 · VSM : matière, information et temps

La Value Stream Map, ou cartographie de la chaîne de valeur, ajoute particulièrement la vision des flux de matière ou de dossiers et des informations qui déclenchent leur mouvement. Elle peut montrer le volume qui attend, les temps de traitement, les délais de file, les disponibilités et les signaux de réapprovisionnement. Chaque type de carte sert donc une question différente. Si tu veux savoir dans quelle équipe un dossier est bloqué, la carte par couloirs est utile. Si tu veux étudier l'accumulation totale, les signaux de flux tiré et le délai de bout en bout, la VSM devient plus pertinente. On peut combiner les outils sans dupliquer tous les détails.

### 9 · Atelier collectif et validation

Construis cette carte avec les personnes qui connaissent le travail : celles qui fournissent les données, exécutent le processus, supportent ses outils et utilisent le résultat. Demande-leur de décrire un dossier réel, puis un dossier ayant suivi une exception. Compare les parcours aux traces disponibles. Par exemple, le journal informatique indique que le dossier a été validé à huit heures, mais l'équipe de préparation ne reçoit le signal qu'à dix heures. Cette différence est une hypothèse d'attente à vérifier. Valide la carte actuelle avec le propriétaire du processus et les destinataires. Ne présente pas une carte future comme le résultat d'une observation : le prochain volet expliquera comment la chiffrer et tester les améliorations.

## Partie 3 — Mesurer et améliorer le flux

### 1 · Trois durées différentes

Il existe trois notions à ne pas confondre. Le délai de traversée est le temps écoulé de la frontière de début à celle de fin. Le temps actif, ou touch time, correspond aux périodes durant lesquelles le dossier ou la pièce est effectivement traité, selon une convention définie. Le temps à valeur ajoutée est la partie que tu classes comme créatrice de la valeur définie pour le bénéficiaire. Un contrôle réglementaire peut rester nécessaire sans être classé comme transformation à valeur ajoutée selon la convention choisie. Note aussi si tu travailles en temps calendaire ou en heures ouvrées. Le même périmètre doit être utilisé avant et après le projet.

### 2 · Calcul guidé : cent vingt minutes

Un dossier attend quatre-vingt-dix minutes, reçoit six minutes de traitement à valeur ajoutée, attend encore vingt minutes, puis subit quatre minutes de contrôle nécessaire. Toutes ces activités sont successives. Le délai total est quatre-vingt-dix plus six, plus vingt, plus quatre. Cela fait cent vingt minutes, soit deux heures. Le temps actif est six plus quatre, donc dix minutes. Le traitement classé à valeur ajoutée représente six minutes. Le reste comprend cent dix minutes d'attente et quatre minutes de contrôle nécessaire. La différence entre dix minutes actives et six minutes à valeur ajoutée est importante.

### 3 · Process Cycle Efficiency

Le ratio d'efficacité de cycle, souvent appelé PCE, mesure la part du délai total classée à valeur ajoutée. Divise le temps à valeur ajoutée par le délai de traversée, dans les mêmes unités, puis multiplie par cent pour obtenir un pourcentage. Six divisé par cent vingt, c'est zéro virgule zéro cinq. Multiplions par cent : cinq pour cent. Si nous mesurons la part du temps actif, dix divisé par cent vingt puis multiplié par cent donne environ huit virgule trente-trois pour cent. Les deux indicateurs ne répondent pas à la même question. N'appelle pas huit virgule trente-trois pour cent « PCE » si la valeur ajoutée est définie comme les six minutes de traitement.

### 4 · Exercice : ne pas se tromper de dénominateur

Une intervention prend quarante-cinq minutes actives et le délai total est de quinze heures ouvrées. Quel pourcentage du temps est actif ? Réfléchis un instant. Quinze heures, multipliées par soixante, représentent neuf cents minutes. Quarante-cinq divisé par neuf cents vaut zéro virgule zéro cinq, puis multiplié par cent donne cinq pour cent. Peut-on dire que la PCE est forcément cinq pour cent ? Non. Nous ne savons pas quelle part des quarante-cinq minutes est classée à valeur ajoutée. Annoncer précisément la nature du numérateur évite de confondre deux ratios différents.

### 5 · Tester une amélioration locale

Un autre dossier comprend quinze minutes de diagnostic, vingt-cinq de réparation, dix de contrôle et deux cent cinquante d'attente. Le total est trois cents minutes. Supposons que seule la réparation soit classée créatrice de valeur dans cette convention. La PCE est alors vingt-cinq divisé par trois cents, multiplié par cent : environ huit virgule trente-trois pour cent. On améliore la réparation et sa durée passe de vingt-cinq à vingt minutes, sans changer les autres durées. Le traitement de réparation est vingt pour cent plus court, car cinq divisé par vingt-cinq vaut zéro virgule deux. Le délai total diminue de trois cents à deux cent quatre-vingt-quinze minutes. Le gain de délai global est cinq divisé par trois cents, soit environ un virgule soixante-sept pour cent. Une amélioration locale n'a pas forcément le même impact sur le client. Si la durée de réparation baisse grâce à une méthode réellement meilleure, regarde aussi conformité, sécurité et retours.

### 6 · Comprendre la loi de Little

Nous voulons maintenant relier l'encours, le débit et le délai moyen. Dans un système stable en moyenne, observé suffisamment longtemps avec un périmètre et une population cohérents, la loi de Little relie ces trois quantités. L'encours moyen est égal au débit moyen multiplié par le délai moyen de traversée. Imagine une file de dossiers au magasin : si les dossiers restent longtemps ou s'ils passent en grand nombre chaque jour, il peut y avoir beaucoup de dossiers présents en moyenne. Cette identité concerne des moyennes du même flux. Elle ne prédit pas le temps exact de chaque dossier.

### 7 · Calculer un délai à partir de l'encours

Le système contient en moyenne soixante dossiers en cours, y compris ceux en traitement. Chaque jour ouvré, en moyenne douze dossiers sortent du même système. Le délai moyen s'obtient en divisant soixante dossiers par douze dossiers par jour. Les unités « dossiers » s'annulent ; il reste des jours. Soixante divisé par douze vaut cinq. Le délai moyen estimé est de cinq jours ouvrés, sous les hypothèses que nous avons annoncées. Ce chiffre n'est ni une garantie de délai individuel ni une preuve que la situation restera stable. Si les dossiers s'accumulent fortement, si les entrées et les sorties ne s'équilibrent pas à long terme ou si les périmètres diffèrent, il faut vérifier les conditions avant d'appliquer ce calcul.

### 8 · Exercice : quel encours correspond à la cible ?

Imaginons que le débit reste à douze dossiers terminés par jour et que le délai moyen cible soit de trois jours. Quel encours moyen correspondrait à ces chiffres si le système reste stable ? Réfléchis. Il faut multiplier le débit, douze dossiers par jour, par le délai de trois jours. Douze fois trois égale trente-six dossiers. Ce résultat donne une relation entre cible de délai et encours moyen ; retirer vingt-quatre dossiers de la file sans traiter leur besoin ne constitue pas une amélioration. Il faut réduire les blocages, mieux gérer les lancements et préserver le débit et la qualité. Si le débit baisse également, l'effet réel sur le délai n'est pas garanti.

### 9 · État futur et mini-projet de certification

Imagine que tu veuilles améliorer les délais de livraison de consommables. Définis la population et les frontières, réalise un SIPOC, observe au Gemba les parcours nominal et exceptionnel, puis choisis une carte adaptée. Mesure les délais avec la même unité, le débit, les encours, les erreurs, les contrôles requis et les variations entre équipes. Formule une hypothèse d'amélioration de la file principale : meilleure disponibilité de l'information, standard de saisie, limitation des lancements ou meilleure coordination. Dessine l'état futur et teste-le sur un périmètre autorisé. Compare ensuite des données représentatives, non une seule journée exceptionnellement favorable. Le but du DMAIC n'est pas de produire une carte parfaite, mais de prendre une décision appuyée par des faits.

### 10 · Synthèse

Un processus transforme ou exploite des entrées pour produire des sorties destinées à des clients. Le SIPOC délimite les interfaces. Le logigramme détaille les décisions, le couloir précise les responsabilités, et la VSM rend visibles les flux et les attentes. Le délai total, le temps actif et la valeur ajoutée sont distincts. La PCE utilise la valeur ajoutée au numérateur et le délai total au dénominateur. La loi de Little relie trois moyennes à condition de conserver les mêmes frontières et des conditions compatibles. Ces outils aident à poser les bonnes questions, et ne remplacent ni les données fiables, ni la validation de la sécurité.

## Révision active — Exercices et corrigés

**Exercice 1.** Une demande validée arrive, est contrôlée, puis si elle est incomplète repart à son auteur. Quelles sont les quatre notions à reconnaître ? Réponse après une courte pause : événement d'arrivée, activité de contrôle, décision de complétude, boucle de correction. Le dossier et ses données sont des entrées.

**Exercice 2.** Un formulaire est généré à partir d'un ordre approuvé et transmis au demandeur. Quel est le SIPOC ? Fournisseur : équipe validant l'ordre. Entrées : données approuvées et destinataire. Processus : générer, adresser et transmettre. Sorties : document envoyé ou avis d'échec. Clients : demandeur et personne gestionnaire de l'exception. Le serveur est un moyen facilitateur, sauf s'il fournit lui-même une donnée dans le périmètre choisi.

**Exercice 3.** Trente minutes d'attente, huit minutes de traitement créant la valeur, deux minutes de vérification obligatoire et vingt minutes d'attente. Le délai total est trente plus huit plus deux plus vingt, soit soixante minutes. Le temps actif est dix minutes et la PCE vaut huit sur soixante fois cent, soit environ treize virgule trente-trois pour cent. La part active vaut dix sur soixante fois cent, soit environ seize virgule soixante-sept pour cent. La vérification demeure nécessaire.

**Exercice 4.** Un système stable contient en moyenne quarante-huit demandes. Il en termine seize par jour ouvré. Le délai moyen vaut quarante-huit divisé par seize, soit trois jours ouvrés. Ne confonds pas cette moyenne avec la limite maximale d'un dossier.

**Exercice 5.** Pourquoi faut-il observer le processus réel avant de dessiner l'état futur ? Parce que la procédure peut omettre les exceptions, reprises, attentes et contraintes. La carte réelle fixe la référence et l'état futur représente une hypothèse à tester. Réexplique maintenant à voix haute le SIPOC, la PCE et la loi de Little en donnant un exemple. Ensuite, lorsque tu peux utiliser le site en sécurité, réalise les exercices et les QCM D04.

## Contrôle scientifique du manuscrit (non prononcé)

- 9 + max(4, 7) + 2 = 18 min ; 4 + 7 + 2 = 13 min-personnes ; 9 + 4 + 7 + 2 = 22 min.
- 90 + 6 + 20 + 4 = 120 min ; temps actif 10 min ; PCE 6/120 = 5 % ; temps actif 10/120 ≈ 8,33 %.
- 15 × 60 = 900 min ; 45/900 = 5 %. PCE inconnue sans décomposition valeur ajoutée.
- 15 + 25 + 10 + 250 = 300 min ; 25/300 ≈ 8,33 %. 5/25 = 20 % ; 295 min après amélioration ; 5/300 ≈ 1,67 %.
- WIP moyen 60/12 = 5 jours ; cible 12 × 3 = 36 demandes ; 60 − 36 = 24 demandes.
- Révision : 30 + 8 + 2 + 20 = 60 min ; 8/60 ≈ 13,33 % ; 10/60 ≈ 16,67 % ; 48/16 = 3 jours.
- Priorités de contrôle : ne pas distinguer nécessaire et inutile sur le seul critère de durée ; ne pas assimiler cycle time à temps actif sans définition ; ne pas appliquer Little à un indicateur sur une période ou une population incompatible.

## Sources consultées

- The Council for Six Sigma Certification, *Six Sigma: A Complete Step-by-Step Guide*, Green Belt Certification Training Manual, édition 2026, ch. 8, p. 97–113, notamment p. 108 (entrées, moyens facilitateurs et validation) : https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_SS_GreenBelt_Certification_Training_Manual.pdf
- MIT OpenCourseWare, *16.660J Introduction to Lean Six Sigma Methods*, January IAP 2012, Lecture 1-3, Lean Thinking Part II, diapositive 13, Little's Law : https://ocw.mit.edu/courses/16-660j-introduction-to-lean-six-sigma-methods-january-iap-2012/f044431285fe865dd395b27f5d3c83ce_MIT16_660JIAP12_1-3part2.pdf
- NIST Manufacturing Extension Partnership, *Value Stream Mapping* : https://www.nist.gov/mep/value-stream-mapping
- NPTEL, *Six Sigma*, lecture 17, Process Mapping: SIPOC, programme référencé dans l'assignment 4 (2020) : https://archive.nptel.ac.in/content/storage2/courses/downloads_new/110105123/noc20_mg19_assigment_4.pdf
- Le cours écrit D04 de ce dépôt, références CSSC 2.1.2 et ASQ I.B.2, II.A, III.A. Vérifier les références de certification dans leur version actuelle avant d'affirmer une conformité officielle.

Le script est original, exemples fictifs, sans citation verbatim des manuels. Les étapes audio, l'écoute de contrôle, les exports MP3, la navigation et la couverture publiée restent à réaliser.
