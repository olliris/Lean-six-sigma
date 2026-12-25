# Transformation multimodale — audit de livraison 1 (24 décembre 2026)

## Périmètre et état initial
Dépôt `olliris/Lean-six-sigma`. Audit initial de main au commit `6df46bfdc3f3e369328f591dd8fd6d3a7edfade8`, premier lot sur main `d943b64d529657c8bfc0f180d27420ab69ea7748`. Le site en ligne publie la branche redesign (départ `750be6f32f754026ff3693d83c84637b760ee570`). Le lot est porté par modifications ciblées sur redesign en conservant intégralement le nouveau design, le mode sombre, la recherche globale, la navigation mobile et ses figures. Les données de cours sont identiques dans les deux branches. 
- 62 leçons, 514 questions / 2 030 choix, 8 ateliers, 118 études du manuel, 111 entrées de glossaire, 42 formules, 6 examens blancs, 12 ressources NIST/MIT/NPTEL et 68 unités guidées réparties sur neuf paliers.
- Fichier `course.json` et son JSON embarqué inchangés (blob 1e871bac0082b36230b89a63388030786c721a30). Tous les IDs de leçon, QCM, références, ateliers, scores, progression existante, notes et exports préservés.
- Les audits antérieurs indiquent 149/149 objectifs Yellow et 253/253 Green cartographiés. Le contrôle automatisé retrouve ces lignes et QCM. Cela n'est pas une nouvelle relecture indépendante, mot pour mot, de chaque objectif ni une garantie de réussite.
- Le niveau White est un prérequis pédagogique ; les chap. 1–3 possèdent 47 entrées dans le registre existant. Chap. 4 (IA) traité distinctement avec D14. Il ne faut pas confondre nombre de lignes cartographiées et nombre d'objectifs nouvellement contrôlés.

## Références confirmées
- Council for Six Sigma Certification, **Lean Six Sigma Certification Training Manuals**, White, Yellow, Green, V2.0, août 2026 (liens édition novembre 2026) : [White](https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_LSS_WhiteBelt_Certification_Training_Manual.pdf), [Yellow](https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_LSS_YellowBelt_Certification_Training_Manual.pdf), [Green](https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_LSS_GreenBelt_Certification_Training_Manual.pdf). Le manuel indique p. 22 : White chap. 1–4 ; Yellow 1–12 ; Green 1–25. Le fichier CSSC_SS (Six Sigma sans Lean dans le nom) ne doit pas être confondu avec l'édition Lean Six Sigma (CSSC_LSS). Les liens publics officiels Lean sont référencés.
- [CSSC Body of Knowledge](https://www.sixsigmacouncil.org/6-sigma-body-of-knowlege/) et [CSSC standard Green Belt](https://www.sixsigmacouncil.org/lean-six-sigma-green-belt-certification-standard/) : 100 questions, 2 h, livre ouvert, 280/400 (70 %), pas de prérequis d'examen ni projet exigé pour la certification standard. Les simulations existantes sont conservées et ne prédisent pas la réussite.
- NIST/SEMATECH, [e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/) ; voir notamment § 1.3 (exploration des données) et § 7 (inférence). Historique initial juin 2003, correctifs ultérieurs ; la source web est évolutive.
- MIT OpenCourseWare, [18.05 Introduction to Probability and Statistics, Spring 2022](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/).
- NPTEL, IIT Kharagpur, Jitesh J. Thakkar, [Six Sigma 110105123](https://nptel.ac.in/courses/110105123) ; ressource d'approfondissement, exige déjà des statistiques.
- La formation est indépendante ; pas de reproduction des manuels. Les sources sont citées dans les cours existants, les compléments et ce registre.

## Architecture livrée
- Deux entrées sur les mêmes 68 unités : cours guidé/complet et podcast. Les identifiants restent communs ; un enregistrement pointe vers l'unité, le cours et ses QCM.
- Mathématiques : 6 unités initiales enrichies, sans modifier la logique de validation existante. Opérations, fractions, divisions, proportionnalité, règle de trois, pourcentages, points de pourcentage, graphiques, moyenne/médiane/mode, carrés et racines, équations, variance population/échantillon, écart-type, probabilités, distributions, population/échantillon. Renvois aux statistiques et à l'inférence avancées déjà présentes (M03, M04, M12, A02, A03...).
- Projet fil rouge DMAIC à partir de D06, M01, A01, I07, C07. 500 ordres fictifs, 90 retours initiaux, cible 7 %, pilotage du processus et garde-fous de sécurité. Les chiffres sont pédagogiques, pas CERN. Aucun contrôle technique ne doit être retiré pour améliorer un indicateur.
- Écoute : véritables MP3 locaux, lecteurs HTML natifs, vitesse, barre/position native, reprise locale, couverture d'écoute suivie par plages lues (90 % + fin pour marquer terminé), navigation, autoplay si autorisé, téléchargement, chapitres, scripts complets. La progression audio ne modifie ni les QCM ni la validation guidée. Mesures locales dans le même objet de sauvegarde (export/import existants).
- **2 introductions pilotes**, F01 (120 s) et F02 (94 s), générées avec une seule voix française autorisée. Réglage des niveaux, assemblage, encodage MP3 mono 48 kb/s, décodage vérifié, volume max environ −3 dBFS. Qualité technique et présence de signal vérifiées, mais contrôle auditif mot pour mot indisponible : la voix, la prononciation et le script exact restent à valider à l'écoute. Les scripts sont signalés comme scripts de référence, non transcriptions vérifiées. Ne pas considérer les cours oraux principaux complets.
- Professeur : question contextualisée (unité, texte, étape, position d'écoute), transfert explicite vers ChatGPT, notes de difficulté locales, révisions ciblées à partir des QCM erronés et des difficultés ouvertes. Pré-requis non validés visibles. Aucun transfert silencieux. ChatGPT est une application externe ; le dialogue n’est pas synchronisé automatiquement.
- Backend direct OpenAI fourni en code source séparé `tutor-worker/`. Pas de clé dans le dépôt, accès privé, CORS strict, limites taille/réponse/débit, OpenAI Responses avec store:false. Test local avec service simulé. **Non déployé, ne consomme aucun crédit API** : nécessite hébergement, code d’accès, compte API séparé et consentement financier. Les jetons restent côté serveur. Les entrées vocales/réponses vocales directes et l'historique conversationnel natif ne sont pas implémentés.
- Sign in with ChatGPT (documentation officielle, 24/12/2026) : web hébergé soumis à une inscription/approbation partenaire ; le mode dynamique open source est prévu pour applications locales/autohébergées, pas pour mettre un jeton dans un front public. https://developers.openai.com/siwc/website et https://developers.openai.com/siwc/token-sharing-open-source. Le mode transfert permet d'utiliser l'abonnement actuel sans appel API. Le code de service ne constitue pas un agrément OpenAI.

## Matrices
- `MULTIMODAL_COVERAGE.csv` : 253 entrées reprises du registre `SYLLABUS.csv`, références écrites, QCM, exercice, cible d'épisode principal et de révision et statut audio. Les deux introductions F01/F02 sont des prérequis : **0/253 objectifs CSSC couverts par des cours audio complets**. Le dénominateur est distinct des deux pilotes.
- `AUDIO_PLAN.csv` : 68 unités, dans l'ordre des dépendances du parcours, IDs audio et durée cible, statut réel. En complément, ateliers oraux de projet D06/M01/A01/I07/C07, révisions périodiques à la fin de chaque palier et préparation examen à produire. 
- Les épisodes complets doivent être rédigés en langage oral original (20–40 min théorique, 5–15 min capsule), leçon et exemples, erreurs fréquentes, vérification active, puis enregistrés, transcrits, contrôlés. Ne publier que les fichiers réellement disponibles.

## Stockage
Pilotes : environ 1,29 Mo total, dans le dépôt, chargement metadata seulement. Cursus principal envisagé : 62 × 30 min + 6 × 10 min ≈ 32 h ; à 48 kbit/s ≈ 691 Mo (hors introductions, révisions, cas, variations et exports), ce qui peut approcher/dépasser la limite GitHub Pages de 1 Go selon les ajouts. Privilégier un stockage objet R2 Standard/CDN : quota 10 GB-mois standard gratuit, egress gratuit selon la documentation https://developers.cloudflare.com/r2/pricing/ ; prévoir CORS GET/HEAD, Range, MIME audio/mpeg, cache, URL stable et accès selon droits. Aucun bucket n'a été créé. Voir https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits.

## Contrôle qualité
- `node --check app.js`, `node qa.cjs`, `python audit_check.py`, `python check_math.py` ; tests existants de non-régression et calculs.
- `node qa_multimodal_unit.cjs` : programmes, fichiers réellement référencés, séparation écoute et maîtrise, progression locale et contexte OpenAI ; simulation de lecteur (vitesse, reprise, saut à la fin non validant, écoute suivie, enchaînement suivant) réussie.
- `node tutor-worker/qa.mjs` : origine, authentification, configuration absente, rate limit, limites de données, réponse mock. Aucun appel externe ni facture. Le rate limit Cloudflare est par emplacement et approximatif, pas un plafond budgétaire strict.
- `qa_multimodal.cjs` : scénario navigateur desktop/mobile préparé. Chromium local indisponible (exécutable absent malgré le wrapper). Ne pas prétendre avoir testé les smartphones iOS/Android physiques. Vérifier le site après déploiement.
- La révision complète des 42 formules et des tests statistiques au niveau pédagogique demandé, production audio principale, contrôle par écoute des pilotes, backend déployé, voix conversationnelle, revue de sécurité en production et compatibilité iOS physique restent ouverts.

## Critères d'acceptation pour les lots suivants
Pour chaque unité : cours écrit intact, prérequis vérifiés, introduction + principal + révision audio originaux, au moins un exercice progressif et évaluation, transcription vérifiée, chapitres, audio réellement décodable, test sur iPhone + Android, ligne de matrice mise à jour. Pour l'IA : test d'autorisation, coût avec usage réel, réponses contextualisées et citations, refus de révéler les secrets, conservation/effacement des difficultés, consentement micro et limites de facture. Aucun indicateur ne sera déclaré terminé sans preuve.


## Lot 2 — capsules principales F01 et F02
- F01-main : 371,06 s (6 min 11 s), opérations, fractions, proportions, règle de trois, taux, pièges, exercice et correction.
- F02-main : 380,16 s (6 min 20 s), différence absolue, variation relative, points de pourcentage, comparaison à volumes variables, cas EAM fictif et exercice corrigé.
- 32 sections originales générées avec la même voix autorisée, WAV et fichiers de continuation conservés en privé. Encodage mono MP3 48 kbit/s et normalisation par section, décodage vérifié. Chapitres alignés sur les limites d'assemblage (pas de reconnaissance vocale). Scripts de génération complets signalés comme non vérifiés mot à mot ; contrôle auditif indispensable pour confirmer prononciations, fidélité des mots et continuité de la voix. Mesures : crête avant encodage ≤ −3,1 dBFS ; pause jusqu'à 7,66 s dans l'exercice F02, correspondant à une plage de signal faible, non vérifiée à l'oreille.
- Les deux introductions demeurent disponibles. Deux sur six capsules de fondations sont produites ; les révisions audio, autres fondations et cours principaux CSSC restent à produire. Matrice officielle inchangée : **0/253 objectifs CSSC couverts par des cours audio complets** (ces deux capsules enseignent des prérequis, pas l'intégralité d'un objectif du registre).
- Professeur sans API : contexte préparé localement pour l'abonnement ChatGPT Plus, avec chapitre et extrait du script de référence. Aucun appel API ni frais API supplémentaires. Le backend optionnel reste non déployé. L'écoute n'est jamais une validation.
- Correction de reprise en présence de plusieurs lecteurs : ne pas écraser la position mémorisée si la piste n'a pas chargé ses métadonnées ; uniformiser les sélecteurs de vitesse. Nouveaux tests de chapitres, ordre de lecture, progression et contexte.
- Stockage cumulatif des quatre fichiers : environ 5,79 Mo. Aucun hébergement payant ajouté ; stockage objet à envisager avant la production à grande échelle.


## Lot 3 — socle mathématique F03–F06
- F03-main : 5 min 53 s (14 chapitres). Tableaux, axes, graphiques en barres/courbes/histogrammes, agrégation des taux et exercice oral. Pic PCM ≤ −3,1 dBFS ; durée maximale de signal faible 5.30 s.
- F04-main : 5 min 49 s (14 chapitres). Moyenne, médiane (tri/cas pair et impair), mode, étendue et dispersion ; exemple corrigé. Pic PCM ≤ −3,1 dBFS ; durée maximale de signal faible 3.06 s.
- F05-main : 8 min 03 s (19 chapitres). Puissances, racines, équations, définition population/échantillon, variance et écart-type calculés pas à pas, correction n−1 ; exercice. Pic PCM ≤ −3,1 dBFS ; durée maximale de signal faible 4.06 s.
- F06-main : 6 min 49 s (16 chapitres). Probabilité et fréquence, indépendance, complément, lois discrètes/continues, échantillonnage et introduction intuitive à l’inférence. Pic PCM ≤ −3,1 dBFS ; durée maximale de signal faible 2.76 s.
- 4 capsules, 26 min 35 s supplémentaires ; 63 séquences originales générées avec la même voix autorisée, WAV et fichiers de continuation conservés en privé. Encodage mono MP3 48 kbit/s, décodage vérifié, chapitres alignés sur les limites d'assemblage. Scripts de référence complets, non transcriptions indépendamment vérifiées. Les pauses longues restent à écouter ; les mesures de niveau ne garantissent pas la fidélité des mots ni la qualité vocale.
- Six sur six capsules principales de fondations publiées, 39 min 06 s ; huit fichiers au total (deux introductions pilotes incluses), 42 min 40 s. Introductions séparées F03–F06 et toutes les révisions à produire. Le parcours écrit, les 62 leçons et les 514 questions restent inchangés. **0/253 objectifs du registre CSSC couverts par des cours audio principaux complets** : le socle est préparatoire. Les méthodes détaillées d'inférence et leurs exercices restent à étudier dans les modules M/A.
- Le compteur des capsules de base mesure la publication, jamais la maîtrise. Vérifications automatiques des calculs de fondation, manifestes, durée et ordre, contexte audio, progression séparée et intégrité des questions.
- Aucun hébergement payant ajouté ni activation API. L'espace professeur continue de préparer le contexte localement pour l'abonnement ChatGPT Plus de l'apprenant.

## Lot final du socle mathématique — F05, F06 et les révisions actives
- Les 25 micro-leçons écrites ont toutes un approfondissement audio associé (voir `MATHS_AUDIO_COVERAGE.csv`). Six nouveaux approfondissements F05–F06 et six nouvelles révisions F01–F06 ajoutés avec la même voix française autorisée. Les anciens enregistrements et le parcours écrit sont conservés.
- Les révisions sont des exercices originaux de récupération active, avec consigne de mettre le lecteur en pause avant correction. Le compteur « Révisions audio » mesure la disponibilité, pas la maîtrise. Les deux introductions historiques et les six capsules initiales sont conservées ; les introductions distinctes F03–F06 ne sont pas ajoutées dans ce lot car les capsules existantes jouent déjà ce rôle de synthèse.
- Les scripts d’enregistrement sont disponibles avec les chapitres et constituent des scripts de référence, non des transcriptions vérifiées à l’oreille. Six séquences de révision présentaient des plages de quasi-silence anormales et ont été corrigées avec le même profil vocal ; les fichiers finaux sont décodables et leurs durées, niveaux et signal sont contrôlés. L'écoute effective reste à effectuer.
- Tests : 254 calculs sélectionnés, 27 MP3 et métadonnées, tests simulés de navigation et reprise, séparation de la progression d’écoute et de maîtrise, 62 leçons et 514 QCM préservés (2 030 choix). Le test navigateur Chromium local demeure indisponible. Les cours principaux CSSC restent à produire : aucun podcast théorique n’a été ajouté dans ce lot.


## Démarrage du parcours audio théorique — D01
- Introduction, quatre parties principales (33 min 35 s) et révision, dans l’ordre du parcours. Les 36 entrées du registre exclusivement associées à D01 sont marquées audio publié. Le compteur « Cours théoriques complets » exige l’ensemble des parties. Aucun contenu écrit ou QCM modifié.
- Même profil vocal francophone autorisé, scripts et chapitres de référence, contrôles techniques. Voir `AUDIO_THEORY_LOG.md`.


## Parcours audio théorique — D02
- Introduction, trois parties principales (24 min 40 s) et révision, dans l’ordre du parcours. Les 15 entrées B048–B062 exclusivement associées à D02 sont marquées audio publié. D01 conservé ; aucun contenu écrit ou QCM modifié.
- Même profil vocal francophone autorisé, scripts et chapitres de référence, contrôles techniques. Voir `AUDIO_THEORY_LOG.md`.


## Parcours audio théorique — D04
- Introduction, trois parties principales (26 min 43 s) et révision, dans l’ordre du parcours. 22 objectifs exclusifs B092–B104 et B108–B116 sont associés à la production audio. Les 62 leçons, 514 QCM et 68 unités sont inchangés.
- Même profil Sound, 52 segments et une correction ciblée d’un quasi-silence détecté. Contrôles de durée, niveau, décodage et calculs ; écoute mot à mot non confirmée. Voir [script](audio/scripts/D04.md) et [journal](AUDIO_THEORY_LOG.md).
