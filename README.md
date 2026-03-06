# imovethings marketing site

Premium, static marketing site for **imovethings** built with:

- Vite
- React + TypeScript
- Tailwind CSS

This project is frontend-only and GitHub Pages friendly.

## Run locally

```bash
npm install
npm run dev
```

## Build

Standard build:

```bash
npm run build
```

GitHub Pages project-site build (repo name path prefix):

```bash
npm run build:gh
```

## Quote/contact flow (no backend)

The quote form is client-side only and currently opens a prefilled `mailto:` draft to:

- `Dave@imovethings.com`

Business and form settings are centralized in:

- `src/config/site.ts`

You can later switch `form.mode` from `"mailto"` to `"external"` and set `externalEndpoint` if you want to plug in a third-party form provider.

## GitHub Pages deployment

### Option A: Manual deploy

1. Build for project-site path:
   ```bash
   npm run build:gh
   ```
2. Publish the `dist/` folder using your preferred GitHub Pages workflow.

### Option B: GitHub Actions Pages workflow

Use a workflow that:

1. Runs `npm ci`
2. Runs `npm run build:gh`
3. Uploads `dist/` as Pages artifact
4. Deploys with `actions/deploy-pages`

## Custom domain + CNAME support

If you use a custom domain, create this file before building:

- `public/CNAME`

The file should contain only your domain, for example:

```txt
www.yourdomain.com
```

At build time, everything in `public/` is copied into `dist/`, so your CNAME will be included automatically.

Starter template file included:

- `public/CNAME.example`

## SEO notes

- Title and meta description included in `index.html`
- Open Graph tags included
- Canonical placeholder included
- LocalBusiness structured data included using known facts only
