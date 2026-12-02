# Deployed site QA

- URL: https://arus-vista.persistentflame2.chatgpt.site
- Checked at: 2026-11-07T15:05:05.072Z
- Browser: Chrome, fresh isolated context without prior cookies or saved login.
- Initial storage: 0 cookies; 0 origin storage entries.
- Overall: **PASSED**

## Direct public routes

| Route | HTTP | Heading | Result |
|---|---|---|---|
| / | 200 | More clarity. Less noise. Your next move. | passed |
| /dashboard/ | 200 | Look closer. Understand more. | passed |
| /markets/ | 200 | A world of markets. A place to understand them. | passed |
| /getting-started/ | 200 | Understand the process. Keep your information. | passed |
| /pricing/ | 200 | Small print. In plain sight. | passed |
| /features/ | 200 | Useful tools. Clear purpose. | passed |
| /safety/ | 200 | Confidence starts with caution. | passed |
| /learn/ | 200 | Understand more. Decide more carefully. | passed |
| /why-us/ | 200 | Clarity is a feature. | passed |
| /sources/ | 200 | Follow the source. | passed |

Each passed route showed the first-party application heading, brand navigation and exact educational disclaimer without requesting a login.

## Functional checks

- **PASSED** — Public pricing calculator: minimum, percentage and USD switch: MYR 2000 -> MYR5 minimum; MYR10000 -> MYR8; USD10000 -> USD10. Zero rejected.
- **PASSED** — Public onboarding completion without personal fields: All five educational steps complete. No identity form fields exist.
- **PASSED** — Public dashboard watchlist add, select and remove: GOOGL added once, selected instrument/chart attribute synchronized, removed successfully.
- **PASSED** — Public mobile dashboard fits 360px and switches instrument: {"scrollWidth":360,"clientWidth":360}

## Limits

- First-party functional sanity checks only; these do not certify investment accuracy or WCAG conformance.
- Provider-feed data and chart interactions are recorded separately in FULL_APP_WIDGET_QA.md. No precise feed freshness or delay duration is inferred.
