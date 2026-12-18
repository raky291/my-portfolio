# my-portfolio

Freelance web development monorepo for Alejandro López Almeida. Phase 1 is the public portfolio. Later phases add two standalone business demos. Each app keeps its own design system, typography, and components. There is no shared UI package.

## Layout

- `apps/portfolio` — portfolio site (Next.js App Router, TypeScript, Tailwind CSS)
- `apps/local-business-demo` — planned dental clinic site with online booking
- `apps/ecommerce-demo` — planned specialty coffee shop with a filterable catalog, cart, and checkout

The portfolio describes those demos today. Their live links stay empty until the apps exist.

## Requirements

- Node.js 22
- pnpm 10.33.4 (see `packageManager` in the root `package.json`)

Enable it with Corepack if needed: `corepack enable && corepack prepare pnpm@10.33.4 --activate`.

## Commands

From the repository root:

- `pnpm install` — install workspace dependencies
- `pnpm dev` — start the portfolio in development (http://localhost:3000)
- `pnpm lint` — lint through Turborepo
- `pnpm typecheck` — generate Next.js route types, then type-check
- `pnpm build` — production build through Turborepo

Run the portfolio on its own:

```bash
pnpm --filter portfolio dev
```

## Configuration

Owner contact details live in `apps/portfolio/src/config/site.ts`. The email and WhatsApp number shipped in the repo are placeholders (`contacto@example.com` and `+52 55 0000 0000`). Replace them before sharing the site. `example.com` is a reserved domain and does not receive mail.

Demo URLs are public environment variables, read in that same file:

- `NEXT_PUBLIC_LOCAL_BUSINESS_DEMO_URL` — dental clinic demo
- `NEXT_PUBLIC_ECOMMERCE_DEMO_URL` — specialty coffee shop demo

Copy the example and fill in the URLs when those apps are deployed:

```bash
cp apps/portfolio/.env.example apps/portfolio/.env.local
```

If a variable is missing, blank, or not an `http`/`https` URL, the matching project shows a “Demo en construcción” state instead of a broken link.

The contact form validates in the browser (name, business type, WhatsApp or email, and message). It does not post to a server. After a valid submit it shows a confirmation and opens WhatsApp or email with the message already written, using the contact details from `site.ts`.

## Language

Code, file names, commits, and this README are in English. Every string rendered on the portfolio is in Spanish, written for local business owners.
