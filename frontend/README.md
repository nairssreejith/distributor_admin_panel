# Outlet Management Admin Panel

React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Lucide + React Router + Vite PWA, backed by Firebase
Authentication, Cloud Firestore and Firebase Storage.

## Run locally

Requirements: Node.js 18+ and Yarn 1.x.

```bash
cd frontend
cp .env.example .env.local   # then fill in VITE_FIREBASE_API_KEY
yarn install
yarn dev          # http://localhost:3000
```

Other scripts:

```bash
yarn build        # type-check (tsc) + production build into ./build
yarn preview      # serve the production build on port 3000 (PWA/service worker active)
yarn typecheck    # TypeScript only
```

Sign in with a Firebase email/password account that has an active `admins/{uid}` document (see below).

## Firebase setup

1. In the [Firebase console](https://console.firebase.google.com/) open project `distributor-admin-panel`.
2. **Authentication → Sign-in method** → enable **Email/Password**. Public sign-up is not offered in the app.
3. Create **Cloud Firestore** (production mode) and **Storage**.
4. **Authentication → Users → Add user** for each administrator and copy the user's **UID**.
5. **Firestore → Data → Start collection `admins`** → document ID = that UID:
   ```json
   { "email": "admin@example.com", "role": "admin", "isActive": true }
   ```
   Optional fields: `displayName`, `phone`. Admin documents can only be created in the console or with the Admin
   SDK; the security rules block every client write to `admins`, so nobody can grant themselves access.
6. Deploy the rules and indexes (from the repository root):
   ```bash
   npm i -g firebase-tools     # or: yarn global add firebase-tools
   firebase login
   firebase deploy --only firestore:rules,firestore:indexes,storage
   ```
   Alternatively paste `firestore.rules` into **Firestore → Rules** and `storage.rules` into **Storage → Rules**
   and click **Publish**.
7. Set `isActive: false` on an admin document to revoke access (takes effect on the next sign-in or reload).

### Environment variables

| Variable | Example |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | web API key from Project settings → Your apps |
| `VITE_FIREBASE_AUTH_DOMAIN` | `distributor-admin-panel.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `distributor-admin-panel` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `distributor-admin-panel.firebasestorage.app` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `536925434712` |
| `VITE_FIREBASE_APP_ID` | `1:536925434712:web:4d8c8d897c7b681bc06b2d` |

These are public web identifiers; data is protected by the security rules. Never commit `.env` files, service
account JSON or private keys (all are git-ignored). The app refuses to start if a variable is missing.

## Database schema

| Path | Purpose |
| --- | --- |
| `admins/{uid}` | `email`, `role: "admin"`, `isActive`, optional `displayName`, `phone` |
| `shops/{outletCode}` | `outletCode`, `masterData`, `shopDetails`, `location`, `verification`, `createdAt`, `updatedAt`, `lastStaffUpdateAt` |
| `importHistory/{importId}` | `fileName`, `totalRecords`, `newRecords`, `updatedRecords`, `skippedRecords`, `failedRecords`, `importedBy {uid,email}`, `importedAt`, `importStatus` |
| `auditLogs/{logId}` | `action`, `outletCode`, `outletName`, `performedBy {uid,email}`, `timestamp`, `details` (append-only) |

`shops` groups: `masterData` (outletName, customerHierarchy, channelName, subChannelName, salesmanName, routeName) is
filled by Excel imports; `shopDetails` (owner, phone, shopType, photo URL/path, submittedAt/By) and `location` are
reserved for the future staff app; `verification` (isVerified, verifiedBy, verifiedAt) is admin-only.
TypeScript interfaces live in `src/types/firestore.ts`.

Storage: one photo per outlet at `shops/{outletCode}/shop_photo` (image only, < 5 MB). Its URL and path are stored in
`shopDetails.shopPhotoUrl` / `shopDetails.shopPhotoPath`. Uploading is not implemented yet.

### Security rules summary

- Unauthenticated access is denied everywhere; unknown paths are denied.
- Only users with an `admins/{uid}` document where `role == "admin"` and `isActive == true` can read/write shops,
  import history, audit logs and shop photos.
- `admins` cannot be written from any client; users can read only their own record.
- `shops` writes are schema-checked; `createdAt` is immutable and timestamps must be server time.
- `auditLogs` are append-only, and `performedBy` must be the caller.
- Staff permissions will be added in a later phase.

## Services

| File | Responsibility |
| --- | --- |
| `services/firebase/config.ts` | initialises Firebase from env vars, local auth persistence |
| `services/authService.ts` | sign-in, admin check, logout, auth listener, error mapping |
| `services/shopService.ts` | list/get shops, `upsertMasterData`, Firestore → UI mapping |
| `services/importHistoryService.ts` | list/create import history |
| `services/auditLogService.ts` | append and list audit logs |
| `services/storageService.ts` | shop photo paths and download URLs |

Dashboard, directory, verification and import history screens still use the sample data in `src/services/mock/`
until Excel import is implemented.

## Deployment

```bash
yarn build                  # outputs ./build (static SPA + service worker)
```

Host `build/` on any static host (Firebase Hosting, Vercel, Netlify) with an SPA fallback to `index.html`, and set
the `VITE_FIREBASE_*` variables in the host's build environment. Add the production domain under
**Authentication → Settings → Authorized domains**.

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
  hooks/             useAuth (AuthProvider), useAsync, useOutletTable, useShopActions
  services/          Firebase services + mock data for screens not yet connected
  types/             shared TypeScript types
  utils/             config, formatting, filtering, validation
  styles/            global CSS and theme tokens
```

All mock data lives in `src/services/mock/`. Pages only call the service functions in `src/services/`, so they can
be switched to Firebase without touching the UI.

## Not included yet

Excel parsing, verification logic, photo uploads, Google Maps and the staff application.
