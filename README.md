# Accessibilité

## Guides et outils d'aide à la vérification de l'accessibilité numérique du BPNM

Un ensemble de ressources pratiques destinées à accompagner les équipes dans le contrôle et l'amélioration de l'accessibilité de leurs interfaces numériques. Il comprend des guides méthodologiques présentant les critères RGAA applicables, des grilles de vérification simplifiées pour les tests de premier niveau, ainsi que des outils facilitant le repérage des non-conformités les plus courantes

## Publier une version

Les versions suivent le format `vMAJEUR.MINEUR.CORRECTIF` :

- **MAJEUR** : refonte ou changement important de l'organisation du site ;
- **MINEUR** : nouveau guide, nouvel outil ou nouvelle section ;
- **CORRECTIF** : correction de contenu, de lien ou de mise en forme.

Le numéro de version affiché dans le pied de page de chaque page est défini dans `version.js`.

Pour publier une version :

1. Mettre à jour `VERSION` dans `version.js` (par exemple `'v1.1.0'`) via une PR, puis la fusionner.
2. Depuis `main` à jour, poser le tag et le pousser :

```sh
git switch main && git pull
git tag v1.1.0
git push origin v1.1.0
```

Le workflow « Release » vérifie que le tag correspond à `version.js`, relance les vérifications (HTML, liens, accessibilité), puis crée la release GitHub. Ses notes sont générées à partir des PR fusionnées depuis la version précédente et classées selon leur label : `enhancement` (Nouveautés), `bug` (Corrections), `documentation` (Documentation) ; les autres PR vont dans Maintenance.

## Contacts : 

### Johanna Daniel 
E-mail: johanna.daniel@interieur.gouv.fr
### Henri Gauffriau 
E-mail: henri.gauffriau@interieur.gouv.fr
