# Surya Portfolio

Minimal portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run build
```

## Configuration

Set this optional environment variable for canonical and social metadata URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If omitted, the app falls back to `https://surya.bitwisedharma.com`.

## Content model

Project links are defined in:

- `data/projects.ts`

## CI

GitHub Actions workflow runs lint and build on every pull request and on pushes to `main`:

- `.github/workflows/ci.yml`
