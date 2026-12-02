> **GitHub + Vercel deployment:** see [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md). Configured as static information pages + Vite terminal + Node API function.

# Quants

Fictional Malaysian investment education website and Bursa Malaysia paper trading terminal for BWBBK2013 Bank Management, Semester A261. No real accounts, deposits, identity checks or securities execution.

The existing Next.js educational site is retained; the terminal uses React + Vite, Express, node-cache, Yahoo Finance and TradingView Lightweight Charts. Visible branding uses the user-selected Quants SVG adapted to cyan. The project folder remains `E:\Study\baemon\Quants Website`.

## Run in VS Code

Open this project folder. With Node.js/npm installed:

```powershell
npm.cmd ci
npm.cmd run setup:myx
$env:PORT='3001'
npm.cmd run dev
```

Open http://127.0.0.1:3001/dashboard/ . The runner starts Next on PORT (default 3000), Express on 4000 and Vite on 5173. Keep one runner open; Ctrl+C stops it.

For a same-origin production preview:

```powershell
npm.cmd run build
$env:PORT='3001'
npm.cmd start
```

Express serves the Next static export, Vite build and market APIs. This version needs a Node host; static-only hosting cannot provide the proxy. No API key is used, but Yahoo access is unofficial and availability/licensing must be reviewed before public deployment.

## Working features

- Bursa search by company, symbol or numeric .KL code; watchlist and same-site stock directory with Malaysia/US filters and 50/100-row pagination.
- Candlestick + volume chart, timeframes, accessible historical table and cleanup on ticker changes. US direct selections retain their existing TradingView workspace.
- Unified 10-second visible-tab batch quotes, tracking all held stocks and pending orders. Clearly labelled optional 2.5-second demo ticks. No exchange-direct streaming claim.
- Two separate persistent virtual personas (MYR 100,000 and MYR 1,000,000), account switcher and confirmed reset.
- Paper buy/sell market and limit orders; 100-share board lots; cash/share reservations; no naked shorts; auto-fill, cancel and simulate-fill actions.
- Weighted entry prices, multi-ticker unrealized PnL, order history and cash ledger. Illustrative fees are shown before submission.
- Educational routes: `/`, `/markets`, `/pricing`, `/getting-started`, `/features`, `/safety`, `/learn`, `/why-us`, `/sources`.

## Validation

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run test:backend
npm.cmd run test:trading
npm.cmd run build
```

New deterministic Chrome integration scripts: `scripts/quants-smoke.mjs` and `scripts/quants-market-smoke.mjs`, using a production server on port 3010. The earlier `tests/site.spec.ts` is the previous dashboard regression suite and needs adaptation for the new terminal; do not interpret its previous results as validation of this release.

See [QUANTS_LOCAL.md](QUANTS_LOCAL.md), [IMPLEMENTATION_DECISIONS.md](IMPLEMENTATION_DECISIONS.md), and [docs/qa/QUANTS_QA.md](docs/qa/QUANTS_QA.md).

## Assignment and release status

All eight educational content topics, three-broker/five-dimension benchmark and exact disclaimer are retained. The original PDF was reread on 15 November 2026. The AI Use Declaration still requires three genuine student improvements and source review before submission. The prior public static deployment remains historical; the new Node-backed Quants terminal has not been publicly deployed. No assertion of brokerage authorization, complete current listing coverage, real-time entitlement or production data redistribution rights. Keep one trading tab open: browser-local persistence is intended for a single-user demo.
