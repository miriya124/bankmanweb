# SYSTEM_DESIGN.md — Architecture for the Educational Trading Platform Website

**Version:** 0.1, planning draft — 7 November 2026  
**Status:** Implementation authorized by the master prompt; see current amendment below.  
**Boundaries:** Use with `AGENTS.md` and `PRD.md`; the original lecturer PDF remains authoritative.

## 1. Design principles

1. **Education-first** — communicate financial services and investor risk clearly before demonstrating trade-like tools.
2. **Safe by construction** — a public fictional prototype, no actual financial transactions, real identity data, payments, advice or exchange orders.
3. **Evidence-backed** — official citations for claims, explicit distinction between researched facts and fabricated/simulated demonstrations.
4. **Human-readable** — simple content hierarchy and mobile-first responsive layout suitable for retail investors.
5. **Maintainable and deployable** — modest dependencies, no required backend, central domain constants, component reuse.

## 2. Proposed technical stack

| Layer | Recommendation | Rationale |
|---|---|---|
| Framework | Next.js App Router (current stable when building) | SEO-friendly public routes, clear component structure and straightforward deployment. |
| Language | TypeScript, strict | Safer financial value handling and consistent content schemas. |
| Styling | Tailwind CSS with CSS custom-property tokens | Responsive, coherent fintech visual language. |
| UI primitives | Accessible reusable components, optional shadcn/ui | Keyboard/ARIA support without excessive reinvention. |
| Icons | Lucide | Small, legible and consistent. |
| Charts | Optional lightweight accessible charting; text/table fallback | Only add if a sample portfolio visualization materially helps. |
| Content | Local typed TS/JSON data modules and MDX/HTML content as appropriate | No CMS or database needed for educational content. |
| State | Client-local React state for demo flows; optionally temporary session state | No login or server-side user records. |
| Data source | Maintained source registry + **explicit static demonstration fixtures** | Prevents unverified market feed claims. |
| Hosting | Vercel or equivalent public HTTPS static-friendly hosting | Fulfills working URL requirement without dedicated backend. |
| Testing | TypeScript checks, ESLint, Vitest or equivalent unit tests, Playwright or equivalent smoke tests | Catch arithmetic, routes, interaction and disclaimer regressions. |

**Implementation decision:** Start as a static-content-first web app. Avoid adding Supabase/Firebase, backend APIs, authentication, AI APIs or stock-data API unless a new explicit, justified requirement appears. Use client components only for interactive demo widgets.

## 3. Logical system diagram

```mermaid
flowchart TD
  V[Visitor in browser] --> UI[Responsive Next.js website]
  UI --> P[Educational content pages]
  UI --> I[Safe interactive demo widgets]
  P --> S[Reviewed source registry]
  P --> D[Disclaimer and risk disclosures]
  I --> F[Illustrative fee calculation module]
  I --> M[Static market demo fixtures]
  I --> K[Onboarding education stepper]
  UI --> H[Public HTTPS hosting]
  S --> O[Official external sources via outbound links]

  classDef local fill:#eef3ff,stroke:#6583c0,color:#152544
  class P,I,S,D,F,M,K local
```

**No server receiving user-sensitive information.** External citations are outbound links only, not an integration with regulators or brokerage systems.

## 4. Routes and functional boundaries

| Route | Main component modules | State/data dependency | Risk notes |
|---|---|---|---|
| `/` | Hero, value cards, investor audience, quick overview, disclaimer | `brandConfig`, copy | Do not resemble a licensed deposit service. |
| `/markets` | Market category tabs, product explainer cards, risks | `marketContent`, `sampleInstruments` | Samples must say not live. |
| `/getting-started` | Onboarding flow diagram, optional stepper, security guidance | `onboardingSteps` | No personal fields, photos, uploads or verification attempts. |
| `/pricing` | Proposed rate tables, estimator, worked examples | `proposedFeeRules`, `calculateFee` | Clear currencies; actual third-party fees not invented. |
| `/features` | Watchlist demo and feature explanations | `sampleInstruments`, ephemeral local UI state | No stock orders, streaming data or implied profit. |
| `/safety` | Risk matrix, SC scam-check links, privacy and security concepts | `riskEducation`, `sourceRegistry` | No unsupported claims of implemented bank-grade security. |
| `/learn` | Beginner lesson cards, glossary, responsible investing tips | `lessons`, `glossary` | Educational only, no personalized recommendations. |
| `/why-us` | Positioning, three-platform benchmark matrix, differentiator cards | `benchmarkData`, `sourceRegistry` | Comparisons attributed; pricing/promotion dates checked. |
| `/sources` | References, AI use declaration, full disclaimer | `sourceRegistry`, `aiUseRecord` | Three human improvements must be factual. |

Responsive header and footer remain common to all routes.

## 5. Suggested repository structure (future Codex task)

```text
project/
├── AGENTS.md
├── PRD.md
├── SYSTEM_DESIGN.md
├── public/
│   ├── branding/                 # Original brand assets only
│   └── illustrations/            # Original / licensed / credited assets
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── markets/page.tsx
│   │   ├── getting-started/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── features/page.tsx
│   │   ├── safety/page.tsx
│   │   ├── learn/page.tsx
│   │   ├── why-us/page.tsx
│   │   └── sources/page.tsx
│   ├── components/
│   │   ├── layout/                # Header, Footer, Nav
│   │   ├── shared/                # PageHeader, Disclaimer, SourceLink, RiskNote
│   │   ├── markets/               # ProductCard, MarketTabs
│   │   ├── onboarding/            # EducationalStepper
│   │   ├── pricing/               # FeeTable, FeeEstimator
│   │   ├── demo/                  # SampleWatchlist
│   │   ├── education/             # LessonCard, Glossary
│   │   └── comparisons/           # BenchmarkTable
│   ├── content/
│   │   ├── brand.ts
│   │   ├── markets.ts
│   │   ├── onboarding.ts
│   │   ├── pricing.ts
│   │   ├── features.ts
│   │   ├── safety.ts
│   │   ├── education.ts
│   │   ├── benchmarks.ts
│   │   ├── sources.ts
│   │   └── ai-use.ts
│   ├── data/
│   │   └── demo-instruments.ts
│   ├── lib/
│   │   ├── fees.ts
│   │   ├── currency.ts
│   │   └── formatting.ts
│   └── types/
│       └── domain.ts
├── tests/
│   ├── fees.test.ts
│   ├── content-completeness.test.ts
│   └── navigation.spec.ts
└── package.json
```

This is a **target structure**, not a claim that files exist yet.

## 6. Content and data contracts

Types below are illustrative interfaces to guide future implementation. They deliberately exclude sensitive/customer-account schemas.

```ts
type MarketCode = 'MY' | 'US';
type CurrencyCode = 'MYR' | 'USD';
type ProductKind = 'equity' | 'etf';
type VerificationStatus = 'verified' | 'needs-recheck' | 'illustrative';

interface SourceReference {
  id: string;
  title: string;
  publisher: string;
  url: string;
  checkedAt: string;           // ISO date of manual source review
  supportsClaims: string[];    // statement IDs or meaningful topic tags
  status: VerificationStatus;
}

interface ProductExplainer {
  id: string;
  category: ProductKind;
  market: MarketCode;
  title: string;
  description: string;
  risks: string[];
  sourceIds: string[];
}

interface DemoInstrument {
  id: string;
  label: string;
  symbol: string;              // Example identifier, not an orderable security
  market: MarketCode;
  currency: CurrencyCode;
  priceSample?: number;        // strictly static illustration if present
  sampleAsOfLabel: string;     // e.g. 'Illustrative demo values, not live'
  isDemo: true;
}

interface ProposedFeeRule {
  market: MarketCode;
  productTypes: ProductKind[];
  currency: CurrencyCode;
  ratePercent: number;         // 0.08 means 0.08%, NOT 8%
  minimumBrokerage: number;    // in native currency units
  platformFee: number;        // 0 unless explicitly proposed otherwise
  status: 'illustrative-proposed';
  excludedCostNotes: string[]; // market charges, tax, FX, etc.
}

interface FeeEstimate {
  currency: CurrencyCode;
  notional: number;
  brokerage: number;
  platformFee: number;
  estimatedSubtotal: number;
  excludedCosts: string[];
  isAllIn: false;
}

interface BenchmarkEntry {
  name: string;
  products: string;
  fees: string;
  digitalFeatures: string;
  customerExperience: string;
  investorProtection: string;
  sourceIds: string[];
  verifiedAt: string;
}

interface LearningArticle {
  slug: string;
  title: string;
  readingMinutes: number;
  summary: string;
  riskReminder?: string;
  sourceIds: string[];
}

interface AiUseRecord {
  actualTools: string[];
  actualUses: string[];
  verifiedHumanChanges: Array<{
    before: string;
    after: string;
    reason: string;
  }>;
  readyForPublication: boolean;
}
```

**Content validation:** No page may claim a verified fact without a valid `sourceId`. Demo figures must be flagged `isDemo`, all proposed fee rules `illustrative-proposed`. The AI declaration must not be marked publish-ready unless **exactly three or more genuine changes** are present and reviewed.

## 7. Calculations and business rules

### 7.1 Fee estimator

Proposed MY brokerage: **0.08%, minimum RM5**, proposed US brokerage: **0.10%, minimum USD1** (editable planning assumptions from the PRD, not actual brokerage regulations).

```text
INPUT: market, type, tradeNotional
VALIDATION: tradeNotional is finite and > 0
RATE: applicable proposedFeeRule.ratePercent
BROKERAGE = max(tradeNotional * RATE / 100, minimumBrokerage)
BROKERAGE = round to native-currency cents using a safe decimal approach
SUBTOTAL = brokerage + proposed platformFee
OUTPUT: currency, tradeNotional, brokerage, subtotal, explicit excluded cost notes
```

For an RM2,000 MY trade: `max(2000 × 0.08/100, 5.00) = RM5.00` **brokerage only**. Do not show a synthetic complete transaction cost without up-to-date verified additional-fee rules. An undefined FX conversion rate means the interface must **not** fabricate USD↔MYR conversions.

**UX:** editable amount; market selector; accessible validation text; explicit formula/assumptions; labels for currency, minimum fee and extra charges. No “Buy”, “Sell”, “Execute”, or “Deposit” API controls.

### 7.2 Demo watchlist

`sampleInstruments` is a fixed collection. A user can search/filter available samples and add/remove chosen IDs from the temporary UI watchlist. The interaction cannot submit an order, read brokerage accounts, or connect to an exchange. On reset/refresh it may clear; show an explanation if appropriate.

### 7.3 Illustrative e-KYC steps

1. Understand account eligibility, product risks and purpose of onboarding.
2. Real brokers may collect basic identity/contact details (website explains only; **does not request them**).
3. Explain document and facial/liveness verification conceptually; no upload/camera integration.
4. Explain risk/suitability assessment, investor terms, and privacy considerations.
5. Explain review/approval conceptually; finish with **“Demo completed — no account created.”**

Do not present a fake approval certificate, confirmed identity, generated ID, or verified-broker badge.

## 8. Component/system interactions

### Example A — fee estimate

```mermaid
sequenceDiagram
  actor V as Visitor
  participant C as FeeEstimator UI
  participant R as Proposed Fee Rules
  participant L as Fee Calculator
  V->>C: Select MY equity and enter RM2,000
  C->>R: Read proposed MY fee rule
  C->>L: Compute brokerage-only estimate
  L-->>C: RM5 + excluded charge notes
  C-->>V: Show illustrative breakdown + disclaimer
```

### Example B — onboarding education

```mermaid
sequenceDiagram
  actor V as Visitor
  participant UI as Educational Stepper
  participant S as Static Onboarding Copy
  V->>UI: Open getting-started page
  UI->>S: Load safe explanations
  S-->>UI: Five-step outline
  V->>UI: Next / Back through steps
  UI-->>V: Display educational explanation
  V->>UI: Finish
  UI-->>V: No account created; no information collected
```

## 9. Visual design system (direction, not locked branding)

**Visual concept:** Professional Malaysian-market fintech editorial interface—calm, credible, restrained and human-readable, with distinctive original branding decided by the team. Avoid copying the UI design of any benchmarked broker.

- **Layout:** generous white space; 12-column desktop grid; mobile-first single-column content; sticky/simple navigation only if it aids orientation.
- **Typography:** accessible modern sans-serif; strong headings, short paragraphs and clear table labels; prevent extremely small finance fine print.
- **Palette:** neutral surface, deep ink, one original accent and semantic warning tone. Avoid trading-green as a misleading promise of gains. Actual hex tokens to be approved with brand.
- **Information rhythm:** concise hero → simple financial explanation → example or interactive proof → risk context → verified sources.
- **Component library:** navigation, buttons, input controls, card, tab, comparison table, data/source footnote, disclaimer, risk tile, pricing breakdown, education tile, accordion if needed.
- **Motion:** minimal and optional, no distracting stock tickers; honor reduced-motion.
- **Data visuals:** if included, charts show axes/legend and alternative readable text, and carry a prominent demo label.

### Responsive behaviour

- **Mobile (around 360 px):** clear stacked cards, pricing/benchmark tables horizontally scrollable or represented as accessible stacked comparison cards, large tap targets and functional menu.
- **Tablet (around 768 px):** 2-column cards where appropriate, compact header.
- **Desktop (around 1440 px):** focused maximum-width content, multi-column comparisons and uncluttered negative space.

## 10. Accessibility, metadata and privacy

- Semantic `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>` and heading order.
- Keyboard-operated tabs/menus/stepper; visible focus; labels, validation and screen-reader-friendly outputs.
- Tables with headers; avoid communicating up/down trends by color alone.
- Page-specific metadata, descriptive titles and accessible external-link names.
- Production HTTPS; no personal information capture; no credentials; no secrets, tracking pixels or external JavaScript required for core experience.
- Source links may open other sites; display publisher/checked date in source registry.
- Add accessibility and content testing before deployment. No claim of legal/technical PDPA compliance for a real broker because this is not an actual one.

## 11. QA test matrix

| Category | Must test |
|---|---|
| Mandatory content | Each of the eight lecturer sections exists; benchmark/AI/disclaimer present. |
| Disclaimer | Exact text present and linked or visible from every page; clear on home and simulated flow. |
| Source integrity | Every regulated/financial claim has source citation; no broken official links; recheck fee dates. |
| Fee maths | Correct minimum handling, 0.08 vs 8 conversion, currency format, decimals; separate excluded charges. |
| Input edge cases | Empty, zero, negative, alphabetic, non-finite, huge values handled safely. |
| Watchlist | Add/remove, duplicate prevention, search/filter, empty state; clear 'demo' label. |
| Onboarding | Stepper next/back, progress and completion; no real private fields/data upload. |
| Navigation | Every internal URL works and refreshes; active link state; responsive menu. |
| Accessibility | Keyboard only, accessible form errors, focus, heading structure, contrast, chart alternatives. |
| Responsiveness | 360px, 768px, 1440px; no clipped tables/controls, readable text. |
| Public launch | HTTPS public URL, no 404s, no uncaught errors; independent new-session check. |
| Truthfulness | No invented licensing, guarantees, live market data, credentials, simulated approvals or completed AI edits. |

## 12. Content publication / review gate

Before deployment, the group must:

1. Approve original branding and final proposed rates.
2. Review official competitor, regulator and privacy sources with **last verified** dates.
3. Resolve or record uncertainty around the 'Takaful product requirements' rubric cell.
4. Review the full investor risk page and remove any overconfident claims.
5. Produce the actual AI Use Declaration, with proof for three human improvements.
6. Run quality/accessibility/functional checks; record commands and outcomes.
7. Deploy and independently verify the URL; collect references for course submission.

## 13. Not-yet-decided architecture choices

- Platform name/logotype and exact design tokens.
- Whether optional watchlist/fee estimator should preserve temporary state across reloads (default: no required persistence).
- Final fictional fee schedule and whether additional external charges are provided numerically only after verification.
- Whether the future site should use a single-page layout with anchors or the proposed nine-route structure; default nine routes for clarity.
- Deployment service and any constraints from the group's environment.

**The main build prompt was received on 7 November 2026.**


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
