# RespiteCare.ai source code

Exported 2026-12-29 from the private repo `wigoh-tech/wigoh_ms`, branch `master`, commit `1160036`.

- `comfort-keepers/cms-platform`: the Next.js app that serves respitecare.ai and its city sites. The same app serves the other CMS brands, so a change to shared code affects them too.
- `comfort-keepers/cms-platform-wp`: WordPress field definitions and the llms.txt plugin. The page content itself lives in WordPress and is not in this export.

RespiteCare-specific files: `cms-platform/components/brands/respitecare/`, plus its entries in `lib/brands/registry.ts` and `lib/brands/routes.ts`.

One edit was made for this export: the WordPress password in `cms-platform/instructions.md` was removed.

An older, separate version of the site is in the repo at `comfort-keepers/ck-seo-sites/respite-care`. It is not what the live site runs and is not included.

Run locally: `cd comfort-keepers/cms-platform && cp .env.example .env.local && npm ci && npm run dev`, then open http://respitecare.localhost:3000.
