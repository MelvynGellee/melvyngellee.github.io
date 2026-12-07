# Laboratoire indépendant — Blue Recruiter Edition

Cette version expérimentale reprend la direction artistique bleue du portfolio original, tout en réorganisant l'expérience pour les recruteurs.

## Lancer le site
Depuis le dossier qui contient `melvyn-portfolio-lab` :

```bash
python -m http.server 8000
```

Puis ouvrir : `http://localhost:8000/melvyn-portfolio-lab/lab/`

Si le terminal est directement ouvert dans `melvyn-portfolio-lab`, ouvrir `http://localhost:8000/lab/`.

## Ce qui a été modifié
- Nouvelle première section recruteur : identité, recherche de stage, accès direct au CV et à LinkedIn.
- Maquette 3D isométrique de level design, en palette bleue, construite avec Three.js.
- Section « Mon histoire » déplacée tout en bas.
- Fiches projets issues du contenu français d'origine, avec une colonne de lecture plus large, un trailer compact, des visuels associés aux explications, les galeries et les interactions originales.
- Slider Miro / Unity de Chromestesia conservé.
- Bouton CV ajouté dans chaque fiche projet.

Les fichiers originaux à la racine du dossier n'ont pas été modifiés. Les changements sont confinés au dossier `lab/` et à ce README.

Les bibliothèques externes (Three.js, Font Awesome, Google Fonts) nécessitent une connexion Internet.
