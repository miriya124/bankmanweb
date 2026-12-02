> **Quants update — 15 Nov 2026:** For current setup and architecture see [QUANTS_LOCAL.md](QUANTS_LOCAL.md). The dashboard now embeds the complete terminal with active TickerSearch, shared MarketDataContext/TradingContext, persistent paper personas and unified quotes. The notes below describe the earlier historical-chart iteration; sidebar/session-watchlist descriptions are superseded.

# Bursa Malaysia chart module

The Malaysia view now uses React + Vite, Express + node-cache and TradingView Lightweight Charts 5.3. US TradingView widgets and the existing educational Next site are retained. The previous i3investor tables were removed.

## Required files

- backend/server.js — Express HTTP API, CORS allowlist, local rate limit and same-origin static serving.
- backend/services/bursaService.js — Yahoo requests, timeouts, provider error handling, bounded five-minute cache, same-key request coalescing and OHLCV sanitization.
- backend/data/myx_tickers.json — 1,128 code/symbol/apiTicker/name metadata entries, plus sector and board.
- frontend/src/components/TickerSearch.jsx — name/code/.KL search, paged results and temporary session watchlist.
- frontend/src/components/StockChart.jsx — Lightweight Charts candlestick + volume series, ResizeObserver, crosshair and cleanup.
- frontend/src/App.jsx — selectedTicker, timeframe, loading/error state and AbortController cancellation. Browser API calls live in frontend/src/services/api.js; Yahoo fetching stays in the backend service.
- src/components/market/BursaChartModule.tsx — integrates the isolated Vite module into the existing Next application. The dashboard uses its existing sidebar search; the Markets page/standalone module includes its own search. This avoids two independent selected-stock contexts in the same dashboard.

## Install and run from project root (Node 22.12+)

```powershell
npm.cmd install
npm.cmd run setup:myx
npm.cmd run dev
```

Development starts Next on 127.0.0.1:3000, Express on 127.0.0.1:4000, and Vite on 127.0.0.1:5173/myx-chart/. Vite proxies /api to Express. Keep those ports free. Ctrl+C stops the dev processes.

For the integrated production preview:

```powershell
npm.cmd run build
npm.cmd start
```

Express serves the Next export, Vite build and API from http://127.0.0.1:3000. No browser-to-Yahoo requests or public CORS proxy is used. Do not use the legacy scripts/serve.mjs static preview for this module because it has no API. The package start script already uses Express.

Standalone frontend development:

```powershell
$env:PORT='4000'
$env:SERVE_SITE='false'
node backend/server.js
# In another terminal:
npm.cmd --prefix frontend run dev
```

## API

- GET /api/health
- GET /api/myx/tickers?q=MRDIY — name/code/sector search; q omitted returns directory.
- GET /api/myx/chart?ticker=1155.KL&timeframe=6M
- Accepted timeframes: 1M, 3M, 6M, 1Y (daily), 5Y (weekly).
- Tickers can use MAYBANK, MYX:MAYBANK, 1155 or 1155.KL. Numeric .KL entries outside the directory are allowed so new listings can be attempted; Yahoo can return NO_DATA.
- Response includes currency, ordered unique bars, interval, last session date, fetchedAt and cache HIT/MISS. Unknown volume stays null; incomplete or impossible OHLC candles are dropped. Same-session duplicates retain the last valid observation. Daily timestamps are trading dates in Asia/Kuala_Lumpur represented at UTC midnight.
- No unbounded ranges or user-supplied upstream URLs. Yahoo HTTP429 triggers cooldown; concurrent identical requests share one upstream request. Errors are not replaced with made-up data.

## Environment and deployment

- PORT defaults to 3000; HOST defaults to 127.0.0.1. A hosted container typically needs HOST=0.0.0.0.
- CORS_ORIGINS is a comma-separated exact origin allowlist. Defaults cover localhost/127.0.0.1 on ports 3000 and 5173. Set it to the public origin behind HTTPS before deployment.
- SERVE_SITE=false disables serving the Next export for backend-only dev.
- Deploy both backend/ and frontend/dist plus out/, retain installed backend production dependencies, and run node backend/server.js under a process manager/host with HTTPS. Configure outbound access to query1.finance.yahoo.com.
- The previous static-only public hosting cannot execute this Express proxy. No new public deployment was performed.
- The requested in-memory cache/rate limits apply per process; multiple replicas need shared limits/cache. Configure a specific trusted reverse proxy in Express if hosting behind one; do not blindly trust arbitrary forwarded headers.

## Data source and licensing

Names/codes were adapted from https://scoreyourstock.com/scores.csv, documented at https://scoreyourstock.com/data as CC BY 4.0. Import date: 15 Nov 2026; 1,128 validated unique .KL identifiers. Attribution is displayed in the module. Only metadata was imported, not scores or CSV price values. This is not an official live Bursa register.

Historical OHLCV comes from Yahoo Finance's unofficial v8 chart endpoint. Direct data access works on this machine but is not a guarantee of availability, freshness, current-listing coverage or public redistribution rights. Verify data permissions for the intended public deployment; substitute a licensed provider if required. Unsupported/new/delisted symbols may have no chart. The module displays real errors rather than synthetic histories.

Charting library: https://www.tradingview.com/lightweight-charts/ . Apache 2.0 and required TradingView attribution are retained. Chart dates are historical trading sessions, not a live feed. No trading, identity verification, order execution or investment advice is provided.

## Checks

```powershell
npm.cmd run test:backend
npm.cmd test
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Backend tests cover null/NaN/impossible prices, session deduplication/sorting, missing volume, symbol validation, concurrent request coalescing, cache reuse, provider rate-limit cooldown and HTTP CORS/error behavior. Browser testing is recorded in docs/qa/MYX_CHART_QA.md.
