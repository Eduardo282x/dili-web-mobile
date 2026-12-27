# Dili

Transport app connecting passengers and drivers. Built as a pnpm + Turborepo monorepo with a React web app, an Expo React Native app, and a shared TypeScript package.

## Structure

- `apps/web`: React + Vite SPA (React Router, Tailwind CSS). Includes the support/monitoring admin area.
- `apps/mobile`: Expo React Native app for Android and iOS. Mirrors the user-facing web views.
- `packages/shared`: Platform-agnostic API services, Zod contracts, Zustand stores, and TanStack Query hooks.

## Getting started

```sh
pnpm install
pnpm dev
```

`pnpm dev` runs the Vite web app and the Expo dev server together through Turborepo. To run one app:

```sh
pnpm --filter @dili/web dev
pnpm --filter @dili/mobile start
```

For the mobile app, open the project in Expo Go, an Android emulator, or an iOS simulator.

## Commands

```sh
pnpm build       # Production build (web currently)
pnpm lint        # Lint (web currently uses oxlint)
pnpm typecheck   # TypeScript checks for all workspaces
pnpm check       # lint + typecheck
```

## Environment variables

- Web: `VITE_API_URL` (defaults to `/api`). See `apps/web/.env.example`.
- Mobile: `EXPO_PUBLIC_API_URL` (defaults to `http://localhost:3000/api`). See `apps/mobile/.env.example`.

The shared Axios client is configured in each app entrypoint via `configureApiClient`.
