# Portfolio · Simo Alami

[**Ouvrir le portfolio ↗**](https://simo012345.github.io/) · [CV en français](https://simo012345.github.io/cv/) · [English résumé](https://simo012345.github.io/cv/en/)

Le site présente mes projets en français et en anglais. Chaque fiche relie un choix de conception à sa mise en œuvre, des décors de [Toubkal](https://simo012345.github.io/#toubkal) aux combats d’[ENSO](https://simo012345.github.io/#enso).

[Découvrir Last Bus Out](https://simo012345.github.io/#last-bus-out) · [Explorer F1-Jedi](https://simo012345.github.io/#f1-jedi)

## Prévisualiser une modification

Depuis la racine du dépôt, lancez un serveur local avec Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Ouvrez [la page locale](http://127.0.0.1:8000/), changez de langue et rechargez une fiche avec son adresse directe, par exemple `/#last-bus-out`.

## Mettre le site à jour

- [index.html](index.html) définit la structure de la page et les métadonnées de partage.
- [site.js](assets/site.js) contient les textes bilingues, les fiches de projets et la navigation. Ajoutez les captures dans `GAL` avec leur chemin relatif à `assets/`, sans extension `.jpg`.
- [site.css](assets/site.css) regroupe les styles, les animations et la mise en page mobile.
- [assets](assets) contient les illustrations, les captures et les PDF proposés au téléchargement.
- [cv](cv) regroupe les versions imprimables du CV en français et en anglais.

Conservez les identifiants des fiches lors d’un changement de titre. Le profil GitHub utilise ces identifiants dans ses liens.
