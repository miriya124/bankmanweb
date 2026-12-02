> **15 November 2026 local revision:** Native Yahoo .KL charts now require a Node/Express service. The previously published static website below has not been updated and cannot run the new proxy. See MYX_MODULE.md for the current build/run/deployment layout.

# Deployment record

Date: 7 November 2026 (Asia/Jakarta).

## Published website

**Public HTTPS URL:** https://arus-vista.persistentflame2.chatgpt.site

The Sites publication service returned **succeeded** for version 1. Audience is **public**, explicitly matching the user's request for an assignment website without a private-account requirement. This is equivalent static HTTPS hosting; the project remains Vercel-compatible. No Vercel credentials were present in the checked local CLI-auth location or environment.

- Source commit: `a7725530c2608bb71d8ba62e114831c781d7148e`
- Project: `appgprj_6aef38dd9be08191944e7fae93b26e6e`
- Saved version: `appgprj_6aef38dd9be08191944e7fae93b26e6e~appgver_4d589c90ef108191a7e1b3970e41d269`
- Deployment: `appgdep_6aef3d5b85708191ab9494cea3642927`
- Archive: `../arus-vista-deploy.tar.gz` (100 static deployment files; compressed local archive 516,792 bytes). This contains the output and hosting manifest, not local credentials or the unrelated coursework.
- No API keys or environment variables required.

## Independent verification

Fresh unauthenticated Chrome checks of the public origin are recorded in `docs/qa/DEPLOYED_SITE_QA.md` and `docs/qa/PUBLIC_WIDGET_QA.md` when complete. These separate actual public-domain checks from localhost test results. The native publication success alone is not treated as proof of every third-party market feed.

## Re-deploy elsewhere

Run `npm ci` then `npm run build`; publish `out/` with directory-index support and HTTPS. On Vercel use the Next.js framework, this directory as root and the existing build script/output. Exact CLI instructions are in README.md.

## Boundaries

Read-only education; no real accounts, financial execution, identity verification or advice. Three student improvements, team review and submission remain manual. Public feed availability and exchange delays are provider-controlled. Final local handover notes may postdate the source commit because publication/remote-browser results can only be recorded after deployment.


### Public browser verification
Passed in a fresh unauthenticated Chrome context with no initial cookies or origin storage: all ten direct routes returned HTTP200, exact disclaimer/brand/headings were visible without login, calculator and onboarding worked, watchlist add/select/remove worked, and the360px dashboard fit without horizontal overflow. Actual evidence: docs/qa/DEPLOYED_SITE_QA.md and .json. External widget rendering is checked separately in PUBLIC_WIDGET_QA.md.


### Public external-widget verification
Passed in another fresh unauthenticated Chrome context: the public dashboard returned HTTP200; all three official module URLs returned200; actual AAPL/MSFT provider candles, ticker and overview rendered; instrument selection and themes matched;1440px and360px pages had no horizontal overflow and no uncaught page JavaScript errors. See docs/qa/PUBLIC_WIDGET_QA.md and public-widget-evidence.json. Feed freshness and all provider-controlled menus are not certified.

