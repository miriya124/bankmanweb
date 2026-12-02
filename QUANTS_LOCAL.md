# Quants — local development

Project remains at `E:\Study\baemon\Quants Website`; folder name has not changed. Open that folder in VS Code.

```powershell
npm install
npm run setup:myx
$env:PORT='3001'
npm run dev
```

Open http://127.0.0.1:3001/dashboard/ . The dev runner starts Next (PORT or 3000), Vite 5173 and Express 4000. Stop using Ctrl+C in its terminal. If a runner is already open, stop that runner before starting another.

Production on one origin:
```powershell
npm run build
$env:PORT='3001'
npm start
```

Production Express serves Next's static export, Vite at `/myx-chart/` and `/api/quotes` / `/api/myx/*`. A static-only host cannot run the data proxy. Default production port is 3000 when PORT is unset. No API key needed for this unofficial Yahoo integration; availability and provider throttling remain possible.

## Key files
- `backend/server.js`: API/CORS/cache/server
- `backend/services/bursaService.js`: history sanitation and batch quotes
- `backend/data/myx_tickers.json`: community directory snapshot (1,128 entries)
- `frontend/src/context/MarketDataContext.jsx`: visible-tab batch polling and labelled demo ticks
- `frontend/src/context/TradingContext.jsx`: persona state and local persistence
- `frontend/src/trading/engine.js`: cents-based cash, validation, reservations and fills
- `frontend/src/components/StockChart.jsx`: chart lifecycle and latest-bar updates
- `frontend/src/components/OrderTicket.jsx`, `PortfolioTable.jsx`: paper execution and portfolio
- `src/components/dashboard/QuantsTerminal.tsx`: Next dashboard entry
- `public/quants.svg`: adapted user-selected SVG mark

Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:backend`, `npm run test:trading`, `npm run build`. Browser integration script `scripts/quants-smoke.mjs` uses a production server on 3010; real data is used for the initial screenshots, followed by isolated test-only mocked quotes for deterministic paper transactions.

Demo limitations: data can be delayed/unavailable; Sim adds artificial ticks; fees are illustrative and exclude statutory charges; no real funds/orders; browser-local persistence is not suitable for multi-user brokerage accounting. Use one trading tab at a time. Refreshing preserves demo portfolios. Reset clears only the chosen persona. The required AI declaration still needs three genuine student edits and the new Node-backed version has not been publicly deployed.


## After moving the folder — 16 November 2026
Open `E:\Study\baemon\Quants Website` using VS Code File → Open Folder. Close terminals opened before the move, then create a new terminal. Run `npm.cmd run dev`; with PORT unset the URL is http://127.0.0.1:3000/ . Alternatively use Terminal → Run Task → Quants: Run locally. The task resolves `${workspaceFolder}`, so it does not retain the old absolute path. Stop an existing runner with Ctrl+C before launching a second one. On this check, Node/npm and all three installed dependency folders were present; startup, homepage HTTP200 and backend health with 1,128 entries passed without reinstalling dependencies. No failure was reproduced from the new folder.
