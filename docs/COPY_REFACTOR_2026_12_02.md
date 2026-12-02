# Copy refactor — 2 December 2026

## Permanent rules
- SKILL.md: institutional copy, banned clichés, footer-only platform legal, evidence requirements, fee scope.
- AGENTS.md: latest policy overrides previous repeated-disclaimer instructions.

## Main edited files
- src/components/layout/Header.tsx, Footer.tsx, ExploreNext.tsx, PageIntro.tsx
- src/components/auth/AuthActions.tsx, DemoAuthForm.tsx
- src/components/about/AboutStory.tsx
- src/components/help/HelpCenter.tsx
- src/components/market/HomeFees.tsx, HomeProducts.tsx, DeviceVisual.tsx
- src/components/pricing/FeeCalculator.tsx
- src/components/onboarding/OnboardingWalkthrough.tsx
- src/components/education/LearningTools.tsx
- src/components/dashboard/MarketDashboard.tsx
- src/app/page.tsx, layout.tsx, globals.css
- src/app/pricing/page.tsx, why-us/page.tsx, markets/page.tsx, features/page.tsx, getting-started/page.tsx, safety/page.tsx, sources/page.tsx, dashboard/page.tsx
- src/content/sources.ts
- frontend/src/App.jsx, styles.css
- frontend/src/components/OrderTicket.jsx, PortfolioTable.jsx, CapitalSettings.jsx
- scripts/copy-layout-smoke.mjs
- IMPLEMENTATION_DECISIONS.md, AI_USE_DECLARATION.md

## Functional boundaries
The root fee calculator and terminal trading engine retain their existing fee rules. Pricing now lists both minimum brokerage amounts and explains the calculation scope. Website0.08%/MYR5; terminal0.08%/MYR8 plus uncapped0.03% clearing; terminal excludes stamp duty and tax. The sourced clearing cap and statutory-fee rows describe external market charges, not additional implemented deductions.

Header: one Sandbox badge. Footer: full academic notice and account/data/fee-model legal terms. Body: accurate market information, costs, risks, provider attribution and operating controls without repeated platform disclaimers. No claimed brokerage licence, direct exchange order execution, measured latency or uptime was added.

## Sources checked
- https://www.rakutentrade.my/fees
- https://www.kentrade.com.my/faq
- Bursa Malaysia CDS fee schedule (linked in Pricing; base tariff before applicable tax, with current KenTrade inclusive fee separately identified).

## Verification
Build and TypeScript, lint,28 unit tests and12 engine tests passed. Browser audit:13 content routes at360/768/1440px; footer-only legal and one badge; account registration, terminal access and reset/cancel; fee calculator arithmetic; no runtime page errors. Axe WCAG scans for Home/Pricing/About/Register: zero violations. No public deployment.
