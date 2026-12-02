# CreatorBridge — Cloudflare Workers

A responsive Next.js website for a creator collaboration agency. This project is configured for **Cloudflare Workers using the OpenNext Cloudflare adapter** (`@opennextjs/cloudflare`). It does not use Vercel deployment APIs or configuration.

## Prerequisites

- Node.js 20. (Use a current Node.js LTS release.)
- npm
- A Cloudflare account (the free Workers plan may be sufficient; review current limits)

## 1. Install dependencies

Open a terminal in the `creatorbridge` project directory and run:

```bash
npm install
```

## 2. Run locally for development

```bash
npm run dev
```

Open <http://localhost:3000>. This uses Next.js's local development server.

## 3. Preview in the Cloudflare Workers runtime

Build and run the app using Wrangler / the Workers runtime:

```bash
npm run preview
```

This is the recommended final check before deploying. It builds with OpenNext and runs a local Worker preview.

## 4. Deploy to Cloudflare Workers

First, authenticate Wrangler with your Cloudflare account:

```bash
npx wrangler login
```

Then deploy:

```bash
npm run deploy
```

The OpenNext CLI builds the Next.js project and deploys the Worker. Follow the Wrangler prompts if this is your first deployment or if your account needs project setup. The resulting site will be available at your Workers `workers.dev` URL if that route is enabled.

## Optional: upload a version without activating it

```bash
npm run upload
```

## Optional: generate Cloudflare environment types

```bash
npm run cf-typegen
```

This creates `cloudflare-env.d.ts` for bindings defined in Wrangler configuration.

## Configuration files

- `open-next.config.ts` — OpenNext Cloudflare adapter setup.
- `wrangler.jsonc` — Worker name, entry point, compatibility flags, static assets, and observability.
- `package.json` — Cloudflare preview, deploy, upload, and type-generation scripts.
- `app/config.ts` — edit the agency email, social URLs, and website address before launch.

## Contact form and production checklist

- Configure the real contact email and social URLs in `app/config.ts`.
- The current form fallback uses a visitor's email client (`mailto`) and is **not** a server-side form service. Configure Formspree, Google Forms, or your own backend for reliable lead collection.
- Update the sitemap and canonical website URL to your live domain.
- Publish accurate Privacy Policy and Terms pages.
- Replace portfolio concept imagery with actual work when available; do not present illustrative concepts as completed campaigns.

## Troubleshooting

- If deployment fails, make sure you're logged into Cloudflare (`npx wrangler login`) and then retry `npm run preview` before `npm run deploy`.
- If you change Wrangler bindings, regenerate types using `npm run cf-typegen`.
- Review Cloudflare Worker limits and the OpenNext adapter's supported features before adding features that depend on Node.js APIs or persistent caching.

## Official documentation

- OpenNext on Cloudflare: <https://opennext.js.org/cloudflare>
- Cloudflare Workers OpenNext guide: <https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/>
