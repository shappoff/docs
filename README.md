# docs

Static site on Next.js (SSG), built with GitHub Actions and deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static files are written to `out/`.

For a GitHub Pages–compatible build (with `basePath` `/docs`):

```bash
$env:GITHUB_PAGES="true"; npm run build
```

## Deploy

Push to `main` triggers `.github/workflows/deploy.yml`.

Site URL: https://shappoff.github.io/docs/

In the repository settings, set **Pages → Source** to **GitHub Actions**.
