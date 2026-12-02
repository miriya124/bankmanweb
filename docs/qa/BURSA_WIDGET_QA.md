# Bursa widget local verification — 14 November 2026

- Added official i3investor Market Summary and Daily Stocks iframes on Markets and dashboard; provider documentation checked today.
- TypeScript: passed. ESLint on all changed TS/TSX files: passed. Unit suite: 28 tests passed.
- Production build/static export: passed (`npm.cmd run build` outside the sandbox). Earlier sandbox attempts were denied writes to generated `.next` folders. No application/configuration workaround was needed.
- Browser: actual market breadth pie chart and stock name/last/change/volume tables rendered inside local Markets page (light) and exported dashboard (dark).
- Gainers tab selected successfully and table contents changed on both previews.
- Markets mobile override 360x800: document width 345px, scroll width 345px (scrollbar accounted for); widgets use their own horizontal scrolling containers. Desktop document/scroll width 1265px.
- Local production dashboard HEAD returned HTTP 200. No public deployment performed.
- Provider content/stock selection/timing can change. Does not assert every Bursa/major stock appears or individual stock charts are available.
- Screenshot: delivered in chat outputs/bursa-widgets.jpg.

## Searchable directory follow-up

Imported all 1,055 unique MYX entries in the source CC0 community directory; no assertion of current exchange-wide completeness. TypeScript and changed-file ESLint passed; all 28 existing tests passed after using a relative JSON import compatible with the test runner. Browser verified deep-link TENAGA selection, Public Bank name search resolving PBBANK, selected company details and external chart URL updating, watchlist add/remove, 25→50 result paging, and no-match state. The first-party directory is separate from provider-selected i3 tables. All individual Bursa charts inside the website remain unavailable without an additional authorized data source.
