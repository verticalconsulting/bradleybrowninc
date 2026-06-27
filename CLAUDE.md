# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Base44-powered React application** for a custom home solutions company. It's a Vite-based frontend with React Router for page navigation, Tailwind CSS for styling, and Base44 as the backend integration platform. The app includes authentication, data management via Base44, and server-side functions for business logic.

## Quick Commands

```bash
npm run dev          # Start Vite dev server (http://localhost:5173)
npm run build        # Create production build to dist/
npm run preview      # Preview production build locally
npm run lint         # Run ESLint on components and pages
npm run lint:fix     # Auto-fix ESLint issues
npm run typecheck    # Run TypeScript type checking (jsconfig.json)
```

## Initial Setup

1. Clone the repository and navigate to the project directory
2. Run `npm install` to install dependencies
3. Create `.env.local` with:
   ```
   VITE_BASE44_APP_ID=<your-app-id>
   VITE_BASE44_APP_BASE_URL=<your-backend-url>
   ```
4. Run `npm run dev` to start the dev server at http://localhost:5173

**Note:** The `.env.local` file is critical and required for the app to connect to the Base44 backend. Get values from your Base44 project settings. Without it, the app will fail to initialize.

## Architecture & Key Files

### Page Routing

- **`src/pages.config.js`** (AUTO-GENERATED) — Controls routing and main page. Only edit `mainPage` field to change landing page. New pages in `src/pages/` are auto-registered.
- **`src/App.jsx`** — Root component. Sets up Router, Auth Provider, Query Client, and error boundaries.
- **`src/Layout.jsx`** — Wraps all pages. Contains navigation, header, footer. Receives `currentPageName` prop to highlight active nav items.
- **`src/pages/`** — Each `.jsx` file becomes a route. File name = URL path (e.g., `About.jsx` → `/about`).

**Creating a new page:** Add a `.jsx` file to `src/pages/` and it's automatically routed. No manual config needed. The file name becomes the URL path (CamelCase files become kebab-case URLs). Use `useNavigate()` from React Router to programmatically navigate.

### Component Organization

- **`src/components/ui/`** — Shadcn UI components (buttons, modals, forms, dialogs, tabs, etc.). These are headless UI primitives built on Radix UI. Copy-paste friendly, styled with Tailwind. Import and use directly: `import { Button } from '@/components/ui/button'`.
- **`src/components/`** — Business logic components (e.g., forms, cards, feature blocks). Compose UI components from `src/components/ui/` inside these. Also includes utility components like `SEOHead`, `StickyCallButton`, `BottomTabBar`.
- **`src/hooks/`** — Custom React hooks (e.g., `use-mobile` for responsive queries).
- **`src/lib/`** — Utilities and shared logic:
  - `AuthContext.jsx` — Auth state management (login, user info, public settings).
  - `app-params.js` — App configuration (ID, base URL).
  - `query-client.js` — React Query configuration.
  - `NavigationTracker.js` — Tracks page navigation and fires events.
  - `utils.js` — Helper functions (e.g., class name merging with clsx/tailwind-merge).

### Backend Integration (Base44)

- **`src/api/base44Client.js`** — Base44 SDK client instance. Used to call backend functions and manage entities.
- **`functions/`** — TypeScript backend functions executed on Base44:
  - `generateQuoteEstimate.ts` — Quote calculation logic.
  - `scheduleSiteVisit.ts` — Schedule visits.
  - `sendSMS.ts`, `notifyChatViaSMS.ts` — SMS notifications.
  - `syncTikTokData.ts` — TikTok integration.
  - `generateProTip.ts` — Generate tips for users.
  - `sitemap.ts` — Generate XML sitemap.
- These are invoked from React components using the Base44 SDK.

### Styling

- **Tailwind CSS** — Utility-first CSS framework configured in `tailwind.config.js`.
- CSS variables (HSL colors) in `src/globals.css` for theming (e.g., `--primary`, `--destructive`).
- Build imports in `src/index.css` and `src/globals.css`.

## Important Patterns

### Authentication

The app wraps everything in `<AuthProvider>` (App.jsx). Use `useAuth()` hook in components:
```javascript
const { user, isAuthenticated, authError, navigateToLogin } = useAuth();
```

Auth flow:
1. Check app public settings (what auth mode is enabled)
2. Fetch user info if logged in
3. Handle errors: `user_not_registered`, `auth_required`, etc.
4. Show appropriate UI or redirect to login

### Data Fetching

Use **React Query** for server state:
```javascript
import { useQuery } from '@tanstack/react-query';
const { data, isLoading, error } = useQuery({
  queryKey: ['my-data'],
  queryFn: async () => { /* fetch */ }
});
```
Configured in `src/lib/query-client.js`.

### Forms

Use **React Hook Form** + **Zod** for validation:
```javascript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
```

### Calling Backend Functions

Use the Base44 SDK client to invoke backend functions from components:
```javascript
import { base44 } from '@/api/base44Client';

// Call a backend function
const result = await base44.functions.call('functionName', { param1: value1 });
```

Backend functions are TypeScript files in `functions/` that run on Base44's servers. Examples:
- `generateQuoteEstimate` — Calculate service quotes
- `scheduleSiteVisit` — Book appointment
- `sendSMS` — Send SMS messages
- `syncTikTokData` — Sync TikTok content
- `generateProTip` — AI-generated tips
- `sitemap` — Generate XML sitemap

### Notifications

- **Toast notifications** — `<Toaster />` in App.jsx. Import from `sonner` (e.g., `toast.success()`).
- **Dialog/Modal** — Use Radix UI components (e.g., `<Dialog>`, `<AlertDialog>`).

## Linting & Type Checking

ESLint is configured for `src/components/**`, `src/pages/**`, and `src/Layout.jsx`. Ignores `src/lib/` and `src/components/ui/`.

Key rules:
- Unused imports → error
- Unused variables → warning (prefixed with `_` are ignored)
- React hooks rules enforced
- React in scope not required (modern JSX)

Run `npm run lint:fix` to auto-fix issues. For type safety, run `npm run typecheck`.

## SEO & Static Files

- **`public/robots.txt`** — Search engine directives.
- **`public/sitemap.xml`** — Auto-generated from `functions/sitemap.ts`.
- **`src/components/seoSchemas.jsx`** — JSON-LD schema markup for rich snippets.

Modified pages (in git status) include SEO improvements. Ensure new pages import and use `seoSchemas` for structured data.

## Publishing

- Changes are published via **Base44 Builder UI** (click "Publish").
- Pushing to the repo syncs code with the Base44 Builder.
- See README.md for detailed publish workflow.

## Troubleshooting

**App won't start / blank page:** Check that `.env.local` exists with correct `VITE_BASE44_APP_ID` and `VITE_BASE44_APP_BASE_URL` values. The app requires these to initialize.

**HMR not working:** Ensure your firewall/network allows WebSocket connections. Vite dev server uses WebSockets for hot module replacement. Restart the dev server if issues persist.

**ESLint errors:** Run `npm run lint:fix` to auto-fix most issues. Common issues: unused imports (error), unused variables (warning if prefixed with `_`).

**Type errors:** Run `npm run typecheck` to catch TypeScript issues. Uses `jsconfig.json` for config.

**Base44 connection errors:** Ensure the app is published to Base44 via the Base44 Builder UI (click "Publish"). Changes must be synced; pushing to git alone isn't enough.

## Notes

- The app uses modern ES modules (`"type": "module"` in package.json).
- Vite is configured with Base44 plugin for special handling (legacy SDK imports, HMR notifications, visual edit agent).
- Vite warnings are suppressed via `logLevel: 'error'` in vite.config.js to keep console clean.
- The app automatically wraps all pages in `<AuthProvider>` and `<QueryClientProvider>`, so authentication and data fetching setup is transparent to page components.
