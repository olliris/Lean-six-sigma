# Registre de production et reprise — Lean Six Sigma

**Dernière reprise : 25 décembre 2026. Branche publiée : redesign.**

Lot D02 : commit de publication 4520db7e5d1df6c9eee63a571ddf2cc88dc9742b, déploiement GitHub Pages réussi. Les cinq MP3 publics ont été téléchargés et comparés octet pour octet aux fichiers locaux ; catalogue JavaScript public identique. Le navigateur a affiché 38 épisodes et 2/62 cours théoriques, lancé D02-intro et affiché une progression d’écoute (4 %, puis 9 % avant arrêt). Ces vérifications prouvent la disponibilité et le fonctionnement du lecteur testé, pas la fidélité acoustique des paroles.

- [Configuration vocale historique](AUDIO_VOICE_CONFIG.json) : même profil Sound sauvegardé ; version interne du modèle non exposée. Ne jamais substituer une voix.
- [Inventaire de chaque enregistrement](AUDIO_EPISODES_REGISTER.csv) : ID, durée réelle, fichier, script, références et limites de validation.
- [Plan intégral des 68 unités](AUDIO_PLAN.csv) : statut des introductions, cours principaux et révisions. Le prochain lot doit suivre cet ordre.
- [Couverture des 25 micro-leçons mathématiques](MATHS_AUDIO_COVERAGE.csv) et [matrice CSSC/ASQ](MULTIMODAL_COVERAGE.csv) : couverture documentaire, pas preuve de maîtrise.
- [Journal théorique](AUDIO_THEORY_LOG.md) ; [scripts D02](audio/scripts/D02.md) et [scripts D04](audio/scripts/D04.md).

## État après le lot D04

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

**D05 — VOC, VOB, VOE, CTQ et Kano.** Le socle F01–F06, D01, D02 et D04 sont à conserver ; ne pas créer de doublons. Respecter l’ordre de AUDIO_PLAN.csv. Construire le manuscrit D05 à partir du programme écrit et des références pertinentes ; utiliser les exemples de services et de maintenance. Utiliser exclusivement le profil Sound sauvegardé et décrit dans AUDIO_VOICE_CONFIG.json (aucune substitution) et la cadence pédagogique historique. La version interne du moteur n’est pas exposée ; la demande de poursuivre avec le profil exact a été confirmée après cette limite. Effectuer un contrôle auditif si possible, encoder, mettre à jour le catalogue, les lecteurs, les registres et tests. Ne compter un épisode comme publié que si le fichier et le lien du site fonctionnent. Conserver les audios intermédiaires et continuations en privé dans Sound, pas dans le dépôt accessible publiquement.
