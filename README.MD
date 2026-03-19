# Raphael Orsi Site

This project is a React + Vite landing page configured to run on Cloudflare Workers as a single-page application.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

Vite will print the local URL in the terminal, usually `http://localhost:5173`.

## Other commands

```bash
npm run build
npm run preview
npm run deploy
npm run lint
```

## Deploy to Cloudflare Workers

1. Authenticate Wrangler:

```bash
npx wrangler login
```

2. Deploy the application:

```bash
npm run deploy
```

The Wrangler configuration lives in `wrangler.jsonc` and uses `assets.not_found_handling = "single-page-application"` so client-side routes keep working in production.
