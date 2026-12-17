# Lean Six Sigma Study Lab — Yellow & Green Belt

## 3.1 · Lecture critique du manuel

Dans Accueil ou Cours, ouvre **Exercices du manuel et lecture critique**. Green affiche les 26 études, réparties dans 24 leçons. Chaque entrée ouvre une étude originale avec sa question et sa correction. Les 62 leçons, 441 QCM et identifiants précédents sont conservés.

Le contrôle s’appuie sur le PDF fourni du Council for Six Sigma Certification, Lean Six Sigma Green Belt, v2.0, août 2026. Les pages sont celles imprimées sur les feuilles. Le repérage des titres sur le fichier complet a guidé une comparaison ciblée du contenu des leçons avec les passages du tableau. Les renvois incluent chacun des 25 chapitres, parfois dans une étude transversale. Ce résultat ne certifie pas la maîtrise de toutes les sous-sections. Les matrices précédentes décrivent la situation antérieure. Les commandes et sorties Excel ou Minitab ne sont pas toutes reproduites ni testées dans les logiciels natifs.

### Écarts et précautions

- Pages 249–255. Identifier si la colonne contient des lectures ou des moyennes avant de déterminer les limites. Distinguer estimation interne et dispersion globale.
- Pages 286–287. Le calcul à partir de χ² = 16,7333 et de 11 degrés de liberté restitue p ≈ 0,116016. Les données brutes n’ont pas été reconstruites. La conclusion est un non-rejet sous les hypothèses du test. Les 50 observations pour 14 classes imposent de vérifier la qualité de l’approximation.
- Page 350. Le test classique exact du χ² pour une variance suppose la normalité. Le passage sur les données non normales ne peut pas servir de règle générale.
- Pages 413–414. Séparer la carte à trois composantes, la carte individuelle I-MR et la statistique à mémoire EWMA.
- Page 428. Un décompte des résultats convergents ne remplace ni le critère principal, ni la vérification des hypothèses et du risque de comparaisons multiples.

Les tests Node sur navigateur simulé vérifient les 26 liens et corrigés, les niveaux, la sauvegarde et les six simulations. Les calculs Python complémentaires portent notamment sur les queues de loi χ², les quartiles, la régression, la puissance, les risques multiples et la VAN. Aucun essai physique iOS.


## Parcours guidé · 3.0

Choisis Yellow ou Green sur l’accueil. La reprise mémorise la dernière leçon ouverte par niveau. Dans Cours, cherche une notion ou utilise le guide CSSC. Le sommaire de phase, Aa et l’étoile permettent de naviguer, agrandir et enregistrer une leçon. Réviser ouvre les notes et le QCM. Bilan détaillé donne accès au plan de révision et aux erreurs. Les notes sont locales et incluses dans l’export via Historique. Utilise des données fictives.

Les 62 chapitres et 441 QCM antérieurs sont conservés. Chaque chapitre reçoit un approfondissement et un exercice corrigé. Cinq simulations portent sur l’attente, la capabilité, l’échantillon, le choix multicritère et la carte u. Le guide relie les 25 chapitres du manuel CSSC Lean Green Belt v2.0, août 2026, aux leçons. Les pages indiquent le début du chapitre. Les renvois servent à retrouver les thèmes. Les cas et hypothèses pédagogiques sont originaux.

Les anciennes matrices ci-dessous restent des évaluations historiques. Chaque ligne précédemment partielle renvoie désormais à au moins un chapitre enrichi. Il reste à vérifier les sous-sections du manuel une à une, la reproduction des manipulations Excel et Minitab selon version, les variantes logicielles des tests et l’équivalence de difficulté des épreuves. Les limites des corrections QCM de la v2.2 restent applicables.

Les commandes `node qa.cjs` et `python3 check_math.py` vérifient le rendu simulé, les niveaux, les sauvegardes, les examens et une sélection de calculs. Aucun test physique iOS ni validation exhaustive des affirmations ne se déduit de ces contrôles.


Site d'apprentissage autonome en français. Aucune dépendance externe ni compte utilisateur. Les exemples sont fictifs, les QCM originaux ; il ne s'agit pas d'une formation accréditée ni d'une banque d'examen officielle.

[Audit, matrices et tests](AUDIT_REPORT.md) · [Notes](study_notes.md)

## Contenu

- 62 chapitres avec théorie, exemples et exercices corrigés.
- 441 questions et 10 études quantitatives supplémentaires et 62 cas de synthèse corrigés en complément des exercices initiaux.
- 8 ateliers approfondis, 111 cartes de vocabulaire, 42 formules et 8 calculateurs.
- Progression locale, favoris, questions ratées, historique, export/import JSON.
- CSSC standard Yellow et Green, ASQ Yellow CBT et Green CBT, PeopleCert IASSC Yellow et Green. Les quatre points par réponse CSSC sont une convention de simulation.
- Examens blancs IASSC Yellow (60, 120 min), Green (100, 180 min) et entraînement de type ASQ Green (100 notées + 10 non notées, 258 min). Questions en français ; l'examen ASQ Green réel est en anglais et son score est calculé selon les règles de l'organisme. Le mode ASQ du site fournit un score brut, pas un verdict de certification.
- Jeu CSV synthétique pour travailler le nettoyage, les comparaisons avant/après, les effets de mix et les tableaux de bord. Ce jeu est un exercice indépendant ; ses données ne représentent pas un employeur réel ni nécessairement les chiffres de tous les ateliers.

## Révision

Le plan de révision dans Bilan détaillé indique les chapitres lus et les questions réussies à la dernière tentative. Les références sont des rapprochements pédagogiques PeopleCert Green 2021 / ASQ CSSGB 2022. Certains chapitres communs dépassent le niveau Yellow.

Résous les cas sur papier avant de déplier la correction. Reprends les calculs avec un tableur, indique les hypothèses, puis explique la décision que tu prendrais. Les simulations diversifient les chapitres avant de reprendre une deuxième question du même chapitre. Le mode ASQ sépare les 11 questions générales des 20 de Define. Les classements des questions entre domaines restent approximatifs.

## GitHub Pages
Settings → Pages → Deploy from a branch → main → / (root) → Save.
Ouvrir index.html dans un navigateur. Toutes les données du site sont intégrées dans index.html ; course.json est la copie éditable. Si tu modifies les cours, synchronise le JSON du script dataset dans index.html.

## Références
- [ASQ Certified Six Sigma Green Belt — Body of Knowledge (2022), pages 4–9](https://www.asq.org/cert/resource/pdf/certification/cssgb-cert-insert.pdf) — Référentiel de couverture ; consulter l'édition en vigueur avant inscription.
- [ASQ Certified Six Sigma Green Belt — modalités](https://www.asq.org/cert/six-sigma-green-belt) — 110 questions, 258 minutes, open book, 100 notées et 10 non notées ; conditions d'expérience.
- [ASQ Certified Six Sigma Yellow Belt](https://www.asq.org/cert/six-sigma-yellow-belt) — Vérifier le référentiel et les conditions propres à ASQ.
- [PeopleCert/IASSC Green Belt syllabus v1.0, juin 2021, pages 6–9](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertgbsyllabusenv11.pdf) — 100 QCM, 180 minutes, 70%; pondération 19/32/22/8/19.
- [PeopleCert/IASSC Yellow Belt syllabus v1.0, juin 2021, pages 6–8](https://www.peoplecert.org/-/media/folders-reorganized/pdfs/sylabus/lsspeoplecertybsyllabusenv11.pdf) — 60 questions, 120 minutes, 70%; Define 48,5%, Measure 40%, Control 11,5%.
- [NIST/SEMATECH e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/) — Référence pour statistiques, MSA, capabilité, DOE, SPC.
- [NIST — Process capability](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm) — Indices et hypothèses de capabilité.
- [NIST — Statistical Process Control](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc12.htm) — Principes du contrôle statistique.

## Limites
Les supports sont indépendants et ne remplacent pas les lectures officielles ni les exercices pratiques. Les formules et seuils doivent être appliqués avec leurs hypothèses. Toute intervention sur un système critique nécessite les validations et autorisations appropriées. Les informations de certification doivent être vérifiées à l'inscription. La progression reste sur le navigateur et n'est pas synchronisée automatiquement.
