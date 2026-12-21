# Wasif Wahlah — digital marketing portfolio

A production-ready Next.js App Router single-page portfolio for a professional digital marketing expert. Built with TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Three.js / React Three Fiber and React Hook Form + Zod.

## Run

```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint

## Edit the portfolio

Almost all visible copy lives in `src/lib/data.ts`:

- `brand` — name, role, email, phone, location and availability (currently demo contact details)
- `projects` — six empty project slots. Fill in each field and add a real `href` to show a live "View project" button.
- `testimonials` and `clients` — fictional sample proof; replace with permissioned material.
- `heroMetrics`, `analyticsData` and About stats — illustrative figures; replace with verified data.

The design uses a midnight-navy / ice-blue professional theme. Accent tokens are in `src/app/globals.css` (`--accent`, `--accent-soft`, `--ink`, `--surface`, `--paper`).

Artwork in `public/images` is locally generated, replaceable SVG placeholder art — no external image hosting required. Regenerate with `node scripts/generate-assets.mjs`.

## Contact form

`POST /api/contact` validates with the shared Zod schema, optionally forwards to `CONTACT_WEBHOOK_URL`, and stores accepted inquiries in `.data/submissions.json`. It only returns success after validation and successful persistence/delivery. Set `CONTACT_WEBHOOK_URL` in `.env.local` to deliver to a CRM; failed delivery returns a clear error instead of a fake success.

## Accessibility and performance

- Respects `prefers-reduced-motion` throughout: intro skipped, Lenis disabled, 3D canvas replaced with a CSS fallback, reveal animations disabled.
- 3D canvas is desktop-only, pauses when the tab is hidden, clamps device pixel ratio and is loaded via dynamic import with `ssr: false`.
- Semantic sections, labelled controls, focus-visible styles, keyboard-dismissible overlays/modals, and alt text on all artwork.
- Local font loading via `next/font/google`, SEO metadata, OpenGraph image, sitemap, robots and Person JSON-LD structured data.

## Existing project

The original domain-hosting marketplace in `../domain-hosting-main/next-innovations` is intentionally untouched. This directory is a separate application so its WHM-backed API, authentication, cart and portal keep working.
