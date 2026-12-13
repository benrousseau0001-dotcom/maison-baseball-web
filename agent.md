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

## Déploiement automatique sur Cloudflare Pages

Dans **Workers & Pages**, créer un projet **Pages** avec **Connect to Git**. Autoriser l’intégration GitHub et choisir le dépôt ci-dessus.

| Réglage | Valeur |
| --- | --- |
| Branche de production | `main` |
| Préréglage | Astro, ou aucun préréglage avec les valeurs ci-dessous |
| Commande de build | `npm run build` |
| Dossier de sortie | `dist` |
| Dossier racine | Racine du dépôt (champ vide) |
| Variable de build | `NODE_VERSION=22.24.0` si la version `.nvmrc` n’est pas utilisée |
| Déploiements automatiques | Activés sur `main`; aperçus sur les autres branches |

Après la première compilation, vérifier l’adresse `*.pages.dev`, puis le statut du déploiement au push suivant. L’intégration Cloudflare déclenche directement les builds; elle ne nécessite pas de workflow GitHub Actions.

## Vérifications et limites de la préversion

- L’offre est destinée aux **8 à 13 ans**, à **60 $ CA pour 90 jours**, en un paiement sans renouvellement automatique.
- Sur mobile et ordinateur : vérifier le menu, les boutons, les filtres de la boutique, l’ajout au panier et ses totaux, la sélection des 20 capsules, les coches et la persistance locale de la progression.
- Les routes d’abonnement, de panier, de capsules, de compte et de reçu sont des écrans de démonstration. Ils ne fournissent ni paiement, ni restriction d’accès, ni vidéo réelle, ni facture officielle. Utiliser des données fictives seulement. Le formulaire de contact est désactivé et l’adresse courriel reste à confirmer; les prix de la boutique et les textes de lancement restent à valider.
- Les maquettes d’origine sont dans `../maquettes/` dans le workspace. Le dépôt du site ne dépend pas de ce dossier pour compiler.
