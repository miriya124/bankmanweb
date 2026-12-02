# Quants local QA — 15 November 2026

## Verified implementation

- Next educational routes rebranded Quants; cyan geometric Q uses the exact shape retrieved from the user's Quants SVG chat, adapted to the requested palette. Public/source favicons match.
- Dedicated full-screen Malaysia terminal: navbar search, watchlist, candlestick/volume chart, timeframe buttons, sticky order ticket and bottom positions/history/ledger views. 360px, 768px, 1440px views checked without horizontal overflow. Mobile account dialog stays within the viewport.
- React/Vite components TickerSearch, StockChart, OrderTicket and PortfolioTable use shared TradingContext/MarketDataContext. Historical/API fetching remains in service modules; Yahoo calls remain on Express.
- Actual Yahoo batch API returned HTTP200 for 1155.KL,5296.KL,1295.KL, keyed by ticker, with price/previous close/change/percentage/volume/bid/ask/provider timestamp. Provider state CLOSED and last-session timestamp remain visible; no fresh market-trade claim is made.
- Actual MAYBANK chart rendered 125 daily candles, last session 2026-11-13, from Yahoo.
- Pure trading tests: ten passing (fees/rounding, board lots, insufficient funds/shares, weighted entries/partial sell/PnL/cash, pending reservations, exactly-once fills, crossing inactive tickers, stale/missing quotes, persistence/corruption, duplicate submissions, marketable-limit price improvement, sell fees cannot consume reserved cash).
- Backend tests: eight passing, including sanitation/deduplication, cache/coalescing, provider failure/rate limit, CORS and normalized batch quotes/cache. Existing root unit tests: 28 passing.
- Build, lint and strict Next type checking passed.

## Browser integration scripts

`scripts/quants-smoke.mjs`: real-provider desktop/mobile screenshots, followed by isolated mocked quotes for deterministic buy/sell/limit/cancel, invalid sell, localStorage refresh, account switch, confirmed reset, simulator toggle, ticker selection and same-tab navigation to `/stocks`. No captured runtime page errors.

`scripts/quants-market-smoke.mjs`: held MRDIY remains tracked after removing it from the watchlist and viewing MAYBANK; both holdings revalue from shared quotes. MAYBANK pending limit auto-fills while MRDIY is selected. Unavailable quote renders unknown values instead of a fictitious zero price. Final axe WCAG A/AA scan returned zero violations; tablet and desktop had no horizontal overflow. Automated audit is not a full accessibility certification.

Quote mocks exist only in browser test routes; runtime application never replaces failed provider data with test prices.

## Local running state

Development runner was restarted with PORT=3001, backend4000 and Vite5173. User URL: http://127.0.0.1:3001/dashboard/ . Confirmed dashboard HTTP200 and development `/api/quotes` response from the new backend. A separate production server on3010 was used for integration tests. Setup and operating instructions: `QUANTS_LOCAL.md`.

## Academic and deployment limits

The original four-page assignment PDF was reread. Eight content topics, three-broker/five-dimension comparison, citations, educational disclaimer and AI declaration are retained. The PDF encourages relevant digital features but does not require a real brokerage or real e-KYC. This simulator remains educational, with no real funds, orders or identity collection.

Three genuine student improvements on the AI declaration are still pending, and current source/licensing review is required before submission. The new Node-backed release has not been publicly deployed; the older static public version is not evidence of publication of these changes. Yahoo coverage and redistribution rights are not guaranteed. Fee and demo-tick assumptions are illustrative; no liquidity/slippage/settlement model. Keep one trading tab open to avoid concurrent browser-local updates.
