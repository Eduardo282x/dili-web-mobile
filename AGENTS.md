# AGENTS.md

## Project

Dili is a transport app connecting passengers and drivers, built as a Turborepo monorepo with pnpm. User-facing views are mobile-first and mirrored between web and mobile; only the web app has a support/monitoring admin area.

## Workspace facts

- Use pnpm only. Do not run npm, yarn, or bun, and do not commit other lockfiles.
- Workspace packages: `@dili/web` (`apps/web`), `@dili/mobile` (`apps/mobile`), `@dili/shared` (`packages/shared`).
- `@dili/shared` is source-only: its `exports` point at `src/*.ts`, consumed directly by Vite and Metro. Do not add a build step or `dist` entrypoints without updating both apps.
- Expo SDK 58 auto-configures Metro for pnpm monorepos (isolated dependencies). Do not add a custom `metro.config.js` unless a specific resolution problem requires it.
- Keep React at `19.3.0` in every workspace (Expo SDK 58 constraint). `react-dom` is also pinned to `19.3.0` in web and mobile so pnpm resolves Expo's optional peer cleanly.
- API base URL is configured per app entrypoint with `configureApiClient`: `VITE_API_URL` in `apps/web/src/main.tsx` (default `/api`) and `EXPO_PUBLIC_API_URL` in `apps/mobile/App.tsx` (default `http://localhost:3000/api`). Shared services use `getApiClient()`.

## Architecture

- `apps/web`: React + Vite SPA using React Router. The only app with admin/support screens (`/admin`).
- `apps/mobile`: Expo blank TypeScript app (`index.ts` -> `App.tsx`, screens in `src/screens`). Mirrors user-facing web views; do not add admin screens here.
- `packages/shared`: platform-agnostic API services, Zod contracts, Zustand stores, and TanStack Query hooks. Do not put DOM or React Native APIs here.
- Real-time location uses the Socket.IO client (`socket.io-client` is installed in web and mobile, not wired yet).
- Maps: `leaflet`, `react-leaflet`, and `@types/leaflet` are installed in `apps/web` (no map UI yet). Use Leaflet + OpenStreetMap tiles in `apps/web` only; Leaflet is DOM-only, so mobile maps must use an RN-compatible solution in `apps/mobile`.

## Libraries

- Web: Tailwind CSS v4 (`@tailwindcss/vite`), React Router, React Hook Form + `@hookform/resolvers`, Zod, Axios, TanStack Query, Zustand, React Icons, Leaflet + React Leaflet.
- Mobile: reuses React Hook Form, `@hookform/resolvers`, Zod, Axios, TanStack Query, and Zustand. Use React Native-compatible equivalents for web-only packages (router, icons, styling) instead of importing web packages.

## Domain module convention

Follow the implemented `users` pattern for every new domain (for example `drivers`, `trips`):

- `packages/shared/src/services/<domain>/`
  - `<domain>.services.ts`: Axios API calls only.
  - `<domain>.interfaces.ts`: Zod schemas and TypeScript types.
  - `<domain>.store.ts`: Zustand state for filters and forms.
  - `<domain>.hook.ts`: TanStack Query hooks calling the services.
- `apps/web/src/pages/<domain>/`: `<domain>-page.tsx`, `<domain>-form.tsx`, etc.
- `apps/mobile/src/screens/<domain>/`: `<domain>-screen.tsx`, etc.

Keep layer ownership strict: services and hooks do not contain UI; stores hold filter/form state, not server data.

## Commands

Run from the repo root. Turborepo caches `build`, `lint`, and `typecheck`.

- Install: `pnpm install`
- Web dev server only: `pnpm dev`
- Mobile dev server only: `pnpm dev:mobile`
- Single workspace:
  - `pnpm --filter @dili/web dev`
  - `pnpm --filter @dili/mobile start`
  - `pnpm --filter @dili/shared typecheck`
- Checks: `pnpm typecheck` (all workspaces), `pnpm lint` (only web has oxlint so far), `pnpm check` (lint + typecheck).
- Build: `pnpm build` currently builds web only (`apps/web` has a `build` script).
- Mobile bundle smoke test: `pnpm --filter @dili/mobile exec expo export --platform android` (output goes to the ignored `dist` folder).
- No test runner is configured yet; do not document test commands until one is added.
