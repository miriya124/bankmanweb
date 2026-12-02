# PRD.md — Fictional Digital Trading Platform Website

**Course:** BWBBK2013 Bank Management, Semester A261  
**Assessment:** Assignment 1 — Creating a Digital Trading Platform Website (15% per handout)  
**Version:** 0.1 — research-backed planning draft, 7 November 2026  
**Product status:** Implementation authorized; fictional working brand Arus Vista.  
**Submission due:** Thursday, 31 December 2026, 5:00 PM (per assignment)  
**Authoritative brief:** `Assignment 1 - Website.pdf`, pages 1–4

## 1. Executive summary

Design an original, public, professional **educational marketing and exploration website** for a **fictional Malaysian digital trading platform**. The experience should let a beginner retail investor learn what the platform would offer, which products it would support, how digital account opening/e-KYC would work, what trading might cost, which features help decision-making, and how to recognize and mitigate investment and security risks.

**Proposed positioning (team decision pending):** A **learn-first, transparency-first** brokerage concept for **new and cautious Malaysian retail investors**, offering Bursa Malaysia stocks, selected US stocks and ETFs in a low-complexity, **cash-only, no-margin** conceptual offering.

**Core differentiator:** Plain-language explanations, up-front fee examples, an onboarding explainer and safety prompts integrated into the customer journey—rather than an overloaded trading terminal.

This is **not** a regulated financial service, a live brokerage, a real KYC service, a trading advice tool or an operational exchange connection.

## 2. What the lecturer actually requires

The rows labeled **MANDATORY** are derived from pages 1–3; the implementation ideas in the rightmost column are **proposed design choices**, not explicit lecturer demands.

| ID | Classification | Lecturer requirement | Proposed acceptance evidence | Assignment page |
|---|---|---|---|---|
| BR-01 | MANDATORY | Original fictional trading platform brand and website | Original name, purpose, audience, distinct brand identity and working pages | 1 |
| BR-02 | MANDATORY | About platform | Purpose, target customers and value proposition stated clearly | 1 |
| BR-03 | MANDATORY | Markets and products | Explain Malaysian equities, international equities and/or relevant ETFs | 1 |
| BR-04 | MANDATORY | Digital account opening and e-KYC | Step-by-step explanation of basic verification, plus safety note | 1 |
| BR-05 | MANDATORY | Fees and charges | Clearly proposed brokerage fees and other relevant charges, with currency and examples | 2 |
| BR-06 | MANDATORY | Suitable digital features | Explain relevant digital features; selected mock features work as a demonstration | 2 |
| BR-07 | MANDATORY | Risk management and investor protection | Market, cyber, scam and personal-data risks with corresponding mitigations | 2 |
| BR-08 | MANDATORY | Investor education | Beginner learning material on responsible investing and risk | 2 |
| BR-09 | MANDATORY | Competitive positioning | Clear differentiation from digital/traditional brokerages | 2 |
| BR-10 | MANDATORY | Benchmark **at least three** broker platforms | Comparison of products, fees, digital features, UX and protection, with official references | 2 |
| BR-11 | MANDATORY | AI Use Declaration | Actual tools, actual purposes and three real team-made improvements | 2 |
| BR-12 | MANDATORY | Professional presentation and clear communication | Responsive, clear, organized, appropriate for retail investors | 3 |
| BR-13 | MANDATORY | Reliable information with acknowledgement | In-page references and consolidated source registry | 3 |
| BR-14 | MANDATORY | Educational-purpose disclaimer | Required disclaimer shown prominently, available site-wide | 3 |
| BR-15 | MANDATORY | Accessible through a working URL | Deployed website opens publicly; submitted with supporting sources | 1, 3 |
| BR-16 | PERMITTED, NOT REQUIRED | Generative AI / AI website builder | Allowed only if verified and improved by students | 1–2 |
| BR-17 | OPTIONAL | Graphics, tables, videos, calculators and interactivity | Use only when they improve visitor comprehension | 3 |

**Important distinction:** The handout says the website must *explain* digital account opening and digital features. It does **not** require an actual trading engine, live exchange data, real e-KYC verification, money transfers, storage of customer records or an AI trading adviser.

## 3. Grading-oriented goals and anomaly

The marking rubric on page 4 assesses **References, Relevance, Optimisation, Curation, Articulation**. Design choices should support these:

| Rubric criterion | Practical design implication |
|---|---|
| References | Prefer regulator/exchange/broker primary sources, cite each sensitive claim; keep source links usable. |
| Relevance | Address all eight required topics without unrelated products or features. |
| Optimisation | Integrate the data into useful market explanations, fee tables, and customer guidance—not scattered facts. |
| Curation | Logical IA, short sections, consistent cross-links, no duplicate or contradictory copy. |
| Articulation | Simple English, define financial jargon, include examples, communicate risks alongside benefits. |

**Unresolved handout inconsistencies:** The Relevance/Excellent cell says **“Takaful product requirements”**, conflicting with the digital trading assignment elsewhere; likely a copy/paste issue. Rubric says “15%” while presenting five 4–5-point criteria with overlapping band endpoints. Do not infer a precise weighting or replace the topic. Ask the lecturer for clarification if feasible.

## 4. Users and experience objectives

### Primary persona — beginner Malaysian retail investor

- Age/experience: adult, new to equities/ETFs, often mobile-first.
- Wants: simple product explanations, transparent pricing, safe onboarding and trustworthy educational content.
- Concerns: scams, confusing costs, market volatility, risking savings, complex jargon.
- Success: understands markets, fees, the illustrative onboarding sequence and how to check a brokerage's authorization.

### Secondary persona — cautious self-directed investor

- Familiar with basic equities; compares fees, available markets and security practices.
- Wants quick feature overview, a fee example, differentiated value and references.

### Primary visitor journey

`Home (what/for whom) → Markets (what) → Pricing (cost) → Getting started (process) → Safety/Learn (risks and responsible behaviour) → Why us (choice) → Sources (verify).`

### Success measures (quality gates, not fictional usage metrics)

- All **eight content categories** can be located quickly through navigation.
- A reviewer can compare the proposed brokerage fees for MY and US examples without ambiguity.
- Every example marked fictional/sample/illustrative as applicable.
- A reviewer can find three official competitor sources and the exact disclaimer.
- Public site is usable on phone and desktop; key interactions are usable with a keyboard.

## 5. Scope and release priorities

### P0 — must ship before submission

1. An original brand and coherent responsive site design.
2. All eight content categories and transparent sources/disclaimer.
3. Three-broker benchmark with the lecturer's five comparison dimensions.
4. User-safe e-KYC **explanation** with optional interactive walkthrough; no real submission.
5. Proposed fee table and at least one clearly labeled illustrative fee example.
6. Investor risk matrix and beginner learning cards.
7. A true AI Use Declaration and functional public deployment.

### P1 — useful distinctive demonstration (recommended, not lecturer-mandated)

- **Fee estimator:** MYR or USD trade size with the fictitious brokerage formula; clearly separate third-party charges and make assumptions visible.
- **Demo watchlist:** add/remove sample instruments from a small seeded fixture list; *no live pricing*.
- **Guided onboarding stepper:** four/five steps in a non-PII flow, showing progress and what real brokers may request.

### P2 — optional only if P0/P1 are polished

- Demo portfolio allocation visualization or a 3-question responsible-investing quiz.
- Filterable educational glossary.
- Multi-language interface.

### Explicitly out of scope

Real accounts, OAuth or passwords; uploading NRIC/passport/face images; actual e-KYC; funds transfers; share order placement/execution; payment integrations; broker accounts; customer database; real-time quotes; margin or leverage; options/futures/crypto products; paid APIs; live stock prediction; automated investment advice. A future user instruction may change engineering scope, but not the assignment's fictional/educational constraint.

## 6. Information architecture and page content

**Nine planned public routes** (can be consolidated if usability is demonstrably better):

| Route | Page | Required content and evidence |
|---|---|---|
| `/` | Home / About | Hero, original visual identity, audience, problem/value, sample benefits, educational demo banner, risk/disclaimer preview. |
| `/markets` | Markets & Products | MY equities, US equities, ETFs: definition, basic operation, suitable use case, key risks and sample instrument cards. |
| `/getting-started` | Digital Onboarding & e-KYC | Explain eligibility conceptually; account details → ID verification → face/liveness check → suitability/terms → review/activation; **not a real application**. |
| `/pricing` | Fees & Charges | Fictitious proposed brokerage fee tables, market-related/FX cost notes, example breakdown, optional calculator, explicit assumptions. |
| `/features` | Digital Features | Selected watchlist, transparent fee preview, education/prompts; working *demo* interactions where applicable. |
| `/safety` | Risk & Protection | Risk matrix; account security *concepts* (MFA), phishing/scam recognition, data privacy, safer decision habits, verified regulator links. |
| `/learn` | Investor Education | Plain-language topics: stocks vs ETFs, diversification, volatility, investment horizons, risks, costs, scam red flags; optional glossary/quiz. |
| `/why-us` | Competitive Positioning | The platform's deliberate positioning, three-broker benchmark summarized without copying their identities or website designs. |
| `/sources` | Sources, AI & Disclosures | Source registry, update dates, honest AI Use Declaration, full educational disclaimer and prototype limitations. |

Global elements: logo/home link; responsive menu; `Educational Demo` badge; risk disclosure access; footer with disclaimer/source links and no false licensing claims.

## 7. Detailed functional requirements

| ID | Priority | Requirement | Testable acceptance condition |
|---|---|---|---|
| FR-01 | P0 | Navigation | Every advertised page has a working link, clear current-state indication and direct URL support. |
| FR-02 | P0 | Original fictional identity | Name, logotype and visual system are original; no stock broker logo or copied brand. |
| FR-03 | P0 | Products overview | At least one local equity, one international equity and an ETF category explained; all sample instruments explicitly illustrative. |
| FR-04 | P0 | Fee schedule | MY and US illustrative proposed brokerage rate and minimum are clear, as are account/transfer/FX/market fees where relevant. |
| FR-05 | P0 | e-KYC explainer | Every stage has a purpose, safety context, and a statement that no identity data is collected. |
| FR-06 | P0 | Digital features | Features solve beginner customer needs rather than presenting an arbitrary feature list. |
| FR-07 | P0 | Protection content | Market, liquidity, currency, cyber, fraud and privacy risks explained; margin risks noted as not applicable to cash-only concept. |
| FR-08 | P0 | Education | Beginner lessons use definitions, examples, and explicit “not advice” context. |
| FR-09 | P0 | Comparison | Exactly structured five-column benchmark for >=3 real brokers with official source attribution; no unsupported claims. |
| FR-10 | P0 | Source traceability | Source registry records URL, title, owner, last review date, and claim supported. |
| FR-11 | P0 | AI disclosure | States actual tools, actual uses, and **three completed, verifiable student edits**; no invented edits. |
| FR-12 | P0 | Disclaimer | Exact required disclaimer present on home page and accessible from every page. |
| FR-13 | P0 | Responsive & accessible | Appropriate semantic headings, focus states, no overflow, readable mobile typography and keyboard navigation. |
| FR-14 | P1 | Demo fee estimator | For positive numeric trade values, computes transparent fictitious brokerage costs from a single tested fee rule; handles blanks, negatives and invalid inputs. |
| FR-15 | P1 | Demo watchlist | Users can add/remove from known sample instruments, see clear demo-data label, and get empty-state feedback. |
| FR-16 | P1 | Onboarding walkthrough | Interactive step progress/back controls work; never requests ID images, NRIC, bank details or personal login info. |
| FR-17 | P0 | Deployment | Public production URL loads all main routes and assets; supporting documentation ready. |

## 8. Markets, financial illustrations and fees

### Proposed product catalog (fictional concept)

| Market | Investment type | Visitor-level explanation | Key risk emphasis |
|---|---|---|---|
| Bursa Malaysia | Malaysian listed equities | A share is a partial ownership interest in a company traded on a stock exchange. | Volatility, company risk, liquidity, potential capital loss. |
| US markets | US listed equities | Exposure to companies listed overseas; currency handling may affect total return. | Price risk, foreign exchange risk, differing market hours/regulations. |
| Malaysian/US markets | ETFs | A fund traded on an exchange which may hold a basket of assets. | Still subject to market risk, fees and tracking differences. |

**Excluded deliberately:** leveraged/margin products and complex derivatives. Avoid suggesting they are available in the fictional product.

### Initial fee *proposal* for design discussions — NOT a verified live broker rate

These numbers are **editable team planning assumptions** to make the eventual website and fee-estimator requirements concrete. They are **not** stated in the assignment and must be approved before being published as the platform's fictional proposal.

| Component | Proposed illustrative treatment |
|---|---|
| Malaysian equities / Malaysian ETFs brokerage | **0.08% of notional; minimum RM5 per order** |
| US equities / US ETFs brokerage | **0.10% of notional; minimum USD1 per order** |
| Account opening | Proposed RM0 |
| Inactivity fee | Proposed RM0 |
| Currency conversion | State that FX costs/spreads may apply; numeric policy **TBD** |
| Malaysian clearing/stamp duty/SST | Itemize as **external applicable charges**; do not claim all fees are included; verify official rules before publishing any numeric values. |
| US regulatory / third-party charges | Explain potential extra charges and that applicability depends on trade and prevailing rules; do not invent actual rate tables. |

Illustrative MY brokerage-only example: an **RM2,000** MY equity order yields `max(RM2,000 × 0.08%, RM5) = RM5 brokerage`, **excluding other applicable charges**. Do not label this as an all-in cost.

**Currency handling:** keep brokerage estimate per market in its native currency. Never add or compare USD with MYR without explicit exchange-rate context. Avoid false precision in samples.

## 9. Benchmarking: initial verified research foundation

The lecturer requires **at least three** brokers and comparison across **Products / Fees / Digital Features / Customer Experience / Investor Protection**. The following is an initial official-site research foundation checked **7 November 2026**; it still needs a final source audit near submission because promotions and pricing can change.

| Dimension | Moomoo Malaysia | Rakuten Trade | FSMOne Malaysia |
|---|---|---|---|
| Products | Malaysian/US equities and ETFs, plus other international products per official site. | Bursa, US and HK equity trading offerings. | Multi-asset funds, stocks, ETFs, bonds and managed portfolios. |
| Fees | Official MY schedule lists 0.03% commission plus RM3/order platform fee; promotions may alter commission. | Tiered MY brokerage (e.g., RM2.88 for orders RM100.01–9,999.99, per official FAQ); other charges also apply. | Official MY stocks pricing lists 0.05%, minimum RM8.80; no platform fee listed for this product. |
| Digital features | Research/market tools, watchlists and digital information features. | Web/app trading, market research, price/volume alerts, and investment scheduling. | Multi-asset online platform, research content, RSP/automated savings options. |
| Customer experience | Broad-market, feature-rich app with online onboarding. | Digital-first onboarding and self-directed trading app/web experience. | Unified multi-product account experience across app and web. |
| Investor protection | Official disclosure of fees and margin risk; check exact regulatory authorization claims with the SC. | Official scam-warning content and mandatory MFA details; independent SC checks encouraged. | Official site describes iFAST Capital licensing and Bursa participation; don't infer guarantees from a licence. |

**Official primary sources for these claims:**

- Moomoo Malaysia product/pricing overview: https://www.moomoo.com/my/pricing
- Moomoo Malaysia stock fee schedule: https://www.moomoo.com/my/support/topic9_137
- Rakuten Trade brokerage schedule: https://www.rakutentrade.my/faqs/charges-and-fees
- Rakuten Trade digital features: https://www.rakutentrade.my/services
- Rakuten Trade security/MFA: https://www.rakutentrade.my/faqs/multi-factor-authentication-mfa/how-do-i-register-my-device-for-mfa
- Rakuten Trade anti-scam advisory: https://www.rakutentrade.my/scam-alert
- FSMOne MY stock pricing: https://www.fsmone.com.my/pricing/stocks
- FSMOne company/features/licensing: https://www.fsmone.com.my/about-us

**Interpretation, not a sourced fact:** The fictional concept can differentiate by **beginner financial literacy + safety-first explanations + transparent proposed fee estimates**, rather than claiming to beat competitors' prices or security standards. Avoid claims like “Malaysia's safest” or “lowest fees.”

## 10. Investor protection and responsible educational content

Use a risk → consequence → preventive practice presentation:

| Risk | Beginner explanation | What the website should teach/show |
|---|---|---|
| Market / company | Security prices fluctuate; loss of invested capital is possible. | Diversification, long horizon where appropriate, no guaranteed returns. |
| Liquidity | Some securities may be hard to sell quickly at the expected price. | Volume and bid/ask concept; avoid assumptions of instant execution. |
| Currency | MYR/USD changes affect overseas-investment value. | Currency/FX caution on US pages and examples. |
| Cybersecurity | Account theft and credential reuse can expose holdings. | Illustrate strong passwords/MFA as **real-world good practices**, not implemented fictitious security features. |
| Fraud / scam | Impersonators and unrealistic promised returns can trap investors. | Link SC Investment Checker and scam awareness; never solicit money. |
| Data protection | Identity, biometric and financial information are sensitive. | Explain purpose and privacy principles without collecting actual data. |
| Margin/leverage | Borrowing increases risk and may create debt. | State cash-only concept does not offer margin; briefly explain why. |

**Required disclaimer — include exactly or equivalently in rendered website:**

> This website and digital trading platform are developed for educational purposes only as part of BWBBK2013 Bank Management. The platform does not provide actual financial services or investment advice.

## 11. Research and regulatory source registry (official starting points)

Use these as verification sources for *educational explanations*, not as a claim that the fictitious platform is authorized or compliant:

| Source | Purpose |
|---|---|
| Securities Commission Malaysia — Digital Guidelines: https://www.sc.com.my/development/digital/guidelines | Context for digital broker regulation and related risk guidance. |
| SC — Investment Checker: https://www.sc.com.my/investment-checker | Teach visitors to verify real brokerage authorization. |
| SC — Scam guidance: https://www.sc.com.my/investor-empowerment/scam | Source for scam awareness and preventive practices. |
| SC — Investor Alert List: https://www.sc.com.my/investor-alert | Link to official investor warnings; list is not exhaustive. |
| Malaysia Personal Data Protection Commissioner — PDPA: https://www.pdp.gov.my/en/akta709/ | Privacy/data protection context, check current amendments. |
| Official brokerage sources above | Benchmark real product features, rates and security disclosures. |

For each factual statement shown, retain `sourceId`, `sourceURL`, `title`, `publisher`, `checkedAt`, and `status`. Avoid copying source paragraphs. Date-sensitive figures must be rechecked shortly before deployment.

## 12. AI Use Declaration — must record actual work, not invent it

Include on `/sources`, and preferably in the written submission as well:

```
AI tool(s) used:
- [Enter the actual tools used, e.g. Codex, ChatGPT, Canva; remove anything not used.]

How AI tool(s) were used:
- [Describe what the team genuinely used them for: planning, draft copy, UI coding, editing, etc.]

Three important changes or improvements made by the group to AI-generated output:
1. [Real change, before → after, and why it mattered.]
2. [Real change, before → after, and why it mattered.]
3. [Real change, before → after, and why it mattered.]

Content verification:
- [Who checked which official pages and when.]
```

Do **not** represent suggested future edits as completed human edits. Maintain genuine evidence as work progresses.

## 13. Non-functional requirements

- **Accessibility:** WCAG 2.2 AA-level intent; keyboard navigation; meaningful accessible names; visible focus; adequate contrast; reduced-motion preference; screen-readable charts.
- **Responsive design:** mobile-first, particularly approximately 360 px, 768 px and 1440 px.
- **Performance:** avoid big runtime bundles, unoptimized photography and unnecessary animation; prioritize meaningful content.
- **Security/privacy:** HTTPS deployment; no real PII collection, ID documents, payments or credential collection.
- **Clarity:** plain English; define technical words when first used; use consistent MYR/USD notation; no guarantee/promise language.
- **Quality:** no broken routes, placeholder click targets, console crashes, overflow, unlabeled samples or dead external links.
- **Maintainability:** content and source registry organized separately from components; central fee calculation function tested.
- **Source governance:** all externally-derived statements reviewed and linked; dated information marked by update date.

## 14. Definition of done and submission checklist

- [ ] Final fictional name and visual identity approved; no unlicensed borrowed branding.
- [ ] All eight lecturer content areas clearly present.
- [ ] At least three official broker benchmarks; five comparison criteria per broker.
- [ ] Proposed fees are **not confused** with real competitors' fees or statutory charges.
- [ ] Safe conceptual e-KYC explanation, no personal-data collection.
- [ ] Risk management, scam guidance and responsible-investing lessons reviewed.
- [ ] Required educational disclaimer shown prominently and site-wide accessible.
- [ ] Real AI tools, uses and three verifiable student-made improvements recorded.
- [ ] Source links, names and dates audited.
- [ ] Usable on mobile/desktop, keyboard accessible, good readability.
- [ ] Any demo interaction works and identifies sample data.
- [ ] Public site URL works in a new browser session, all routes load.
- [ ] URL plus supporting documentation/references ready for course submission.

## 15. Decisions still open (do not silently assume they were approved)

1. Original brand/name/logo (must not duplicate a real provider).
2. Team approval or revision of the **illustrative proposed** fees in section 8.
3. Whether P1 features remain 3 demos or are reduced for project time.
4. Whether all website content will be English-only or bilingual; recommended English-only v1.
5. Final design system/colors and approved source-check dates.
6. Lecturer clarification of the **Takaful** rubric text and apparent scoring ambiguity.
7. Deployment destination and who holds the final public URL.

## 16. Work plan (planning now; build only after main Codex prompt)

1. **Requirements:** agree on brand/product/fee concept; clarify anomaly if possible.
2. **Evidence:** validate three competitors' official sources, SC guidance, and fee explanations.
3. **Content:** prepare copy, source linking and risk/education pages.
4. **UX/UI:** route wireframes, visual identity, interaction specifications.
5. **Implementation:** build the site, then test calculations/navigation/accessibility.
6. **Audit:** verify sources, document actual AI usage/refinements, remove misleading claims.
7. **Deployment/submission:** live URL + reference documentation by the lecturer's due date.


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
