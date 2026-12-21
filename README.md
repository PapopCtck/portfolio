# PPAOP

Personal portfolio site for Papop Chattongchaikul — built as a single-page Next.js app with animated hero visuals, project highlights, and contact links.

## Features

- Built with **Next.js 16** and **React 19**, fully static
- "Neo Swiss" dark layout on a 12-column grid with **Unbounded**, **Inter Tight** and **JetBrains Mono**
- CSS-only motion: animated colour band, scroll-driven reveals, marquee. All of it respects `prefers-reduced-motion`
- Live Bangkok clock, copy-to-clipboard email, and expandable job summaries on mobile

## Tech stack

- [Next.js](https://nextjs.org/) — App Router, static generation
- [React](https://react.dev/) — UI
- [TypeScript](https://www.typescriptlang.org/) — Types
- [Tailwind CSS](https://tailwindcss.com/) v4 — Styling (`@tailwindcss/postcss`), design tokens in `app/globals.css`
- [OpenNext Cloudflare](https://opennext.js.org/cloudflare) & [Wrangler](https://developers.cloudflare.com/workers/wrangler/) — Cloudflare Workers deployment
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/) — Linting and formatting
- [pnpm](https://pnpm.io/) — Package manager

## Installation

1. Clone the repository:

```bash
git clone git@github.com:PapopCtck/portfolio.git
```

2. Go into the project directory:

```bash
cd portfolio
```

3. Install dependencies:

```bash
pnpm install
```

4. Start the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| -------- | ----------- |
| `pnpm dev` | Next.js dev server |
| `pnpm build` | Production build |
| `pnpm start` | Run production server locally |
| `pnpm lint` | ESLint |
| `pnpm preview` | OpenNext Cloudflare build + local preview |
| `pnpm deploy` | OpenNext Cloudflare build + deploy |
| `pnpm cf-typegen` | Generate `cloudflare-env.d.ts` from Wrangler |

## Project structure

```
portfolio/
├── app/                 # App Router: layout, page, metadata routes, global CSS + design tokens
├── components/ui/       # Small shared building blocks (Grain, Marquee, SectionLabel, ...)
├── config/site.ts       # Site URL, name, contact details, nav and social links
├── features/            # One folder per page section: Header, Hero, TechStack,
│                        # Experience, Values, Contact. Content lives next to each section.
├── public/              # Static assets (put the CV PDF here)
├── wrangler.jsonc       # Cloudflare Workers config for OpenNext
└── package.json
```

Path alias: `@ppaop/*` maps to the repository root (see `tsconfig.json`).

To update content, edit `config/site.ts` (contact details), `features/TechStack/constants.ts`,
`features/Experience/content.ts` and `features/Values/constants.ts`.

## Deployment (Cloudflare)

The app targets Cloudflare Workers via OpenNext. After [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) is authenticated, use `pnpm deploy` or `pnpm preview` as above. Adjust `wrangler.jsonc` and compatibility settings as needed for your account.

## Author

PapopCtck — [@PapopCtck](https://github.com/PapopCtck)

## Acknowledgments

- [Next.js documentation](https://nextjs.org/docs)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Cloudflare Workers documentation](https://developers.cloudflare.com/docs)
- [OpenNext Cloudflare](https://opennext.js.org/cloudflare)
