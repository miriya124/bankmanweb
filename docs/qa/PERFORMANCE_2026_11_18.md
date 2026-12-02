# Quants performance update — 18 November 2026

Installed the user-requested `npx modern-web-guidance@latest install` (CLI1.0.1); skill copied to `.agents/skills/modern-web-guidance`, with `skills-lock.json`. This is agent documentation, not a new browser dependency. Read SKILL.md and retrieved performance, defer-rendering-heavy-content and efficient-background-processing. Applied the performance guide's dynamic-import, task reduction and static-cache guidance; did not apply content-visibility to above-fold chart/headers or add polyfills.

## Measured bundle changes

Vite entry was436,279 bytes. Now260,800 bytes (~40.22% reduction in the entry). Chart is a separate172KB chunk, capital settings1.5KB and directory3.7KB. Full app+all chunks are not40% smaller; chart still downloads when needed for the visible workspace. This is code splitting and delayed work, not an asserted40% faster page or a Core Web Vitals score. JSON companion records raw/gzip sizes for each chunk.

## Applied optimizations

- Lazy chart, capital-settings and directory modules. Directory DOM mounts only on first use, then stays mounted to preserve filtering/pagination.
- Stable ticker/watchlist/back callbacks, memoized ticker names, and memoized directory/chart/movers avoid unrelated heavy renders. Hidden chart no longer receives quote updates; quote processing and trading validation continue.
- UI freshness clock stops while tab hidden. Existing visible-tab10s quote polling and2.5s optional simulated ticks are preserved.
- Movers fetch follows server snapshot expiry rather than repeatedly downloading the same5min snapshot every minute.
- US TradingView workspace code is dynamically loaded only for a US selection.
- Public navigation/footer/stock-chart links do not automatically prefetch every heavy destination. Click navigation remains normal.
- Production hashed Vite and Next static assets have immutable long cache; public directory metadata max-age300s. Quote/history request freshness and no-store price policy stay intact. No service worker or offline quote caching introduced.

## Verified

Build and Next TypeScript passed; lint passed; root28 + backend11 + trading12 =51 tests passed. `scripts/performance-smoke.mjs` verified no directory chunk/DOM before opening, deferred capital chunk,100-row paging, zero directory DOM mutations across simulated quote ticks, saved pagination, ticker selection, custom capital/refresh, hidden polling pause/resume, production cache headers and360px no overflow. Test-only quote routes are isolated in a fresh browser context.

`scripts/quants-market-smoke.mjs` passed multi-ticker valuation away from the selected chart/watchlist, inactive limit auto-fill, unavailable quote handling, and axe scan with zero violations. Chrome manual-style render checks are not a measured CWV certification. No public deployment was performed.
