# AGENTS.md

## Tech Stack

- Next.js 16 (App Router, static export), React 19, TypeScript 6, Node 24.10.0, pnpm 10.33.2 (CI-pinned), Just.
- Tailwind CSS v4 (`@tailwindcss/postcss`), `tw-animate-css`, ShadCN (`new-york`, lucide icons),
  `class-variance-authority` / `clsx` / `tailwind-merge`.
- ESLint 9 (`eslint-config-next`), Prettier 3 with `@trivago/prettier-plugin-sort-imports`.
- Jest 30 (`next/jest.js`, jsdom) + Testing Library for unit tests; Playwright for E2E.
- `@embedpdf/react-pdf-viewer` (PDF viewer).
- PostHog (`posthog-js`), Vercel Analytics (`@vercel/analytics`), Vercel Speed Insights (`@vercel/speed-insights`);
  hosted on Vercel.

## Project shape

- Single Next.js 16 App Router app, **not** a monorepo: `pnpm-workspace.yaml` only holds pnpm 10 `allowBuilds`
  approvals.
- `next.config.ts` sets `output: "export"` and `images: { unoptimized: true }` — static site in `out/`, no API
  routes/server runtime. `app/sitemap.ts` requires `export const dynamic = "force-static"` for export compatibility.
- Routes: `/`, `/research`, `/uses`, `/links`, `app/not-found.tsx`. `app/layout.tsx` wraps the app in `AccentProvider` →
  `ThemeProvider` with `NavHeader`/`Footer`. ShadCN config in `components.json` (new-york, lucide, Tailwind v4).

## Commands (pnpm + Just)

- `just --list` lists shortcuts; CI pins Node `24.10.0` / pnpm `10.33.2`.
- `pnpm run dev` (localhost:3000), `pnpm run build`, `pnpm run start` — `start` runs `npx serve@latest out`, **not**
  `next start`. Also `just run -t dev|build|start`.
- `just format [path]` / `pnpm prettier -w --config .prettierrc <path>`: `.prettierrc` enforces import sorting via
  `@trivago/prettier-plugin-sort-imports`; CI does not check formatting.
- `pnpm run lint`, `pnpm run jest`, `pnpm run e2e`, `pnpm run e2e:report`. `just test` runs
  `pnpm run jest ; pnpm run e2e` (both run even if one fails).
- No typecheck script and no `tsc` in CI; run `pnpm exec tsc --noEmit` manually.
- CI `sanity-check.yml` (push/PR to `main`) runs only `pnpm lint` + `pnpm jest`, and only triggers on `**/*.ts`,
  `**/*.tsx`, `**/*.mjs`, `tsconfig.json`, or the workflow itself — CSS/JSON/markdown-only changes get no CI check.
  `e2e.yml` is manual `workflow_dispatch` only.
- `just bump <major|minor|patch> [--dry-run]` wraps `pnpm version` (version commit + `vX.Y.Z` tag).

## Tests

- Jest (`jest.config.ts`): `next/jest.js`, jsdom, `@/` → repo root, `__tests__/e2e/` excluded. `jest.setup.ts` globally
  mocks `@vercel/speed-insights/next`. Single file: `pnpm run jest __tests__/pages/homepage.test.tsx`; coverage:
  `pnpm run jest --coverage` (`just jest -c`).
- Mock `@/components/ui/PDFViewer` in unit tests (lazy `next/dynamic` + pdf.js); `ViewCounter`/`CommitTracker` tests
  mutate and restore `process.env.NEXT_PUBLIC_ENV`; components using `useTheme`/`useAccent` need those providers in
  wrappers.
- Playwright (`playwright.config.ts`): `__tests__/e2e/navigation.spec.ts`, chromium/firefox/webkit, baseURL
  `http://localhost:3000`, auto-starts `pnpm run dev` (reuses an existing local server; CI does not). Install browsers
  with `pnpm exec playwright install` (CI uses `--with-deps`). Network access is needed for `next dev` to fetch Google
  Fonts (`next/font/google` in `app/layout.tsx`) and for the external banner script. HTML reporter via
  `pnpm run e2e:report`; retries and `forbidOnly` are CI-only.

## Env & runtime quirks

- `.env.local` is gitignored; vars used: `NEXT_PUBLIC_ENV` (`prod` / `staging` / anything else = dev),
  `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, `GH_KEY`, `NEXT_PUBLIC_SITE_URL` (sitemap base URL fallback).
- `NEXT_PUBLIC_ENV === "prod"` gates analytics: `instrumentation-client.ts` opts out of PostHog capture/session
  recording otherwise; `ViewCounter` (Abacus) and `CommitTracker` (GitHub API with `Authorization: GH_KEY`) only fetch
  in prod; `staging` displays `[STAGING MODE]`, other values `[DEV MODE]`.
- Theme, accent, and SoundCloud color checkbox persist in **`sessionStorage`** (`theme`, `accent`, `sc-color-checkbox`),
  not `localStorage`; they survive reload in the same tab but not new sessions (README's "persists on reload" is
  session-only). `ThemeContext` sets `<html data-theme="<theme>-<variant>">` (variants in `THEME_VARIANTS`);
  `AccentContext` sets `--accent`, `--sc-color`, `--scrollbar-thumb`. Theme CSS lives in `app/themes/*.css`, imported by
  `app/globals.css`.
- `components/ui/PDFViewer.tsx` deliberately lazy-loads `PDFViewerInner.tsx` via `next/dynamic({ ssr: false })`; keep
  `ZoomMode` out of the wrapper so the heavy viewer stays out of the main bundle. `vercel.json` caches `/static/PDFs/*`
  for 1 day.
