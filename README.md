# Monitor Lizards studio website

The studio site is published at [monitorlizards.studio](https://monitorlizards.studio/). The root, project library, Fluid website, A Boat To Die and its leaderboard are static routes on Vercel. The interactive egg loads only when a visitor starts it.

## Local preview

With Node.js 20 or newer, run `npm run build`. Run `npm start` with Python 3 installed and open `http://127.0.0.1:4173/`. The studio build has no package dependencies. Edit pages and media in `public/`. Update the site maps when adding routes. The Fluid localization tool is `python3 scripts/build-fluid-locales.py`.

## Deploy

Link this checkout to the existing `monitor-lizards-studio` Vercel project. Run `vercel deploy` for a preview. After verifying the preview, use `vercel deploy --prod` for a release. The repository config builds the static files into `dist/`. Keep the domain and project selection explicit when releasing. The leaderboard uses its existing public service and requires the canonical website origin.

## The Egg

The interactive renderer, stylesheet and license file in `public/experiments/egg/runtime/` come from the original Pages release `5661f605342adf24d6caca34a9706eecd5b11a6b`. Its archived editable React/Three.js source and dependency lock are in `legacy/egg/`. Run the legacy package's start or build script there after installing its locked dependencies. The studio keeps the six cube-map faces and bump texture that the original scene uses. The runtime wrapper supplies the play/pause controls and a static image when WebGL is unavailable.
