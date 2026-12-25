# Outlet Management Admin Panel (Phase 1)

React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide + React Router + Vite PWA.

## Run locally

Requirements: Node.js 18+ and Yarn 1.x.

```bash
cd frontend
yarn install
yarn dev          # http://localhost:3000
```

Other scripts:

```bash
yarn build        # type-check (tsc) + production build into ./build
yarn preview      # serve the production build on port 3000 (PWA/service worker active)
yarn typecheck    # TypeScript only
```

Sign in with any valid email and a password of 6+ characters (placeholder, no real authentication yet).

## Rebranding

Edit `agencyName` in `src/utils/appConfig.ts`. It updates the page title, sidebar, login page and the PWA manifest
(app name, short name). To change the home-screen icon, replace the PNGs in `public/icons/`.

## Install as an app

- iPhone: open in Safari → Share → Add to Home Screen.
- Android: open in Chrome → menu → Install app.

## Structure

```
src/
  assets/            static assets imported by code
  components/
    ui/              shadcn/ui primitives
    layout/          sidebar, header, mobile navigation
    dashboard/       summary cards, overview, recent lists
    shops/           directory table, mobile cards, filters, details sheet
    imports/         dropzone, file info, instructions, preview, history table
    verification/    counts, queue list, verify button and dialog
    common/          shared UI (page header, states, pagination, badges)
  pages/             one file per route
  routes/            route table and protected route
  hooks/             useAsync, useOutletTable, useShopActions
  services/          data access (mock data now, Firebase later)
  types/             shared TypeScript types
  utils/             config, formatting, filtering, validation
  styles/            global CSS and theme tokens
```

All mock data lives in `src/services/mock/`. Pages only call the service functions in `src/services/`, so they can
be switched to Firebase without touching the UI.

## Not included yet

Firebase, real authentication, Excel parsing, verification logic, Google Maps and the staff application.
