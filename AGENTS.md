# AGENTS.md — BWBBK2013 Digital Trading Platform Website

> Project state: **IMPLEMENTATION AUTHORIZED** by the master prompt received 7 November 2026; official read-only TradingView widgets are approved.

## 1. Mission and source of truth

Create an original, polished, accessible, publicly deployable **educational website for a fictional Malaysian digital trading platform** for **BWBBK2013 Bank Management (Semester A261), Assignment 1**.

Read these files **before modifying application code**:
1. `AGENTS.md` — engineering and content guardrails (this file).
2. `PRD.md` — required content, users, features, acceptance criteria and rubric mapping.
3. `SYSTEM_DESIGN.md` — architecture, routes, UI components, data contracts and test strategy.
4. The lecturer's original `Assignment 1 - Website.pdf`, if present — ultimate assignment authority.

Priority when conflicts occur: **lecturer assignment > PRD > system design > code conventions**. Flag discrepancies instead of making undisclosed interpretations.

### Critical source anomaly

Page 4 of the lecturer's marking rubric says **“Takaful product requirements”** under Relevance, while pages 1–3 explicitly and consistently demand a **digital trading platform**. Treat this as an unresolved rubric discrepancy, **not** authorization to switch the website to Takaful. Keep the project focused on digital trading and seek lecturer clarification if possible. The rubric also says 15% while showing five criteria with overlapping 4–5 bands; do not infer a numeric weighting formula.

## 2. Non-negotiable academic requirements

The final website must explain all **eight** sections:
- About the Platform: purpose, target customers and differentiated value.
- Markets and Investment Products: relevant markets, stocks, ETFs, suitability and risks.
- Digital Account Opening and e-KYC: a credible, understandable *illustrative* workflow.
- Fees and Charges: explicit, labeled **proposed** fee structure; brokerage plus other relevant charges.
- Digital Features: a select group of genuinely useful features for the target investor.
- Risk Management and Investor Protection: investment, cyber, scam and data protection risks.
- Investor Education: responsible investing and understandable financial concepts.
- Competitive Positioning: evidence-based differentiation from incumbent brokerage services.

Also required:
- **Benchmark at least three** real trading/brokerage platforms using products, fees, digital features, customer experience and investor protection.
- **Attribute credible sources** for financial, market, regulatory and competitor claims.
- Display the **exact educational-purpose disclaimer** from the assignment prominently.
- Provide an **AI Use Declaration** naming actual tools, uses and **three real human changes**.
- Deliver a website with a **working public URL**, plus supporting references/documentation.

## 3. Product scope: clearly fictional, never a real brokerage

- Display a persistent, visible **Educational Demo / Fictional Platform** indicator. The exact disclaimer must be accessible from every page and prominent on the home page and any onboarding/trading-like UI.
- Never claim the fictitious platform has an SC Malaysia licence, actual customer asset protections, banking relationships, live exchange connectivity, execution capability, compensation cover or real regulatory approval.
- Do not accept or process deposits, withdrawals, actual securities orders, bank details, National Registration Identity Card (NRIC) numbers, passports, selfies, biometric documents, real authentication credentials or other personal identity data.
- The e-KYC feature is a **guided explainer / safe mock stepper**, *not* identity verification. Avoid actual document upload fields.
- Market prices and charts may use static fixtures, labeled **Illustrative Demo Data — Not Live / Not Investment Advice**. Do not present fabricated, stale or sampled quotes as real-time data.
- A demo watchlist, fee estimator or simulated portfolio may use **local component state only**. No external API, broker integration or persistent customer database is required for v1.
- Use calls to action such as **Explore demo**, **Learn how onboarding works**, or **Estimate fees**—not misleading real account-opening promises.
- Never imply any product is guaranteed, risk-free or likely to yield certain returns. No investment recommendations, predicted profits, or personalized advice.

## 4. Research, citations and accuracy

1. Use primary official sources wherever possible: Securities Commission Malaysia (SC), Bursa Malaysia, Malaysian Personal Data Protection Commissioner, official brokerage pricing/product/security documentation.
2. The initial benchmark set is **Moomoo Malaysia, Rakuten Trade and FSMOne Malaysia**; their specific official source URLs are in `PRD.md`. Compare the same five rubric-requested dimensions for all three.
3. Distinguish clearly among:
   - verified factual information (source + date checked);
   - **illustrative proposed** fees, policies and platform features;
   - future concepts or planned features;
   - illustrative sample data.
4. No inventing regulatory approvals, fees, market data, URLs, legal guarantees, user metrics, testimonials, citations or research outcomes.
5. Every fact-sensitive number (brokerage rate, stamp duty, clearing fees, SST, market hours, regulation, security statement) requires an official source and a recheck near submission. If unavailable, label **To verify** instead of guessing.
6. Preserve accessible external citations on the relevant content page; keep a source registry in one structured content file, with title, owner, URL, relevant claim and last-verified date.
7. Use original text and branding; inspiration/benchmarking never licenses copying websites, trademarked logos, visuals or layouts.
8. AI Use Declaration is a completion-stage factual record. Never pre-fill three fictitious human improvements as completed work.

## 5. Recommended engineering approach (not yet implemented)

- Preferred stack: **Next.js App Router + TypeScript + Tailwind CSS**. Use a small, consistent component system (optionally shadcn/ui); minimal dependencies; Lucide icons only when meaningful.
- Optimise for a **static/content-first deployment**, e.g. Vercel; no database, authentication provider, broker API or paid service.
- Keep verified content and dummy data separate from UI components.
- Build small, typed components rather than a monolithic page. Use semantic HTML, accessible forms, charts with text alternatives and responsive navigation.
- Treat detailed design tokens and component breakdown in `SYSTEM_DESIGN.md` as a starting architecture. Respect the user's future final brand/design decisions.
- Prefer elegant, distinctive fintech editorial design, legible contrast and thoughtful information hierarchy rather than generic AI-generated dashboards, decorative clutter, 3D gimmicks or animation overload.
- Include a clear link to risk disclosure and site sources near financial statistics, tables and interactive examples.

## 6. Build sequence once approved

**Gate 0 — Research and definitions:** settle fictional name/branding, proposed fees, product scope and reviewed sources. Confirm rubric issue if clarification is available.

**Gate 1 — Layout and copy:** create original content map, navigation, visual style, source annotations, disclosure placement and mobile responsive wireframe.

**Gate 2 — Frontend:** implement the nine defined routes and safe mock interactions in the PRD, using reusable design primitives.

**Gate 3 — Review:** check financial accuracy, labels, citations, interactivity, accessibility, mobile layout and actual AI-use records.

**Gate 4 — Delivery:** validate production build, deploy a working public URL, check all routes on the public site and assemble submission documentation.

Do not jump to later gates without a functioning outcome from the earlier gate. If the user later revises the stack or identity, adjust the architecture explicitly rather than silently.

## 7. Rules for implementation quality

- Use TypeScript strict mode; define types for market/product, fees, sources, education and simulated holdings.
- Keep user-facing copy in concise English appropriate to a Malaysian beginner retail investor. MYR should be the local default; show USD explicitly for US-related examples.
- Display **currency**, **unit**, **market**, **as-of or illustrative label**, and **fee assumptions** for all financial illustrations.
- Fee math should be centralized, testable, and use clear minimum-fee handling and proper currency rounding. Do not mix MYR and USD totals without explicit conversion and assumptions.
- Every navigation item and interactive control must work. No dead buttons, fake search, nonfunctional CTA or empty page sections.
- Responsive checks at approx. **360 px, 768 px, and 1440 px**; keyboard access, visible focus, semantic heading order, and adequate contrast.
- No credentials, analytics IDs, personal data collection, actual financial or ID document uploads, or insecure third-party scripts.
- Never overwrite source research, lecturer instructions or team decisions without documenting the change.
- Maintain development notes for **three genuine human refinements** (e.g., a factual correction, an investor-protection improvement and a usability improvement) after they actually happen.

## 8. Required tests and release gates

Before marking the future website complete:
- `npm run lint` and `npm run build` pass; type checking passes (explicit command depends on package scripts).
- Each planned route loads directly on refresh and is reachable through navigation.
- All eight required content areas are present, understandable and appropriate to retail investors.
- Three-platform benchmarking covers all five comparison dimensions and links to original sources.
- User can complete the safe onboarding explainer, use the illustrative fee estimator and manipulate a demo watchlist.
- No real data is requested; no real trades, deposits, e-KYC processing or market feeds are implied.
- Fee examples have correct arithmetic, currencies, warnings and appropriate source separation.
- Risk disclosures, exact assignment disclaimer, references and truthful AI declaration are visible.
- Test keyboard usage, mobile menu, responsiveness, broken links and empty states.
- Verify the **deployed public URL**, not just localhost.

## 9. Output/communication expectations for Codex

When starting the future implementation, first report: (a) understood assignment scope, (b) unresolved decisions, (c) implementation plan, (d) assumptions to be used. Implement only after the user initiates the main prompt. When finished, report actual created files, tests run, known limitations and the verified URL. Never describe unexecuted tests as passing.

**Deadline from assignment:** Thursday, **31 December 2026, 5:00 PM** (the submitted URL and reference materials must be ready by then).


## Current implementation amendment — 7 November 2026

This amendment supersedes conflicting planning-only, no-third-party-script and static-market restrictions above. The master prompt authorizes all ten routes, including `/dashboard`, official read-only TradingView Advanced Chart, Ticker Tape and Market Overview, and local non-sensitive watchlist preferences. Original academic/privacy boundaries remain. No real accounts, orders, transfers, identity data or scraping.

- **Arus Vista** is the fictional working brand; tagline “A clearer view of investing.” No trademark/domain secured.
- Dashboard shares a selected instrument across chart and metadata, with validated local watchlist IDs and light/dark themes. Official widget data stays inside the provider's embeds; no prices extracted.
- Delay/availability vary by exchange and license. Never label all prices real-time or invent timestamps. Unsupported Bursa embeds show an official-link fallback; supported US charts remain available.
- Third-party embeds contact TradingView/data providers; disclose their privacy policies. Core content works without widgets.
- Evaluate current Web Components; client-only integration, fixed script allowlist, cleanup, loading and blocked-network fallbacks.
- Next.js static export enables Vercel or equivalent static HTTPS hosting; no server or API key required.
- MY 0.08% minimum RM5, US 0.10% minimum USD1 remain fictional working fees under the master prompt. Exclude statutory, exchange and FX charges explicitly.
- Exact master-prompt disclaimer is retained site-wide; three human edits remain pending until genuinely completed.
- Priority: original lecturer assignment for academics; current explicit user scope, then PRD, AGENTS, SYSTEM_DESIGN, engineering decisions.
- Original documents preserved in `docs/planning-originals/`; current decisions in IMPLEMENTATION_DECISIONS.md.


## Delivery status — 7 November 2026

The ten-route implementation, 28 unit tests, 48 Chrome browser tests, strict typing, lint and production static export passed. Published public URL: https://arus-vista.persistentflame2.chatgpt.site . Native deployment succeeded; independent public-browser outcomes are recorded in DEPLOYMENT.md and docs/qa/. Student source/brand/fee review and three genuine human improvements remain pending.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Current copy and legal-placement amendment — 2 December 2026
The user's latest explicit copy instructions supersede earlier requirements for repeated educational indicators and disclaimers throughout the interface. Read root SKILL.md before drafting or changing user-facing text. Render one Sandbox header badge and the full legal notice only in the active page footer (terminal footer on dashboard); remove repeated platform disclaimers from page bodies/cards/modals. Preserve source references, accurate market-data labels, investment-risk education, fee scope, validation and reset confirmations. All factual/non-brokerage boundaries remain: no invented licence, direct order routing, real accounts, execution speed or customer claims.
