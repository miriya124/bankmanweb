# MYX native chart QA — 15 November 2026

## Implemented

React/Vite frontend, Express proxy, node-cache, and Lightweight Charts 5.3.0. The prior i3investor iframe tables were removed. Master directory contains 1,128 unique numeric Yahoo .KL entries adapted from Score Your Stock under CC BY 4.0. No CSV price/score data is used for charts.

## Automated and integration checks

- Seven backend Node tests passed: null/NaN and impossible OHLC rejection; unique ordered trading-session timestamps; missing-volume handling; numeric/symbol mapping; request coalescing and successful cache reuse; upstream rate-limit cooldown; HTTP origin and timeframe checks; failure retry and wrong-symbol response rejection.
- Existing site unit suite: 28 tests passed.
- Root TypeScript and ESLint passed after build completion. An initial concurrent typecheck overlapped Next regenerating its type files; it was rerun successfully once build completed.
- Vite build and Next static export passed.
- Live requests through Express for 1155.KL/MAYBANK, 5296.KL/MRDIY and 1295.KL/PBBANK: HTTP 200, 125 daily candles each over 6M, all timestamps unique, last trading session 2026-11-13. Repeated MAYBANK request returned X-Cache: HIT.
- One-command dev workflow started Next :3000, Express :4000 and Vite :5173. Next dashboard HTTP 200; Vite /api/health HTTP 200 JSON; Vite proxied MAYBANK 1M data returned HTTP 200 with 23 candles.

## Browser checks

- Actual candlestick and volume charts rendered for MAYBANK, MRDIY and PBBANK.
- Numeric code search (5296, 1295.KL) resolved correct company; selection changed chart OHLC.
- PBBANK 1Y returned 246 daily candles; timeframe button selected correctly.
- Repeated ticker/theme switches retained seven canvas elements, with no console errors. Chart lifecycle explicitly disconnects ResizeObserver, unsubscribes crosshair handler and removes chart. This is not an exhaustive heap/leak certification.
- Unsupported 0000.KL displayed a no-data error and empty chart; no synthetic prices shown.
- Integrated dashboard embeds the chart module. Its sidebar remains the single search/selection control there; standalone and Markets views include TickerSearch. This prevents internal selection from contradicting the outer dashboard's instrument brief.
- Mobile viewport 360x800: outer page width/scroll width 345px; iframe body width/scroll width 319px. No horizontal overflow observed; candles and volume remained visible.
- API requests originate from the same frontend origin; no browser-to-Yahoo requests or public CORS proxy.

## Limits

Yahoo endpoint access is unofficial, may rate-limit, and is not a redistribution licence. Coverage for every current Bursa listing is not certified; new/renamed/delisted securities may be unavailable. Directory is a dated community snapshot. No public deployment was performed. Hosting now needs a Node service; the previous static-only public version cannot execute this proxy.

Final Malaysia-only dashboard verification: its chart rendered from the production build with zero captured console errors. Initial symbol restoration is completed before mounting external US widgets; unused US ticker/overview embeds do not initialize in the Malaysia view. This also avoids an observed third-party MutationObserver initialization error during early view changes. The Express server constructs and owns its bounded node-cache instance and injects it into the fetching/sanitization service.
