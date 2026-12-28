# Audit de continuité vocale — 25 décembre 2026

**Statut : BLOQUÉ.** Olivier rapporte la présence de plusieurs voix (homme/femme) dans la formation. Cela invalide la précédente hypothèse de continuité acoustique. Le profil de narration historique reste accessible, mais le rendu ne peut pas être accepté sur ce seul critère. Aucun nouvel audio n'a été généré à la suite du signalement.

## Triage du signal (pas d'identification de locuteur)

Les 43 MP3 publiés et les 52 segments source D04 ont fait l'objet d'une estimation de fréquence fondamentale (F0). Le tableau [AUDIO_VOICE_TRIAGE.csv](AUDIO_VOICE_TRIAGE.csv) contient les résultats : médiane des trames voisées, p10/p90 et extrêmes des médianes de fenêtres de cinq secondes. Les segments source D04 sont repérés par leur position approximative dans le MP3 assemblé. Les fichiers sources eux-mêmes restent privés.

Méthode : décodage FFmpeg mono à 8 kHz, filtrage passe-bande 70–3300 Hz, autocorrélation normalisée sur trames de 50 ms avec pas de 20 ms, recherche de pics de corrélation (lags 20–114 échantillons), seuil 0,65 et exclusion des trames à faible niveau. Une fenêtre de 5 s est retenue si au moins 35 trames sont voisées. Estimateur non validé pour la diarisation : bruit, prosodie, harmoniques et erreurs d'octave peuvent influencer les résultats. Ces mesures ne déterminent ni le nombre de locuteurs, ni leur identité, ni leur genre.

Exemples de transitions à écouter en priorité :

| Fichier public | Vers | F0 médiane du segment précédent → suivant |
|---|---:|---:|
| D04-main.mp3 | 0:51 | 138 → 229 Hz |
| D04-main.mp3 | 5:14 | 121 → 216 Hz |
| D04-main-03.mp3 | 0:37 | 216 → 129 Hz |
| D04-main-03.mp3 | 2:34 | 151 → 250 Hz |
| D04-main-03.mp3 | 3:44 | 242 → 143 Hz |

Les écarts sont compatibles avec un changement de voix mais non suffisants pour le confirmer isolément. **Le constat d'écoute de l'apprenant reste l'élément déterminant.** La cause précise dans le moteur reste inconnue.

## Critères de reprise

1. Choisir et noter un extrait de référence existant, titre et horodatage, confirmé par Olivier.
2. Auditer l'écoute des 43 fichiers et documenter les passages non conformes, sans déduire le genre de la seule F0.
3. Vérifier la faisabilité d'une génération acoustiquement constante avec le même narrateur. En l'absence de garantie, ne pas générer les cours suivants.
4. Si nécessaire, soumettre une méthode alternative et un extrait pilote à Olivier avant toute substitution ; ne pas engager de frais sans autorisation.
5. Conserver les fichiers originaux, corriger uniquement les enregistrements non conformes, contrôler l'intégralité du rendu corrigé, et mettre à jour le lecteur et le registre après validation.
6. Reprendre D05 après résolution du défaut, pas avant.

Tous les scripts et le cours écrit sont conservés. Les 43 MP3 disponibles sont marqués **continuité vocale non validée**. Aucun compte d'épisodes publiés ne constitue une validation de qualité vocale.

## Référence confirmée le 26 décembre 2026

Olivier choisit explicitement **la voix masculine du début du premier podcast**, F01-intro, [Comprendre les nombres et les pourcentages](audio/F01-introduction.mp3). Le premier segment original de 22 s a été retrouvé dans l'historique Sound avec son fichier de continuation signé. La corrélation normalisée sur les 12 premières secondes après décodage mono à 8 kHz atteint 0,99834 à 0,0 s : le WAV correspond bien au début du MP3. Le SHA-256 du WAV et celui du MP3, ainsi que l'horodatage de création, sont dans [AUDIO_VOICE_CONFIG.json](AUDIO_VOICE_CONFIG.json). La sélection concerne la voix masculine du début ; aucun jugement d'identité sur le reste de ces 22 s n'est déduit de cette mesure.

Un seul essai court de continuation du segment exact, pour reprendre la deuxième explication de F01 (proportions), a été soumis à Sound : **Sound a bloqué cet extrait.** Aucun résultat audio n'a été produit. Cause non fournie. Aucun nouvel essai, aucune substitution et aucun changement des podcasts. L'identité vocale future n'est pas qualifiée et le blocage de production demeure.

## Audit comparatif des 43 enregistrements — 26 décembre 2026

L'analyse de signal des 43 MP3 par fenêtres de cinq secondes, rapportée aux 12 premières secondes de F01-intro, est achevée. 2 895 fenêtres mesurables : 764 prioritaires (26,4 %), 444 autres alertes (15,3 %), 1 687 sans alerte ; 46 non mesurables. 42 MP3 présentent au moins une priorité. D04-intro présente trois autres alertes. Voir [rapport et horodatages](AUDIO_VOICE_REFERENCE_REPORT.md), [synthèse par MP3](AUDIO_VOICE_REFERENCE_SUMMARY.csv) et [mesures par fenêtre](AUDIO_VOICE_REFERENCE_WINDOWS.csv). Ces résultats ne sont ni une identification des narrateurs, ni une validation d'écoute. Aucun fichier audio n'a été changé. Maintenir l'arrêt de production.

## Qualification d'une nouvelle méthode — 28 décembre 2026

Le changement de procédé est accepté par Olivier. Le candidat distinct [Piper fr_FR-tom-medium](AUDIO_VOICE_CONFIG.json) a été synthétisé et vérifié techniquement ; le nombre de locuteurs déclaré et contrôlé est un, les empreintes des fichiers sont figées et deux rendus de la même phrase possèdent un PCM identique. Le [pilote MP3](https://olliris.github.io/Lean-six-sigma/audio/pilots/piper-tom.mp3) attend une validation auditive de l'apprenant. Aucun clonage de l'ancienne voix ni essai Sound supplémentaire. Le diagnostic historique demeure valable ; ne valider ni remplacer les 43 fichiers historiques tant que le pilote n'est pas accepté.

## Décision de l’apprenant — 28 décembre 2026 (après écoute)

**Pilote Piper fr_FR-tom-medium rejeté : voix jugée robotique et inadaptée à une formation audio.** La stabilité numérique ne constitue pas une validation de la qualité d’écoute. Pilote conservé uniquement pour traçabilité. Ne pas régénérer les 43 podcasts avec Piper. Production suspendue en attente d’une autre solution de narration à voix masculine française fixe, naturelle et validée à l’écoute par Olivier ; aucun frais sans accord. Conserver les 43 MP3, les scripts et la référence historique. Ne pas relancer ni contourner l’essai Sound bloqué. D05 reste suspendu.
