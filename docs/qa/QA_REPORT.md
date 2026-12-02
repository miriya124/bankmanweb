# Verification report — 7 November 2026

## Production export and source checks

- `npm run typecheck`: passed (strict TypeScript).
- `npm run lint`: passed without errors or warnings after the PostCSS export cleanup.
- `npm test`: passed 28 tests across fees and instrument/watchlist validation.
- `npm run build`: passed; all ten routes export statically, plus the not-found route.
- `npm run test:e2e`: clean full Chrome run passed 48/48 against the local production export (29.0 seconds).

The first browser run exposed test assumptions about Next.js trailing-slash URLs and overly broad selectors. Those were corrected; the complete suite was then rerun successfully. Turbopack stalled on this Windows host; the supported webpack build succeeded and is the configured build script.

## Browser coverage

All ten routes were loaded directly at 360, 768 and 1440 pixels. Checks covered HTTP 200, one h1, exact disclaimer, source access, no horizontal page overflow and no uncaught first-party rendering errors. Footer links cover every route. Additional checks cover mobile navigation, minimum/percentage/rounding/currency/invalid calculator inputs, onboarding previous/next/finish/restart without PII fields, dashboard selected symbol/theme/search/filter/watchlist duplicate prevention and removal, opt-in saved list and removal, corrupt saved values and unavailable browser storage, glossary search/empty/reset, quiz feedback/reset, keyboard skip/navigation, native instrument-brief collapse/keyboard expansion and a six-instrument mobile watchlist scrolling within 150px.

Four axe scans (home, pricing, safety, dashboard) found no violations under selected WCAG A/AA tags. Cross-origin/custom-element provider internals were excluded. This is an automated finding, not a full WCAG compliance certification, screen-reader audit or manual assistive-technology test.

## Actual external widgets

Separate standalone and full-app Chrome checks observed real provider-rendered AAPL candles, switching to MSFT, light/dark theme changes, populated ticker and grouped market overview. Both desktop and 360px viewport dimensions were checked. Network-loaded modules and the provider chart iframe were observed; prices were not scraped or copied into local UI. Attribution remained visible. Intentionally blocking official modules showed the unavailable panel; unblocking and retrying restored the chart. Full-app checks recorded zero page JavaScript errors. Provider telemetry can be aborted separately from a functioning chart.

Screenshots and structured evidence are in this directory. `full-app-widget-evidence.json` distinguishes integration attributes from the rendered-chart observation. Provider freshness and licensing are not inferred from a script-load event. Bursa public-widget support remains unconfirmed and is explicitly unavailable in the interface.

## Source and academic audit

The original four-page lecturer assignment was read; eight content areas, three brokers/five dimensions, exact disclaimer and public-URL requirement are mapped in `ACADEMIC_REQUIREMENTS_CHECKLIST.md`. Official-source review methods and date-sensitive/access limitations are visible on the site. No real identity/account/order/payment processing was found in source boundaries. Three human improvements remain pending, not invented.

## Limits

Chrome on this Windows machine was tested; Safari, Firefox, physical mobile hardware, full screen-reader operation and every provider-controlled menu were not independently checked. Initial public deployment and domain-specific widget checks are recorded separately in DEPLOYMENT.md. Independent student source review and the final course submission remain manual.

### Final provider-toolbar probe
The first complete full-app run verified external data, symbol/theme switching and blocked-module retry. A later repeat against the final build refreshed homepage/dashboard evidence but an additional interval-button role locator timed out. No interval/indicator click pass is claimed from that attempt; the provider controls were visible. The latest structured evidence records the timeout explicitly; see FULL_APP_WIDGET_QA.md. The complete first-party48-test suite still passed against the final build.


### Public origin
The production publication succeeded. Fresh unauthenticated Chrome checks passed all ten public routes and key flows, including360px dashboard sizing. See DEPLOYED_SITE_QA.md and DEPLOYMENT.md; external public-domain widget evidence is separate.


Public-domain external-widget verification also passed: actual AAPL/MSFT charts, ticker, overview, theme changes and1440/360px layouts in a fresh anonymous context, with zero uncaught JavaScript errors. See PUBLIC_WIDGET_QA.md. This preserves the limitation on the separate extra interval-toolbar locator probe.

