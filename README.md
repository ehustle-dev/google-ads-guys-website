# Google Ads Guys — Next.js marketing site

Premium marketing website for **Google Ads Guys**, built with the App Router and configured for **Firebase Hosting** static export.

## Prerequisites

- **Node.js 20+** (includes `npm`). Install from [nodejs.org](https://nodejs.org/) if needed.

### Windows PowerShell: `npm` blocked (execution policy)

If you see *“npm.ps1 cannot be loaded because running scripts is disabled”*, either:

**Option A — use the CMD shim (no policy change):**

```powershell
cd "c:\Users\User\Desktop\Websites - Spot On\google-ads-guys"
npm.cmd install
npm.cmd run dev
```

**Option B — double‑click `dev.cmd`** in this folder (it runs `npm.cmd` for you).

**Option C — allow scripts for your user only:**

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then `npm install` / `npm run dev` work as usual in PowerShell.

### Windows: `npm warn tar zlib: incorrect data check` / corrupted `@next/swc-win32-x64-msvc`

That means the **download or npm cache** for Next’s Windows binary is bad (network glitch, antivirus, or a stuck cache entry).

**Fastest fix:** double‑click **`repair-install.cmd`** in this folder (it clears the cache, deletes `node_modules` + lockfile, and runs a fresh `npm install --prefer-online`).

**Manual (PowerShell or CMD):**

```bat
cd "c:\Users\User\Desktop\Websites - Spot On\google-ads-guys"
npm.cmd cache clean --force
rmdir /s /q node_modules
del package-lock.json
npm.cmd install --prefer-online
```

If it still fails: try another Wi‑Fi/VPN off, pause real‑time antivirus for a minute, or run the same commands again.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create your local env file from the example:

```bash
cp .env.example .env.local
```

Fill in Firebase keys only when you are ready to wire Auth (never commit real credentials).

3. Run the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build + static export to `out/` (see `next.config.ts`)
- `npm run start` — not used for static export deployments
- `npm run lint` — ESLint

## Firebase Hosting (static export)

This project uses `output: "export"` so `next build` generates a static `out/` directory compatible with Firebase Hosting.

1. Install Firebase CLI (global or dev dependency): `npm i -g firebase-tools`
2. `firebase login`
3. Update `.firebaserc` with your Firebase project id
4. Build: `npm run build`
5. Deploy: `firebase deploy --only hosting`

Notes:

- `firebase.json` serves the `out/` directory.
- `next/image` is set to `unoptimized: true` for static export compatibility.
- If you later need SSR/ISR features, you will need a different hosting strategy (for example Firebase’s web framework integration or Cloud Run).

## Auth placeholder

- `/login` includes a Firebase-ready email/password sign-in path **when** `NEXT_PUBLIC_FIREBASE_*` values exist.
- If Firebase is not configured, use **Continue with demo access** to preview `/dashboard`.
- Demo access stores a small flag in `localStorage`.

## Brand assets

Logo path: `public/logo.png` (replace/update as needed).

## SEO files

- `src/app/sitemap.ts` and `src/app/robots.ts` use `https://googleadsguys.example.com` as a placeholder base URL. Update that domain to your production URL (and match `metadataBase` in `src/app/layout.tsx`) before launch.

## Project structure (high level)

- `src/app/(marketing)/*` — public marketing routes with shared chrome (`Header`, `Footer`)
- `src/app/(auth)/*` — authentication layout (`/login`)
- `src/app/dashboard/*` — protected client workspace shell (placeholder)
- `src/components/*` — reusable UI components
