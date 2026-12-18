# my-portfolio

Freelance web development monorepo for Alejandro López Almeida. Phase 1 is the public portfolio. Phase 2 is a standalone dental clinic demo with online booking. Phase 3 is a standalone specialty coffee shop with a catalog, cart, and simulated checkout. Each app keeps its own design system, typography, and components. There is no shared UI package.

## Layout

- `apps/portfolio` — portfolio site (Next.js App Router, TypeScript, Tailwind CSS), development port `3000`
- `apps/local-business-demo` — fictional dental clinic with filterable services and online booking (Next.js App Router, TypeScript, Tailwind CSS), development port `3001`
- `apps/ecommerce-demo` — fictional specialty coffee roastery with a filterable catalog, persistent cart, and simulated checkout (Next.js App Router, TypeScript, Tailwind CSS), development port `3002`

The portfolio describes those demos. A project card links out only when its public URL is configured.

## Requirements

- Node.js 22
- pnpm 10.33.4 (see `packageManager` in the root `package.json`)

Enable it with Corepack if needed: `corepack enable && corepack prepare pnpm@10.33.4 --activate`.

## Commands

From the repository root:

- `pnpm install` — install workspace dependencies
- `pnpm dev` — start every app that defines a dev script. The portfolio listens on http://localhost:3000, the dental clinic demo on http://localhost:3001, and the coffee shop demo on http://localhost:3002
- `pnpm lint` — lint through Turborepo
- `pnpm typecheck` — generate Next.js route types, then type-check
- `pnpm build` — production build through Turborepo

Run one app:

```bash
pnpm --filter portfolio dev
pnpm --filter local-business-demo dev
pnpm --filter ecommerce-demo dev
```

`apps/local-business-demo` uses `next dev -p 3001` and `apps/ecommerce-demo` uses `next dev -p 3002`, so all three apps can run together.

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

### Dental clinic demo

`apps/local-business-demo` reads one public environment variable:

- `NEXT_PUBLIC_PORTFOLIO_URL` — portfolio URL. When it is an `http` or `https` URL, the slim demo banner links back to the portfolio. If it is missing, blank, or not an http(s) URL, the banner stays visible and is not a link.

```bash
cp apps/local-business-demo/.env.example apps/local-business-demo/.env.local
```

The clinic name, dentists, prices, reviews, address, and phone number are fictional. Booking does not call a server. A confirmed slot is stored in the browser under `localStorage` key `sonrisa-clara-booked-slots`, and that date and time immediately show as unavailable. A few sample holds are also marked unavailable so the calendar is not empty; those samples are not written to storage.

### Specialty coffee demo

`apps/ecommerce-demo` reads one public environment variable:

- `NEXT_PUBLIC_PORTFOLIO_URL` — portfolio URL. When it is an `http` or `https` URL, the slim demo banner links back to the portfolio. If it is missing, blank, or not an http(s) URL, the banner stays visible and is not a link.

```bash
cp apps/ecommerce-demo/.env.example apps/ecommerce-demo/.env.local
```

The roastery name, coffees, prices, address, and phone number are fictional. Checkout does not call a server and does not collect card numbers. The cart is stored in the browser under `localStorage` key `monte-alba-cart`. A completed demo order clears that cart and shows a confirmation code on screen. Home delivery costs 89 MXN and is free from 699 MXN. Store pickup is free.

## Language

Code, file names, commits, and this README are in English. Every string rendered on the portfolio is in Spanish, written for local business owners. Every string rendered on the dental clinic demo is in Spanish, written for patients. Every string rendered on the coffee shop demo is in Spanish, written for customers in Mexico.
