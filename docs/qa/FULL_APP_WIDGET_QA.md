# Full application visual and market-widget QA

Date: 7 November 2026. Browser: installed Google Chrome, headless through Playwright. Target: the actual production-export application served at `http://127.0.0.1:3000`, not the standalone provider harness. This is local production-output evidence; public-domain deployment verification is separate.

Command: `node .tools/verify-full-app-widgets.mjs`. The first complete run passed the checks below. After the small fallback/mobile refinements, a final repeat captured the homepage at both widths and the populated dark dashboard, then stopped at an additional provider-toolbar locator described below. Earlier light/mobile/pricing/fallback screenshots remain evidence from the successful complete run, rather than being misrepresented as a second full pass.

## Observed visuals and provider data

The homepage was inspected at 1440px and 360px. The preview contains an actual provider chart, the Explore Markets action is visible, and the mobile layout stacks the content. The dashboard was inspected in dark and light themes at 1440px and in dark theme at 360px. Watchlist, chart, instrument context and learning content remain separate and readable. The mobile instrument selector is above the chart. The pricing screenshot shows the proposed schedule, calculator inputs/output, examples and exclusions.

The actual dashboard rendered externally sourced AAPL candlesticks with provider attribution, Cboe One provenance and the provider's delayed-data indicator. Selecting MSFT changed the visible candlestick chart; the selected heading and widget symbol attribute agreed. Both the ticker and grouped Market Overview displayed provider data. Changing the dashboard theme changed all three widget theme attributes, and the chart visibly switched to its light appearance. No price values were scraped or copied into application state or test output.

All captured homepage, dashboard, pricing, blocked-provider and recovery pages measured `document.documentElement.scrollWidth` equal to their viewport width: 1440px on desktop or 360px on mobile. There was no horizontal page overflow in these views.

## Failure and recovery

A separate clean browser context aborted all three official module URLs. All widgets displayed the unavailable state, a retry action and an outbound provider link. The rest of the website remained usable. After removing the network block, retrying the chart registered the actual provider element and removed the local unavailable overlay; the recovered chart was captured separately.

Visual inspection of the first run exposed an oversized ticker error message. Its fallback was compacted for the ticker's shallow canvas. That narrow final CSS refinement was linted; the final repeat stopped before recapturing the blocked state. No charts or data were replaced by synthetic content.

The final source also makes the instrument brief a native, initially open `details` element and caps the mobile watchlist with vertical scrolling. The root task reports that its final 48 browser checks passed, including the native details interaction. This separate visual harness does not relabel those checks as its own results.

## Additional toolbar test limit

An inspection of the real provider frame confirmed accessible labels for interval, chart-type, indicators and drawing controls. An added attempt to locate and click `1 hour` through Playwright's role locator timed out, despite the toolbar being visible in the screenshot. No product change was made for this automation limitation. Direct interval/indicator operation is therefore not reported as passed. Actual chart data rendering, external AAPL-to-MSFT switching, widget theme changes and responsive behavior were already visually verified in the complete full-app run.

The final repeat had no uncaught page JavaScript errors; its recorded error is the toolbar test's locator timeout. One provider telemetry request was aborted during navigation in the complete run; chart and widget data remained visibly rendered.

## Evidence files

- `full-app-homepage-1440.png`
- `full-app-homepage-360.png`
- `full-app-dashboard-1440-dark.png`
- `full-app-dashboard-1440-msft.png`
- `full-app-dashboard-1440-light.png`
- `full-app-dashboard-360.png`
- `full-app-pricing-1440.png`
- `full-app-widget-blocked-fallback.png`
- `full-app-widget-retry-recovered.png`
- `full-app-widget-evidence.json` / `final-toolbar-attempt.json` — final-repeat widths/registration and the additional toolbar locator timeout. The first complete run's successful symbol/theme/fallback/retry results are recorded above and in the task execution output; the later file is not presented as a full successful run.

## Scope limits

This check does not establish a licensed real-time feed, a specific delay duration, freshness during market closure, support for every symbol or production-domain behavior. Bursa remains a truthful metadata-only example. Third-party widget accessibility is not certified by this visual review. The root QA suite covers route/interaction and automated accessibility checks separately. The preview server is owned by the root task; this harness creates no server and closes its browser on completion.
