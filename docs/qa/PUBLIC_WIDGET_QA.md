# Published market-widget verification

Date: 7 November 2026. Public site: [Arus Vista](https://arus-vista.persistentflame2.chatgpt.site). Direct route checked: [Market dashboard](https://arus-vista.persistentflame2.chatgpt.site/dashboard/).

Command: `node .tools/verify-public-widgets.mjs`.

A fresh headless Google Chrome browser context started with **zero cookies** and no saved account state. Direct navigation to `/dashboard` returned **HTTP 200** and resolved to `/dashboard/`. The actual dashboard opened without a sign-in gate.

## Checks observed

| Check | Result |
| --- | --- |
| Official module requests | Advanced Chart, Ticker Tape and Market Overview each returned HTTP 200 from the official provider domain. All three custom elements registered. |
| Real external chart | The provider iframe rendered an AAPL candlestick chart, visible price history, chart controls and official attribution. The frame contained seven canvas elements; rendering was also visually inspected. |
| Data provenance | The chart visibly identified Cboe One and displayed the provider's delayed-data badge. The application displays its read-only/delayed-data disclosure. No real-time claim or precise delay duration was introduced. |
| Symbol selection | Selecting MSFT changed the visible external chart to Microsoft. The dashboard heading was `MSFT` and the widget symbol attribute was `NASDAQ:MSFT`. |
| Supporting widgets | The ticker and grouped overview both visibly displayed provider-sourced information on the deployed domain. |
| Theme | Selecting light view visibly changed the chart and surrounding workspace. All three widget theme attributes became `light`; dark view was restored before the mobile check. |
| Desktop sizing | All three desktop screenshots measured `scrollWidth=1440` for a 1440px viewport. |
| Mobile sizing | The 360px screenshot measured `scrollWidth=360`; the chart, instrument selector, watchlist and context stacked without horizontal page overflow. |
| Runtime errors | Zero uncaught page JavaScript errors during this run. |

No quote values were extracted from the widget into application state or exported by the verification script. Screenshots preserve visual rendering evidence only.

## Evidence

- `public-dashboard-1440-aapl-dark.png`
- `public-dashboard-1440-msft-dark.png`
- `public-dashboard-1440-msft-light.png`
- `public-dashboard-360-msft-dark.png`
- `public-widget-evidence.json` — fresh-context status, direct HTTP status, provider module responses, selected symbol/theme agreement, widths and error records.

Chrome recorded aborted background route-prefetch requests and a provider telemetry request during the run. These did not prevent dashboard content, external charts or any checked interaction from rendering. This market-widget check does not replace the separate direct-route smoke checks.

## Remaining limits

The embedded stock/ETF feed is delayed and provider-dependent. No exact delay duration, exchange redistribution licence, market-open freshness or universal symbol coverage is asserted. Bursa remains metadata-only with an honest coverage fallback. Provider interval/indicator controls were visible; a previous local role-locator attempt timed out, so those extra controls are not reported as independently operated here. This run did not add or modify application source.
