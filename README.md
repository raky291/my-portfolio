# my-portfolio

Freelance web development monorepo for Alejandro López Almeida. It ships three independent Next.js apps: a public portfolio and two fictional business demos. Each app keeps its own design system, typography, and components. There is no shared UI package.

## Apps

| App | Path | Dev port | What it is |
| --- | --- | --- | --- |
| Portfolio | `apps/portfolio` | 3000 | Spanish site for local business owners: services, the two demos, process, and a contact form |
| Dental clinic | `apps/local-business-demo` | 3001 | Clínica Dental Sonrisa Clara, Del Valle: filterable services and a four-step online booking flow |
| Coffee shop | `apps/ecommerce-demo` | 3002 | Tostadora Monte Alba, Roma Norte: filterable catalog, persistent cart, and simulated checkout |

## Requirements

- Node.js 22
- pnpm 10.33.4 (see `packageManager` in the root `package.json`)

Enable it with Corepack if needed: `corepack enable && corepack prepare pnpm@10.33.4 --activate`.

## Local development

From the repository root:

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts all three apps through Turborepo:

- Portfolio: http://localhost:3000
- Dental clinic: http://localhost:3001
- Coffee shop: http://localhost:3002

With no `.env.local` files, development links the apps together. The portfolio project cards open the two demos, and each demo’s top bar links back to the portfolio. Those localhost defaults apply only when `NODE_ENV` is `development` and the matching variable is unset. A production build does not use them.

Other root commands:

```bash
pnpm build
pnpm lint
pnpm typecheck
```

Run one app:

```bash
pnpm --filter portfolio dev
pnpm --filter local-business-demo dev
pnpm --filter ecommerce-demo dev
```

Each app pins its port (`next dev -p 3000`, `3001`, or `3002`) so the three processes can run together.

## Customize the contact details

Before sharing the portfolio, edit `apps/portfolio/src/config/site.ts`:

- `contact.email` — replace `contacto@example.com`. That domain is reserved and does not receive mail.
- `contact.whatsappE164` — digits only, country code plus the local number, no plus sign and no spaces. Mexico example: `525512345678`.
- `contact.whatsappDisplay` — the number as it should appear on the page, for example `+52 55 1234 5678`.
- `owner.fullName` and `owner.shortName` — only if the name on the site should change.
- `copyrightYear` — the year shown in the footer.

The contact form validates in the browser (name, business type, WhatsApp or email, and message). It does not post to a server. After a valid submit it shows a confirmation and opens WhatsApp or email with the message already written, using the details from `site.ts`.

Clinic names, dentists, coffees, prices, and phone numbers inside the demos are fictional. They live in `apps/local-business-demo/src/content/clinic.ts` and `apps/ecommerce-demo/src/content/shop.ts`.

## Environment variables

Copy an example only when you need to override a URL:

```bash
cp apps/portfolio/.env.example apps/portfolio/.env.local
cp apps/local-business-demo/.env.example apps/local-business-demo/.env.local
cp apps/ecommerce-demo/.env.example apps/ecommerce-demo/.env.local
```

`NEXT_PUBLIC_*` values are inlined at build time. Change them, then build or redeploy again. Only `http` and `https` URLs are accepted. An invalid value is ignored and does not fall back to localhost.

| App | Variable | Development, if unset | Production, if missing or invalid |
| --- | --- | --- | --- |
| `apps/portfolio` | `NEXT_PUBLIC_LOCAL_BUSINESS_DEMO_URL` | `http://localhost:3001` | Card shows “Demo en construcción” |
| `apps/portfolio` | `NEXT_PUBLIC_ECOMMERCE_DEMO_URL` | `http://localhost:3002` | Card shows “Demo en construcción” |
| `apps/local-business-demo` | `NEXT_PUBLIC_PORTFOLIO_URL` | `http://localhost:3000` | Banner stays visible and is not a link |
| `apps/ecommerce-demo` | `NEXT_PUBLIC_PORTFOLIO_URL` | `http://localhost:3000` | Banner stays visible and is not a link |

### Dental clinic demo

Booking does not call a server. A confirmed slot is stored in the browser under `localStorage` key `sonrisa-clara-booked-slots`, and that date and time immediately show as unavailable. A few sample holds are also marked unavailable so the calendar is not empty; those samples are not written to storage.

### Specialty coffee demo

Checkout does not call a server and does not collect card numbers. The cart is stored in the browser under `localStorage` key `monte-alba-cart`. A completed demo order clears that cart and shows a confirmation code on screen. Home delivery costs 89 MXN and is free from 699 MXN. Store pickup is free.

## Deploy

Do not deploy the monorepo as one site. Create three projects from this repository (Vercel is the straightforward host). For each project:

1. Framework preset: Next.js.
2. Root Directory: `apps/portfolio`, `apps/local-business-demo`, or `apps/ecommerce-demo`.
3. Include source files outside the root directory, so the install can see the workspace root and `pnpm-lock.yaml`.
4. Package manager: pnpm. The install runs from the repository root. The build command can stay the package script, `next build`.
5. Set that app’s environment variables from the table above before the first production build.

Suggested order:

1. Deploy both demos. Until `NEXT_PUBLIC_PORTFOLIO_URL` is set, each banner stays unlinked.
2. Deploy the portfolio with both demo URLs set to the deployed demo origins.
3. Set `NEXT_PUBLIC_PORTFOLIO_URL` on each demo to the deployed portfolio origin and redeploy those two projects.

Production never substitutes `localhost`. After changing a `NEXT_PUBLIC_*` variable, redeploy that project so the new value is baked into the build.

## Language

Code, file names, commits, and this README are in English. Every string rendered on the portfolio is in Spanish, written for local business owners. Every string rendered on the dental clinic demo is in Spanish, written for patients. Every string rendered on the coffee shop demo is in Spanish, written for customers in Mexico.
