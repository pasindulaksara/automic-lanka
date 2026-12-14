# Automic Lanka — React Frontend

## Architecture

- `src/app/App.tsx` — application entry component; renders **only** `AppRoutes`.
- `src/app/router/AppRoutes.tsx` — complete route definitions. No page JSX in `App.tsx`.
- `src/layouts/SiteLayout.tsx` — shared header, footer, scroll restoration and motion setup.
- `src/features/<domain>/pages` — route-level pages; compose feature sections.
- `src/features/<domain>/components` — feature-owned visual elements.
- `src/features/<domain>/hooks` — business and UI state.
- `src/features/<domain>/types` — feature data contracts.
- `src/features/<domain>/utils` — pure transformations; WhatsApp quote builder.
- `src/components` — truly reusable UI/layout elements, not feature-specific pieces.
- `src/data/site.ts` — editorial data (NOT a live inventory or compatibility database).
- `src/styles` — CSS separated by responsibility, maintaining legacy cascade order; consider migrating further to colocated CSS Modules.
- `public/assets` — current approved visual concepts and brand assets.

## Run

```bash
npm install
npm run dev
npm run build
```

## Current boundaries

This is a frontend prototype. The product categories are not a stock database, the WhatsApp form does not submit to PHP, and supplier authorizations and compatible parts require business verification before publication. A PHP/MySQL API can later live in a separate `backend/` package, rather than mixing PHP inside React components.

## Refactoring rule

Keep route registration in `app/router`; UI composition in pages; state/logic in hooks; shared primitives in `components`; no new page implementations in `App.tsx`.
