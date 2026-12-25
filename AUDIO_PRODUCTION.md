# Registre de production et reprise — Lean Six Sigma

**Dernière reprise : 25 décembre 2026. Branche publiée : redesign.**

Lot D02 : commit de publication 4520db7e5d1df6c9eee63a571ddf2cc88dc9742b, déploiement GitHub Pages réussi. Les cinq MP3 publics ont été téléchargés et comparés octet pour octet aux fichiers locaux ; catalogue JavaScript public identique. Le navigateur a affiché 38 épisodes et 2/62 cours théoriques, lancé D02-intro et affiché une progression d’écoute (4 %, puis 9 % avant arrêt). Ces vérifications prouvent la disponibilité et le fonctionnement du lecteur testé, pas la fidélité acoustique des paroles.

- [Configuration vocale historique](AUDIO_VOICE_CONFIG.json) : même profil Sound sauvegardé ; version interne du modèle non exposée. Ne jamais substituer une voix.
- [Inventaire de chaque enregistrement](AUDIO_EPISODES_REGISTER.csv) : ID, durée réelle, fichier, script, références et limites de validation.
- [Plan intégral des 68 unités](AUDIO_PLAN.csv) : statut des introductions, cours principaux et révisions. Le prochain lot doit suivre cet ordre.
- [Couverture des 25 micro-leçons mathématiques](MATHS_AUDIO_COVERAGE.csv) et [matrice CSSC/ASQ](MULTIMODAL_COVERAGE.csv) : couverture documentaire, pas preuve de maîtrise.
- [Journal théorique](AUDIO_THEORY_LOG.md) ; [scripts D02](audio/scripts/D02.md).

## État après le lot D02

| Parcours | Audios | Durée | Statut |
|---|---:|---:|---|
| Socle F01–F06 | 27 | 2 h 23 min 44 s | 25/25 micro-leçons, 6 capsules principales, 6 révisions ; 4 introductions incorporées aux capsules |
| D01 | 6 | 39 min 58 s | 4 parties, intro et révision |
| D02 | 5 | 30 min 23 s | 3 parties, intro et révision récupérées de la session précédente |
| Total | 38 | 3 h 34 min 05 s | 2/62 unités théoriques ; 60 restantes |

La copie du projet au point d'arrêt a été comparée aux 69 objets Git de la branche redesign : tous concordent. Les MP3 D02 existaient déjà hors publication ; aucune régénération ni duplication.

## Contrôle qualité et limites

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

**D04 — Processus, SIPOC, cartographie et VSM.** Le [manuscrit intégral préparatoire](audio/scripts/D04-draft.md) est enregistré, sans fichier audio et sans couverture déclarée. Il comprend objectifs, introduction, trois parties, exercices corrigés et révision (environ 3 800 mots, durée non mesurée). Les calculs ont passé le contrôle numérique et les sources sont indiquées en fin de manuscrit. Ne pas refaire D02 ni le socle F01–F06. Avant un nouveau rendu, vérifier la reproductibilité du débit et de la configuration historique : le profil vocal Sound exact est disponible, mais la version interne du moteur et les paramètres historiques numériques ne sont pas exposés. Pas de nouvelle synthèse non vérifiée dans ce lot. Valider chaque calcul et la distinction temps actif/valeur ajoutée. Utiliser uniquement le profil vocal ci-dessus ; garder le même niveau d'articulation. Effectuer un contrôle auditif si possible, encoder les MP3, mettre à jour le catalogue, les lecteurs, les registres et tests. Ne compter un épisode comme publié que si le fichier et le lien du site fonctionnent. Conserver les audios intermédiaires et continuations en privé dans Sound, pas dans le dépôt accessible publiquement.
