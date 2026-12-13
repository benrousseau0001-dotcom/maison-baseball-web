# Design system — Maison Baseball

Direction visuelle « Nuit de match » : marine profond, orange, ambiance stade nocturne. Les variables partagées sont dans [`src/styles/global.css`](src/styles/global.css).

| Usage | Variable | Valeur |
| --- | --- | --- |
| Fond principal et texte sur bouton orange | `--marine` | `#0D1B2A` |
| Fonds des cartes et bordures de séparation | `--marine-2` | `#1B3A5C` |
| En-tête, pied et bandeaux sombres | `--surface-dark` | `#0A1520` |
| Écran du lecteur | `--player-dark` | `#050B12` |
| Boutons principaux, prix, sélection | `--orange` | `#F97316` |
| Liens et détails | `--orange-clair` | `#FB923C` |
| Texte principal | `--white` | `#FFFFFF` |
| Texte secondaire | `--texte-doux` | `#CBD5E1` |
| État vu et accès actif | `--vert` | `#34D399` |
| Erreur et déconnexion | `--rouge` | `#F87171` |
| Bordure de carte | `--border-card` | Blanc à 14 %, 1 px |

## Typographie

- **Oswald** 500–700 : titres, logo, prix et repères numériques. Les titres de section privilégient les majuscules. Le logo est en italique, « Maison » blanc et « Baseball » orange.
- **Inter** 400, 600 et 700 : texte, navigation, formulaires et boutons.
- Titres principaux : environ 26–46 px selon la page et l’écran. Texte courant : 14–18 px. Navigation et petits libellés : 11–13 px, avec lettres espacées.

## Espacements, composants et adaptation

- Échelle de base : 4, 8, 12, 16, 24, 40 et 60 px (`--space-1` à `--space-7`). Les sections reprennent les proportions des maquettes : généralement 40–75 px en vertical, 20–24 px de marge intérieure latérale sur mobile.
- Cartes : rayon de 12–16 px, généralement 14 px; marge intérieure de 16–28 px. Boutons principaux : rayon de 8–10 px, orange sur marine. Variante secondaire : fond transparent et bordure. Les boutons du compte et les badges utilisent un rayon pilule.
- `Header`, `Footer`, `Hero`, `CallToAction`, `ButtonLink`, `ProductCard` et `CapsuleRows` sont dans `src/components/`. Les adaptations de mise en page sont dans les pages qui les utilisent.
- La navigation se replie sous 1 000 px. Sous 900 px, le lecteur passe avant la liste des capsules. Les icônes sont des SVG en contour et les contrôles au clavier ont un indicateur de focus.
