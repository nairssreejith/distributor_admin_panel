# PRD – Outlet Management Admin Panel (Phase 1)

## Original problem statement
Act as a senior full-stack engineer and UI/UX architect. Build a professional, modern, responsive Outlet Management Admin Panel for a single distribution agency. PHASE 1: PROJECT FOUNDATION — React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React, React Router, Vite PWA plugin. Enterprise light theme with navy accents. Responsive PWA (manifest, icons, standalone, iOS meta, Android install, touch-friendly). Routes: /login, /admin/dashboard, /admin/shops, /admin/import, /admin/verification, /admin/import-history, /admin/settings. Collapsible sidebar, mobile nav, header. Login UI (no real auth). Dashboard placeholder cards (Total, Verified, Pending, Not Submitted), recent updates, verification overview, recent imports; mock data isolated for Firebase later. Shop directory table (12 columns) → mobile cards, search/filter/sort/pagination/details, placeholder Verify. Excel import UI (.xlsx/.xls, drag-drop, browse, instructions, file info, preview placeholder). Verification page (counts, search, filters, listing; whole-shop verification in one action). Import history (file, date, total, inserted, updated, skipped, failed). Settings (agency, admin profile, app info). Modular src structure. No Firebase, Excel processing, verification logic, Google Maps or staff app.

User choices: agency name "ABC" as editable variable; any valid email/password opens panel; UAE based (+971 phone format, DD/MM/YYYY).

## Architecture
- Frontend only: Vite 6 + React 19 + TS (strict), Tailwind 3, shadcn (typed .tsx primitives), React Router 7, vite-plugin-pwa (generateSW, app-shell only).
- `src/utils/appConfig.ts` = single source for agency name (title, UI, manifest).
- `src/services/*` data access; mock data in `src/services/mock/` (fixed base date 2026-12-25).
- Build output: `frontend/build`. Dev SW disabled; SW active in production build.

## Implemented (2026-12-25)
- All 7 routes + 404, protected route (sessionStorage placeholder session), logout.
- Collapsible sidebar, mobile drawer + bottom nav, header with breadcrumb and user menu.
- Dashboard, Shops (table/cards, filters, sort, pagination, details sheet, photo zoom), Import (dropzone/validation/file info/preview placeholder), Verification (count tabs, list, verify dialog), Import history (table/cards, search), Settings.
- PWA manifest, icons (192/512/maskable/apple-touch), iOS meta tags.
- Production build (`tsc && vite build`) passes.

## Backlog
- P0: Firebase Auth + Firestore data wiring; real whole-shop verification write.
- P1: Excel parsing + preview + upsert by Outlet Code; import report download; Google Maps location.
- P2: Persist settings; cross-tab session; extra sortable columns; 25 rows/page option; image load-error fallback; brand logo link to dashboard; dashboard cards linking to filtered directory.
