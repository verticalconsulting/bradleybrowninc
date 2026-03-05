# AGENTS

## Workflows
- Local setup:
  1. `npm install`
  2. Create `.env.local` with:
     - `VITE_BASE44_APP_ID`
     - `VITE_BASE44_APP_BASE_URL`
- Local development: `npm run dev`
- Publish: use Base44 Builder UI (`Publish`), as documented in `README.md`.

## Commands
- `npm run dev` - start Vite dev server.
- `npm run build` - create production build.
- `npm run preview` - preview the production build locally.
- `npm run lint` - run ESLint.
- `npm run lint:fix` - run ESLint with autofix.
- `npm run typecheck` - run TypeScript check (`tsc -p ./jsconfig.json`).

## Notes
- Backend functions live in `functions/*.ts` and are invoked from the app via Base44 function calls.
- TODO: Add the exact local workflow for running/testing individual `functions/*.ts` once a repo-level script or documented command is added.
