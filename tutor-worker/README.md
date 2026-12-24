# Professeur IA OpenAI (optionnel, NON DÉPLOYÉ)

GitHub Pages héberge exclusivement un site statique. Le professeur local prépare un contexte à copier dans ChatGPT, sans interroger d’API. L'intégration directe ci-dessous est désactivée par défaut. Les jetons OpenAI ne sont jamais placés dans les fichiers publics.

## Deux parcours OpenAI
- **ChatGPT Plus déjà souscrit :** transfert du contexte vers ChatGPT (texte, puis conversation vocale dans ChatGPT selon l'appareil). Pas de facturation API par la plateforme ; aucun dialogue synchronisé automatiquement.
- **OpenAI API :** backend Worker, autorisation distincte, secret serveur, code d’accès propre à l’utilisateur, limitation de débit et taille de réponse, modèle paramétrable. Nécessite compte API actif, financement API explicite et hébergement. Le code est fourni pour essai et validation avant déploiement. Ne pas activer sans consentement au coût.
- **Sign in with ChatGPT :** selon la documentation OpenAI du 24/12/2026, l'intégration web hébergée requiert un client enregistré et un accès partenaire. Le parcours dynamique open source est conçu pour applications locales/autohébergées. Ne pas utiliser de jetons d'autres clients ni contourner les règles. Demander l'accès officiel si éligible : https://developers.openai.com/siwc/website et https://developers.openai.com/siwc/token-sharing-open-source.

## Installation éventuelle (après accord)
1. Créer un compte Cloudflare et un projet OpenAI séparé. Fixer un budget et des alertes de consommation ; un budget/alerte ne constitue pas forcément un plafond ferme.
2. Installer Wrangler avec npm, s'authentifier (sur le poste personnel), puis depuis `tutor-worker` définir les secrets via `npx wrangler secret put OPENAI_API_KEY` et `npx wrangler secret put TUTOR_ACCESS_TOKEN`. Choisir un code long aléatoire différent de la clé API, ne jamais le committer. Aucun secret ne doit être transmis par messagerie.
3. Vérifier la disponibilité du modèle et du binding de rate limit dans le plan choisi, puis `npx wrangler deploy`. Le Worker porte la route HTTPS `/tutor`. Ne pas exposer un endpoint sans authentification. Tester une origine non autorisée, une clé d'accès invalide, une requête trop longue, le quota, puis un appel réel minimal.
4. Dans la page professeur, saisir l'URL exacte du Worker et le code d'accès. Le navigateur conserve ces valeurs en mémoire seulement. La clé OpenAI reste côté serveur. Les questions et réponses passent par OpenAI ; ne jamais y introduire de données CERN non autorisées ni de données personnelles.
5. Pour une intégration multi-utilisateur, remplacer le code d’accès partagé par une authentification individuelle, quotas par compte et politique de conservation. Pour le vocal natif, une session Realtime avec jeton éphémère serveur et consentement microphone est un autre lot à implémenter et tester. Les tarifs audio sont distincts.

## Estimation de coût (24/12/2026, hypothèses)
- GPT-5.4 mini : prix indicatif $0,75 / 1 M tokens d'entrée et $4,50 / 1 M tokens de sortie. Exemple 100 questions/mois, 3 000 tokens d'entrée et 600 de sortie par question : 300 000 × 0,75/1 000 000 + 60 000 × 4,50/1 000 000 = **$0,495** hors taxes, hébergement, voix, outils, raisonnement ou autres charges. Recalculer avec l'usage réel.
- GPT-Live : environ $0,05 par minute active pour les modèles tarifés ainsi ; 120 min = $6 hors autres frais. Non activé.
- Plus et API sont facturés séparément. Le mode gratuit ne requiert pas de clé ni de service extérieur supplémentaire.

Sources officielles : https://developers.openai.com/api/docs/models/gpt-5.4-mini ; https://developers.openai.com/api/docs/pricing ; https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform ; https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/ .
