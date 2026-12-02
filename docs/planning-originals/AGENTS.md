# AGENTS.md — BWBBK2013 Digital Trading Platform Website

> Project state: **PLANNING ONLY**. This file governs a future Codex implementation. Do not start writing the application until the user explicitly provides the main implementation prompt.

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
