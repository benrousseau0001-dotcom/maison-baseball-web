# Maison Baseball — commandes et déploiement

Projet Astro statique. Depuis `maison-baseball-web/`, avec Node **22.24.0** et npm :

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Le serveur de développement écoute par défaut sur `localhost:4321`. `npm run preview` sert la compilation locale dans `dist/`.

## Relier le dépôt GitHub

Le dépôt local est initialisé sur `main`. Créer ou choisir un dépôt GitHub vide (privé pour la préversion), puis configurer son adresse :

```sh
git remote add origin https://github.com/VOTRE-COMPTE/maison-baseball-web.git
git push -u origin main
```

Pour les mises à jour :

```sh
git add .
git commit -m "Décrire la modification"
git push
```

## Déploiement automatique sur Cloudflare Workers

Le Worker `maison-baseball-web` est connecté au dépôt GitHub. [`wrangler.toml`](wrangler.toml) indique à Wrangler de publier les fichiers statiques de `dist/` générés par Astro.

| Réglage | Valeur |
| --- | --- |
| Branche de production | `main` |
| Commande de build | `npm run build` |
| Commande de déploiement | `npx wrangler deploy` |
| Dossiers de travail et de sortie | Racine du dépôt et `dist/` respectivement |
| Version de Node | `22.24.0`, définie dans `.nvmrc` |

Chaque push sur `main` déclenche un build et un déploiement via Cloudflare. Vérifier leur statut dans **Workers & Pages → maison-baseball-web**, puis ouvrir l’adresse `*.workers.dev` affichée. Pour vérifier la configuration localement sans publier, lancer `npm run build`, puis `npx wrangler deploy --dry-run`.

## Vérifications et limites de la préversion

- L’offre est destinée aux **8 à 13 ans**, à **60 $ CA pour 90 jours**, en un paiement sans renouvellement automatique.
- Sur mobile et ordinateur : vérifier le menu, les boutons, les filtres de la boutique, l’ajout au panier et ses totaux, la sélection des 20 capsules, les coches et la persistance locale de la progression.
- Les routes d’abonnement, de panier, de capsules, de compte et de reçu sont des écrans de démonstration. Ils ne fournissent ni paiement, ni restriction d’accès, ni vidéo réelle, ni facture officielle. Utiliser des données fictives seulement. Le formulaire de contact est désactivé et l’adresse courriel reste à confirmer; les prix de la boutique et les textes de lancement restent à valider.
- Les maquettes d’origine sont dans `../maquettes/` dans le workspace. Le dépôt du site ne dépend pas de ce dossier pour compiler.
