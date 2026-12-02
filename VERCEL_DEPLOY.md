# Publish Quants with GitHub + Vercel

Prepared 2 December 2026. This is a deployable source project, not a record of a completed public deployment.

## GitHub

Extract the supplied source ZIP. Upload its contents into the root of a new GitHub repository: `package.json`, `vercel.json`, `api/`, `backend/`, `frontend/`, `src/`, `public/`, `scripts/` and all lockfiles must be at repository root. Do not upload the ZIP itself or node_modules/out/.next. Local folders stay at `E:\Study\baemon\Quants Website`.

## Vercel

1. Add New → Project → import the GitHub repository.
2. Root Directory: `./` (folder containing package.json).
3. Framework Preset: **Other**, not Next.js. `vercel.json` deliberately builds static Next pages + Vite terminal and a separate Node API function.
4. Node.js version: **24.x** (also pinned in package.json).
5. The repository config provides install/build/output settings automatically:
   - Install: `npm ci && npm --prefix backend ci && npm --prefix frontend ci`
   - Build: `npm run build`
   - Output: `out`
6. Deploy. No Yahoo API key is required by the current unofficial integration. No login credentials or real identity data are collected.

The build exports information pages, copies the complete Vite build into `out/myx-chart/`, and routes `/api/*` to `api/index.js` (Express as a Vercel Node function). No persistent server or localhost address is used in production. The function explicitly includes the Bursa directory JSON.

## Verify the public deployment

- `/`, `/markets/`, `/pricing/`, `/stocks/`, `/learn/`, `/safety/`, `/why-us/` load on direct refresh.
- `/dashboard/` loads terminal from `/myx-chart/` on the same public domain.
- `/api/health` returns `status: ok` and directoryEntries1128.
- `/api/myx/tickers?q=MAYBANK` returns metadata.
- `/api/quotes?symbols=1155.KL` returns a quote or a clear provider-unavailable response.
- Chart selection, virtual account persistence and internal50/100-row directory work. Market movers can need extra time on a cold invocation.

## Domains and limits

Generated preview and production domains are allowed via Vercel environment values. For a custom domain set `CORS_ORIGINS` to its exact HTTPS origin; optionally set `NEXT_PUBLIC_SITE_URL` and redeploy for canonical metadata. Never use a wildcard origin.

Caches and rate limits are per warm function instance, not durable/shared across all Vercel instances. They can reset at any time. Virtual portfolios remain in browser localStorage and will not transfer from localhost to a new domain/browser. Yahoo may throttle or block cloud IP addresses; a locally successful quote does not prove public quote access or redistribution rights. Verify live on the actual deployment. If blocked, a suitable licensed provider is needed; do not fabricate fallback prices. No real orders or real funds.

Public submission still requires source review and three actual student improvements in the AI declaration. Existing DEPLOYMENT.md describes an older release and is not evidence this version was deployed.

Reference: https://vercel.com/docs/functions/runtimes/node-js and https://vercel.com/docs/project-configuration/vercel-json .
