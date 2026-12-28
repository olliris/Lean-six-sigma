# Registre de production et reprise — Lean Six Sigma

**Dernière reprise : 25 décembre 2026. Branche publiée : redesign.**

Lot D02 : commit de publication 4520db7e5d1df6c9eee63a571ddf2cc88dc9742b, déploiement GitHub Pages réussi. Les cinq MP3 publics ont été téléchargés et comparés octet pour octet aux fichiers locaux ; catalogue JavaScript public identique. Le navigateur a affiché 38 épisodes et 2/62 cours théoriques, lancé D02-intro et affiché une progression d’écoute (4 %, puis 9 % avant arrêt). Ces vérifications prouvent la disponibilité et le fonctionnement du lecteur testé, pas la fidélité acoustique des paroles.

- [Configuration vocale historique](AUDIO_VOICE_CONFIG.json) : même profil Sound sauvegardé ; version interne du modèle non exposée. Ne jamais substituer une voix.
- [Inventaire de chaque enregistrement](AUDIO_EPISODES_REGISTER.csv) : ID, durée réelle, fichier, script, références et limites de validation.
- [Plan intégral des 68 unités](AUDIO_PLAN.csv) : statut des introductions, cours principaux et révisions. Le prochain lot doit suivre cet ordre.
- [Couverture des 25 micro-leçons mathématiques](MATHS_AUDIO_COVERAGE.csv) et [matrice CSSC/ASQ](MULTIMODAL_COVERAGE.csv) : couverture documentaire, pas preuve de maîtrise.
- [Journal théorique](AUDIO_THEORY_LOG.md) ; [scripts D02](audio/scripts/D02.md) et [scripts D04](audio/scripts/D04.md).

## BLOCAGE DE PRODUCTION — 25 décembre 2026

[Triage vocal et transitions à écouter](AUDIO_VOICE_AUDIT.md) ; [mesures de hauteur approximatives](AUDIO_VOICE_TRIAGE.csv).

**Non-conformité vocale signalée par l'apprenant : plusieurs voix (homme/femme), avec des changements de voix dans le parcours.** La localisation précise des passages reste à confirmer. Les 43 enregistrements restent disponibles afin de préserver le travail, mais aucun n'est considéré comme validé sur le critère de continuité vocale. La disponibilité du profil Sound et l'identité de son identifiant ne prouvent pas l'identité acoustique des rendus.

**ARRÊT IMMÉDIAT** : ne pas lancer D05, ne pas générer de nouveaux épisodes, ne pas choisir une autre voix, ne pas écraser les MP3 ou supprimer de contenu. Conserver les manuscrits, sources et tests. La prochaine étape est l'audit d'écoute des 43 enregistrements, la sélection par Olivier d'un extrait de référence existant, puis la qualification d'une méthode de narration effectivement constante avec comparaison auditive sur plusieurs passages. La méthode et le rendu pilote doivent être acceptés avant la reprise. La mesure de hauteur (F0), le niveau, la durée et les empreintes de fichier sont seulement des outils de triage, pas une preuve d'identité du narrateur. Ne pas déclarer une voix constante sans contrôle auditif positif. Si aucune méthode ne permet de reproduire la voix de référence avec certitude, maintenir le blocage.

## État après le lot D04 — disponibilité uniquement

| Parcours | Audios | Durée | Statut |
|---|---:|---:|---|
| Socle F01–F06 | 27 | 2 h 23 min 44 s | 25/25 micro-leçons, 6 capsules principales, 6 révisions ; 4 introductions incorporées aux capsules |
| D01 | 6 | 39 min 58 s | 4 parties, intro et révision |
| D02 | 5 | 30 min 23 s | 3 parties, intro et révision récupérées de la session précédente |
| D04 | 5 | 30 min 49 s | 3 parties, intro et révision |
| Total | 43 | 4 h 04 min 54 s | 3/62 unités théoriques ; 59 restantes |

La copie du projet au point d'arrêt a été comparée aux 69 objets Git de la branche redesign : tous concordent. Les MP3 D02 existaient déjà hors publication ; aucune régénération ni duplication.

## Contrôle qualité et limites

- Lot D04 : même profil Sound, 52 segments assemblés en cinq MP3. Un segment de 40,3 s contenait 29 s de quasi-silence : seul ce segment a été remplacé, avec le même profil. Les niveaux de chaque MP3 sont alignés sur le niveau historique ; pas de clipping numérique constaté, et durées/décodage vérifiés. Les 22 objectifs exclusifs D04 sont référencés. Le script et ses calculs ont été revus ; l’écoute mot à mot reste non confirmée.
- La copie locale des 80 objets Git de la branche redesign avant D04 concordait avec la publication précédente.

- Audit D02 : 30 contrôles numériques exacts (voir audit_D02.py), cohérence avec chapitre 5 CSSC et cours D02, cinq fichiers décodables et durées concordantes, 15 objectifs exclusivement liés à D02.
- Double lecture du script : valeur et contraintes indispensables, huit pertes, Gemba, capacité versus débit, flux tiré, juste-à-temps, théorie des contraintes, exemples progressifs atelier et magasin, calculs et corrections. La distinction entre capacité libérée et économies de trésorerie est explicite.
- L'audio demeure en **QC technique, écoute intégrale mot à mot non confirmée** (incluant le contrôle d'identité sonore). Les mesures du débit sont approximatives et incluent les pauses. La validation des scripts ne préjuge pas de la prononciation exacte du rendu.
- Les tests JavaScript simulés vérifient la présence, la navigation, la reprise et la séparation écoute/maîtrise. Le test interactif Chromium local est indisponible dans cet environnement ; un contrôle réel du lecteur D02-intro a néanmoins réussi dans le navigateur distant. Un test iPhone et l’écoute exhaustive restent à effectuer.
- Les 62 chapitres écrits, les 514 QCM et les 68 unités du parcours restent intacts.

## Références (D02)

- The Council for Six Sigma Certification, *Lean Six Sigma Green Belt Certification Training Manual*, chapitre 5, *Lean Concepts*, p. 51–66 : https://www.sixsigmacouncil.org/wp-content/uploads/2026/11/CSSC_LSS_GreenBelt_Certification_Training_Manual.pdf
- Lean Enterprise Institute, *Gemba* : https://www.lean.org/lexicon-terms/gemba/
- Lean Enterprise Institute, *Just-in-Time Production* : https://www.lean.org/lexicon-terms/just-in-time-production/
- NIST, *Value Stream Mapping* (2022, ressource complémentaire pour D04) : https://www.nist.gov/mep/value-stream-mapping
- NIST/SEMATECH *e-Handbook of Statistical Methods* : https://www.itl.nist.gov/div898/handbook/ (pour les modules statistiques).
- Les références universitaires MIT/NPTEL et les sources CSSC/ASQ détaillées restent dans les références du programme ; ne pas attribuer une source à un épisode sans vérifier sa pertinence.

## Reprise suivante

**Première étape : résoudre la non-conformité vocale, pas D05.** D05 (VOC, VOB, VOE, CTQ et Kano) reste le prochain module théorique après levée explicite du blocage et correction des fichiers non conformes. Ne jamais substituer une voix. Les audios intermédiaires et continuations restent privés.

## Mise à jour du 26 décembre 2026 — référence vocale choisie

**Voix masculine au début de F01-intro**, [Comprendre les nombres et les pourcentages](audio/F01-introduction.mp3), confirmée par Olivier. Segment source original de 22 s retrouvé, corrélation normalisée de 0,99834 sur les 12 premières secondes à 0,0 s ; configuration et empreintes documentées. Le fichier de continuation original est conservé en privé. **Le seul essai de continuation a été bloqué par Sound ; aucune piste n'a été obtenue.** Ne pas relancer ni contourner ce blocage. Ne pas remplacer les fichiers ni avancer vers D05. Voir [audit](AUDIO_VOICE_AUDIT.md) et [configuration](AUDIO_VOICE_CONFIG.json).

## Audit comparatif de la voix — 26 décembre 2026

Les 43 MP3 ont été analysés contre l'ouverture F01 (0–12 s). 42 fichiers contiennent des fenêtres prioritaires à écouter : 764/2 895 fenêtres mesurables (26,4 %), 444 autres alertes et 1 687 sans alerte ; 46 non mesurables. **0/43 validés sur l'identité vocale** (écoute directe indisponible). [Rapport complet](AUDIO_VOICE_REFERENCE_REPORT.md), [résultats par MP3](AUDIO_VOICE_REFERENCE_SUMMARY.csv), [registres](AUDIO_EPISODES_REGISTER.csv). Aucun MP3 modifié ; D05 bloqué. Ne pas relancer l'essai de continuation bloqué par Sound.

## Migration de narration — 28 décembre 2026

Olivier autorise le changement de procédé de narration afin d’éviter les changements de locuteur. Le moteur candidat, distinct de la voix historique Sound, est **Piper 1.9.2, fr_FR-tom-medium**, qui comporte un seul locuteur dans sa configuration. Modèle, SHA-256, configuration, réglages et dépendances sont documentés dans [AUDIO_VOICE_CONFIG.json](AUDIO_VOICE_CONFIG.json). La [fiche du modèle](https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/tom/medium/MODEL_CARD) mentionne le modèle français à un locuteur et la licence AGPLv3 du jeu de données. Le test a été exécuté dans la [branche de qualification séparée](https://github.com/olliris/Lean-six-sigma/tree/voice-pilot-piper-20261228/voice-pilot) sur un exécuteur standard de ce dépôt public, sans clé API payante. Le premier essai technique a échoué seulement à l'étape d'encodage (FFmpeg absent sur l'exécuteur), le deuxième a produit le WAV vérifié ; conversion locale en MP3.

**[Écouter le pilote Piper (49 s)](https://olliris.github.io/Lean-six-sigma/audio/pilots/piper-tom.mp3)** — [script](audio/pilots/piper-tom-script.txt) et [rapport de qualification technique](audio/pilots/piper-tom-qualification.json). Identité du modèle contrôlée par empreinte, nombre de locuteurs = 1, trois parties synthétisées et assemblées, pas de clipping numérique constaté, deux synthèses indépendantes de la même phrase strictement identiques (PCM), MP3 décodable et durée vérifiée. Le choix du timbre, le caractère masculin, la qualité de prononciation et le confort d'écoute restent à valider par Olivier, car l'écoute directe n'est pas accessible à l'assistant.

**À faire après approbation du pilote :** les 43 scripts (27 571 mots) sont présents dans le catalogue et les 466 paragraphes correspondent aux 466 chapitres. Régénérer les anciens MP3 avec le modèle unique approuvé, en conservant les textes, en convertissant les indications de pause en silences réels, en recalculant les horodatages à partir des durées réelles et en conservant les parcours et progressions. Le modèle et son fichier de configuration doivent avoir les SHA-256 enregistrés ; verrouiller les dépendances et les paramètres ; refuser tout changement de modèle. Contrôler chaque enregistrement et déployer par lots après qualification. Ne pas supprimer les anciennes sources ; elles sont conservées dans l'historique Git. Ne reprendre D05 qu'après correction. **Aucun des 43 MP3 historiques n'a été remplacé. Pilote non comptabilisé comme épisode de formation.**

## Décision de l’apprenant — 28 décembre 2026 (après écoute)

**Pilote Piper fr_FR-tom-medium rejeté : voix jugée robotique et inadaptée à une formation audio.** La stabilité numérique ne constitue pas une validation de la qualité d’écoute. Pilote conservé uniquement pour traçabilité. Ne pas régénérer les 43 podcasts avec Piper. Production suspendue en attente d’une autre solution de narration à voix masculine française fixe, naturelle et validée à l’écoute par Olivier ; aucun frais sans accord. Conserver les 43 MP3, les scripts et la référence historique. Ne pas relancer ni contourner l’essai Sound bloqué. D05 reste suspendu.
