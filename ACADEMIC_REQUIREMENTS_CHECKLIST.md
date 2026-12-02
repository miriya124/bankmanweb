# Academic requirements and submission checklist

Reviewed: 7 November 2026. Course: BWBBK2013 Bank Management, Semester A261, Assignment 1.

The original four-page `Assignment 1 - Website.pdf` in the supplied Downloads location was read. Its requirements are the academic authority; the master implementation prompt authorises the additional read-only market workspace. The original handout is not rewritten or redistributed in this project.

“Implemented” below means the content or code is present and was inspected. It does not assert that production, browser or accessibility verification has passed. The project handover records actual engineering results separately.

## Lecturer requirements

| Requirement | Route / evidence | References | Verification status |
| --- | --- | --- | --- |
| Original fictional platform name, identity and website | `/`; original Arus Vista wordmark and site design | Original project work, not a real brokerage | Implemented; student review of working brand pending. No trademark/domain clearance claimed. |
| About the Platform: purpose, audience and value | `/`, `/features`, `/why-us`; Malaysian beginner/intermediate focus, market observation, education and transparent costs | Project positioning and declared scope | Implemented; copy inspected. |
| Markets and Investment Products | `/markets`; Malaysian shares, international shares and ETFs; `/dashboard` instrument directory | Bursa Assist share/ETF explainers, Invest Malaysia, Investor.gov international investing, State Street SPY | Implemented; official references reviewed. Bursa embedding limitation explicitly disclosed. |
| Digital Account Opening and e-KYC | `/getting-started`; five steps, Previous/Next, completion and restart | Handout’s explanatory requirement; SC Investment Checker and privacy/risk resources | Implemented; no identity fields, uploads, cameras or real verification. Completion text is “Demo completed — no real account was created.” |
| Fees and Charges | `/pricing`; MY and US proposal, minimum fees, calculator, worked examples and exclusions | Fictional project rates distinguished from external broker references | Implemented; MY 0.08%/minimum RM5 and US 0.10%/minimum USD1. Student approval of final proposal pending. Numeric statutory charges deliberately not invented. |
| Appropriate Digital Features | `/dashboard`, `/features`; external charts, watchlist/search/filter, theme, educational tools and fee estimator | Official TradingView widgets and documented data limits | Implemented; operational status is limited to actual features. Portfolio monitoring is labelled a concept, not a connected account. External widget verification belongs in final engineering QA. |
| Risk Management and Investor Protection | `/safety`; market/company, liquidity, concentration, currency, cyber, scam, identity/privacy and margin risks with preventive habits | SC checker/alert/scam pages, Investor.gov risk/accounts/international/diversification, PDPA principles, Rakuten MFA/scam guidance | Implemented; official source review completed by AI-assisted tooling, independent student review pending. No fictional licensing or protection guarantees. |
| Investor Education | `/learn`; eight lessons, examples, risk reminders, glossary search and three-question quiz | Bursa, Investor.gov, SC and TradingView chart guidance | Implemented; quiz is an educational check and not a suitability assessment. |
| Competitive Positioning | `/why-us`; learn-first differentiation and honest distinction from execution services | Three real providers’ official references | Implemented; no unsupported “safest”, “best” or “lowest fee” claim. |
| Benchmark at least three providers | `/why-us`; Moomoo Malaysia, Rakuten Trade, FSMOne Malaysia | Official source links beneath each provider and beside fee figures | Implemented. Each provider covers **Products, Fees, Digital Features, Customer Experience, Investor Protection**. Customer experience is a description of published channels/features, not an account-opening test. |
| Appropriate source acknowledgement | `/sources`; typed registry in `src/content/sources.ts`, in-page citations | Primary regulator, exchange, issuer, government and broker pages | Implemented with publisher, title, URL, review date, supported claims and access limits. Final student source audit pending. |
| AI Use Declaration and three group improvements | `/sources#ai-use`, `AI_USE_DECLARATION.md` | Actual Codex use recorded; no invented human work | AI contribution recorded. **Three genuine student improvements and independent student verification remain pending.** |
| Clear educational disclaimer | `/`, common footer, `/sources#disclaimer`, dashboard | Exact statement checked against assignment page 3 | Implemented; source text matches the supplied handout. Site-wide browser presence is included in engineering QA. |
| Professional presentation and navigation | All ten routes, common navigation/footer, mobile menu and light/dark workspace | Original design with credited Dribbble inspiration | Implemented; responsive, keyboard and accessibility verification must be reported from actual QA. |
| Working public URL | Static Next.js export; HTTPS deployment being prepared by project owner | Deployment results and README | **Pending final production deployment verification in the handover. Do not substitute localhost for the submission URL.** |
| Supporting references/documentation | README, source registry, implementation/market-data decisions, this checklist and AI declaration | Original handout page 3 | Prepared; student submission through designated course folder remains manual. |

## Source review limits

- Official Moomoo pricing/support endpoints rate-limited automated research. Its official brokerage-fees article was read directly; standard MY commission/platform numbers were used without carrying over stale tax/promotion claims. Current promotional eligibility and the final live schedule should be checked by the team.
- FSMOne’s directly fetched pricing/About Us pages require JavaScript. Official-domain indexed content supplied the published rates and product/channel disclosures. This review method is disclosed on the website; final student browser verification is pending.
- Rakuten’s fees, services, MFA and scam pages were directly reviewed. A selected MY fee tier is labelled as a tier, not a universal brokerage rate.
- The old Bursa links on the initial markets page failed verification. They were replaced with accessible official Bursa Assist explainers. Overseas and ETF risk context also links to primary Investor.gov and issuer material.
- A TradingView symbol page alone does not grant public-widget coverage. Bursa is absent from the reviewed Asia/Pacific widget table; the application provides explanatory fallback and provider links rather than fabricated prices.
- Source dates record AI-assisted review on 7 November 2026. They are not evidence of independent student verification or a guarantee of future accuracy.

## Safety boundary audit

Source inspection found only non-sensitive fee amounts, glossary/instrument searches, market selections, quiz answers and watchlist preferences in first-party controls. The e-KYC walkthrough contains no customer input fields. No app account, identity upload, payment integration, deposit/withdrawal flow, order API or execution button is implemented. The watchlist persists allowlisted identifiers only when the visitor opts in.

This does not mean that visiting the site creates no technical data. Hosting and third-party TradingView requests can involve network/device information under their own policies; the website links to the provider’s privacy policy. Cross-origin widget internals and the hosting provider are outside this source inspection.

## Rubric and deadline

The handout’s page-4 Relevance criterion refers to “Takaful product requirements” even though pages 1–3 consistently concern digital trading. The project preserves digital trading as its topic. The group should seek lecturer clarification or record that clarification was unavailable. Page 1 says 15 marks and the rubric says 15%, with overlapping score-band endpoints; no alternative weighting formula is inferred.

The handout gives **Thursday, 31 December 2026, 5:00 PM** as the deadline. The final URL and supporting references must be submitted through the designated course folder by the group.

## Remaining student tasks before academic submission

- [ ] Review and confirm the original working brand, audience and proposed fee schedule.
- [ ] Independently check factual copy, official source pages, current broker fee terms and market-data disclosures; record who checked what and when.
- [ ] Make and document three genuine human improvements, with before/after evidence and reasons; update both the AI declaration document and `/sources`.
- [ ] Resolve or document the Takaful/scoring ambiguity with the lecturer.
- [ ] Review the final browser/accessibility/build report, re-open every route on the public URL and test the widgets from the presentation/submission network.
- [ ] Submit the verified public URL and supporting references/documentation through the designated course folder. No course submission has been performed by this implementation.

## Engineering verification update
Strict type checking, lint, 28 unit tests, the production static export and the clean full 48-test Chrome suite passed. All ten routes were checked at 360/768/1440px; four first-party axe scans reported no detected A/AA violations. Full-app external widgets rendered, switched instruments/themes, and recovered after blocked-module retry. See docs/qa/QA_REPORT.md. Public deployment status is recorded separately in DEPLOYMENT.md; student work remains pending as above.



## Delivery status — 7 November 2026

The ten-route implementation, 28 unit tests, 48 Chrome browser tests, strict typing, lint and production static export passed. Published public URL: https://arus-vista.persistentflame2.chatgpt.site . Native deployment succeeded; independent public-browser outcomes are recorded in DEPLOYMENT.md and docs/qa/. Student source/brand/fee review and three genuine human improvements remain pending.
