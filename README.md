# dominictracey.com — Astro + MDX starter

Modern, fast, GitHub Pages–friendly rewrite using **Astro**, **Tailwind**, and **MDX** with optional **Decap CMS**.

## Quick start
```bash
npm ci
npm run dev
```
Visit http://localhost:4321

## Build & preview
```bash
npm run build
npm run preview
```

## GitHub Pages
1. Create a repo and push this project.
2. In **Settings → Pages**, set "Build and deployment" to **GitHub Actions** (this repo includes a workflow).
3. If using a custom domain, set `public/CNAME` to your domain (`dominictracey.com`) and configure DNS to the GitHub Pages IPs.
4. The action runs on pushes to `main` and deploys the `dist/` folder.

## Content authoring
- Pages, Posts, Projects are MDX files in `src/content/...` (with typed front‑matter).
- Add images to `public/uploads` and reference with `/uploads/...`.
- Optional CMS at `/admin` uses Decap (GitHub backend). Edit `public/admin/config.yml` and set `repo: YOUR_GITHUB_USERNAME/YOUR_REPO_NAME`. You will need a GitHub OAuth App / token per Decap docs.

### Photos gallery
- Set `PUBLIC_CLOUDINARY_CLOUD_NAME` in your environment (or `.env`) and ensure Cloudinary has `image/list` access enabled.
- Update folder names in `src/lib/gallery.ts` to match your four Cloudinary folders/tags.

## Tests
- Unit: `npm test`
- E2E: `npm run test:e2e` (requires a local preview server)
- Lint/format: `npm run lint`, `npm run format`

## Tech
- Astro static output, Tailwind, MDX
- React islands for interactivity (see `ThemeToggle.jsx`)
- CI: GitHub Actions builds, tests, and deploys

## Customize
- Edit `astro.config.mjs` (`site:`) for correct canonical URL.
- Adjust navigation in `src/layouts/BaseLayout.astro`.
- Add collections/fields in `src/content/config.ts` and Decap `config.yml` to match.
