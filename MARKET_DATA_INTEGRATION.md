# Market-data integration

Reviewed 7 November 2026. See `MARKET_WIDGET_RESEARCH.md` for official documentation links and detailed symbol evidence.

## Chosen architecture

Browser → Next.js client component → allowlisted official ES module → TradingView custom element/provider frame → provider-managed market data.

There is no broker API, credential, scraper, market-data proxy or local quote cache. Static content remains usable if external requests are blocked. The official modules are deduplicated; React mounts/unmounts custom elements and updates documented symbol/theme attributes. No untrusted input becomes script content or a URL. An allowlisted instrument configuration owns symbols, market, currency, type and coverage.

| Widget | Official module | Purpose |
| --- | --- | --- |
| Advanced Chart | `https://widgets.tradingview-widget.com/w/en/tv-advanced-chart.js` | Candles, supported intervals, zoom, indicators/drawing controls; shared instrument selection |
| Ticker Tape | `https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js` | Provider-managed quotations; no fabricated marquee |
| Market Overview | `https://widgets.tradingview-widget.com/w/en/tv-market-overview.js` | US stocks, ETF, cash index and currency reference groups |

Current Web Components were selected after checking the October 2026 migration notes and integration/size/theme guidance. The separately licensed Charting Library is not used. Provider attribution stays visible. The workspace intentionally controls the chart symbol externally so the instrument brief and watchlist do not become inconsistent with an unrelated in-chart selection.

## Data classification

- US NASDAQ/NYSE/Arca equities and ETFs: delayed under reviewed public-widget coverage; no unverified fixed delay duration asserted.
- Indices and currency references: timing varies; consult provider display. References are not additional products offered by the fictional platform.
- Bursa: symbol metadata verified, public embed entitlement not established; explicit unavailable panel and official symbol link. No substitute chart or quotes are generated.
- Historical/closed markets: last observations may remain; no artificial streaming or last-update timestamp.
- Watchlist: instrument identifiers/metadata only. Persistence is optional, browser-local, allowlisted, duplicate-free and tolerant of blocked storage.

Module-loading failures/timeouts offer retry and provider link. Module registration is not proof of a fresh quote. Internally rendered provider/data errors may only be visible inside the provider frame; the application does not inspect prices or defeat cross-origin isolation.

## Optional API decision

Twelve Data's [pricing](https://twelvedata.com/pricing), [API documentation](https://twelvedata.com/docs) and public-display constraints were evaluated. No approved public-display plan or API credential was supplied; the Basic plan is not assumed suitable for external redistribution. No adapter, server or secret is introduced. If the team later adds one, establish display/exchange licensing first, then use server-side secret handling, quotas, caching, validated responses and real provider timestamps.

## Privacy

The site does not request identity documents, bank details or trading credentials. Loading TradingView embeds nevertheless sends browser/network information to that provider and can involve provider analytics. The site links to the [TradingView privacy policy](https://www.tradingview.com/privacy-policy/); it does not claim zero third-party data collection or real-broker legal compliance.

## Verification

Separate local provider harness checks observed external AAPL candles, MSFT switching, light/dark themes, populated ticker/overview and 360px sizing. Full-app and deployed-domain findings are recorded in `docs/qa/`; local attribute tests alone do not prove an external feed works. No paid personal subscription is treated as public redistribution entitlement.
