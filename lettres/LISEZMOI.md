# Lettres LIBRERY — visionneuse

Aperçu des newsletters « comme dans une app de mail » (réception, lecture, aperçu ordinateur / téléphone).
Publié sur Vercel (projet `librery-lettres`, dossier racine `lettres/`).

Ajouter une lettre :
1. `lettres/<slug>/index.html` + `lettres/<slug>/images/` (images en chemins relatifs `images/…`).
2. Ajouter une entrée en tête de `lettres.js` (objet, aperçu, date…).
3. Pousser : Vercel republie. Lien direct : `https://…/#<slug>`.

`lettres/noel-2026/build.py` régénère la lettre de Noël (`python3 build.py [url_images] [sortie]`).
