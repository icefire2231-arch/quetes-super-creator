# Quêtes Super Creator

Application web installable (PWA) : gratuite, sans store, mise à jour automatique.

## Fichiers à mettre à la racine du dépôt GitHub
- `index.html`
- `manifest.json`
- `sw.js`
- le dossier `icons/` (4 images PNG)
- le dossier `assets/` (facultatif, le logo est déjà intégré dans index.html)

## Mettre en ligne / mettre à jour
1. Dépôt GitHub > **Add file** > **Upload files** (jamais « Create new file » pour une image).
2. Glisse les fichiers et dossiers, puis **Commit changes**.
3. Settings > Pages : branche `main`, dossier `/ (root)`.

## Mises à jour
Modifier `index.html` suffit. Les personnes qui ont installé l'app voient la nouvelle version à leur prochaine ouverture
(ou un bandeau « Nouvelle version disponible » si l'app est déjà ouverte). Il n'y a rien à republier côté store.
