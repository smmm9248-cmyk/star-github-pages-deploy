# GitHub Pages Deploy Guide

This project is ready for static deployment after media optimization.

## Prepared Package

- Upload package: `C:\Users\Acer\Documents\star-github-pages-deploy.zip`
- Original large media backup: `C:\Users\Acer\Documents\网页2_large_backup`

## Deploy With GitHub Web UI

1. Create a new GitHub repository.
2. Extract `C:\Users\Acer\Documents\star-github-pages-deploy.zip`.
3. Upload the extracted files and folders to the repository root.
4. Commit to the `main` branch.
5. Open repository `Settings` -> `Pages`.
6. Under `Build and deployment`, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
7. Save and wait for GitHub Pages to publish.

## Entry URLs

After Pages is ready, use:

- `/index.html`
- `/products.html`
- `/product.html?id=cosmic`
- `/take-off.html`
- `/touch-down.html`
- `/high-point.html`

## Current Deploy Checks

- No file under `assets/` is larger than 25 MB.
- Background music uses `assets/audio/star-bg-loop.mp3`.
- Loading videos include a poster image.
- `npm run build` passes locally.
