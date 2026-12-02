# Implementation decisions

## Scope
The master prompt of 7 November 2026 authorizes development and official read-only market widgets. The unrelated AstroQueue Java project remains untouched. This website lives separately in `arus-vista/`; Downloads documents remain unchanged, and initial planning copies are archived.

## Design
Working brand: Arus Vista, “A clearer view of investing.” Original SVG flow/horizon mark. A limited exact-name search found no obvious trading-platform conflict; not trademark clearance. Warm neutral public pages, editorial typography, deep ink and restrained lime; compact navy market workspace with light theme. Dribbble references inform hierarchy only; no artwork copied.

## Architecture and alternatives
Next.js App Router, strict TypeScript, React, Tailwind and CSS tokens; static export for Vercel or equivalent hosting. No auth, backend, PII or financial execution. Centralized sources, symbols and tested fee functions. Watchlist stores allowlisted identifiers only. Official TradingView embeds preserve attribution and keep market prices in provider UI. Static charts fail the connected-chart requirement. Independent APIs require display licenses: Twelve Data is evaluated but not used because no approved public-display plan is supplied. Optional heatmap and portfolio are omitted to avoid duplication and misleading data.

## Academic honesty
The assignment remains authoritative. Preserve its disclaimer and eight content areas, source attribution, five benchmark dimensions, and the recorded Takaful/scoring ambiguity. AI work is disclosed, human edits pending. Proposed fees are fictional working defaults authorized by the user; team review remains before submission.

## Delivery
Run actual typecheck, lint, unit/browser tests and production build. Verify external embeds separately from local behavior. Prefer Vercel if available, otherwise equivalent static HTTPS hosting. Never invent a live URL or passing check.

## Build environment decision
The default Turbopack build stalled in this Windows environment; the supported Next.js webpack build passed. The build script explicitly selects webpack. Static export and deployment portability are unchanged.



## 14 November 2026 — User-authorized free Bursa embeds (local update)

Added the provider-published i3investor Market Summary and Daily Stocks iframe URLs on `/dashboard#bursa-market` and `/markets#bursa-market`, supporting light/dark themes. This supersedes the TradingView-only embed restriction for these two URLs. No API keys, data scraping, fabricated quotes or signal/recommendation widgets. Provider-selected daily securities can include warrants; no promise of major-stock/all-stock coverage or individual Bursa chart selection. Existing US charts and Bursa TradingView fallback are retained, with a link to the new section. First-party responsive containers, reload/direct links, privacy disclosure and dated source attribution accompany the iframes. Public deployment is unchanged; local project update only.


## 14 November 2026 — Bursa widget placement
User requested moving Bursa widgets into Market → Malaysia. Removed the duplicated bottom-of-dashboard section. Selecting Malaysia in the dashboard Market menu selects the Malaysian instrument and renders i3investor widgets in place of the unavailable TradingView chart. US/ETF menu choices restore their matching chart. Markets → Malaysian equities links directly to this view, replacing the former external Malaysia TradingView link. Tables remain market-wide and do not claim company-specific pricing.


## 14 November 2026 — Searchable Bursa directory
Imported the complete 1,055-row CC0 community CSV from kjhq/Malaysia-Stock-Symbols-and-Metadata on Hugging Face. Kept name/ticker/sector only; source SHA-256: 84bc163d4dedff201187daaf074bff88dd972fabe7fbc8a35f1d016b0d54fe4b. This is a snapshot, not a verified current full Bursa register. Merged into the existing instrument model and watchlist. Search covers names, tickers and sectors; 25-result batches avoid rendering 1,055 controls at once. Selected Malaysian entries show metadata and an external TradingView symbol link, with explicit distinction from the market-wide i3investor widgets. Existing US embedded charts remain. Individual Bursa charts inside the site are still blocked by missing licensed data/widget support; no fabricated chart or scraped prices. No public deployment.


## 15 November 2026 — User-requested MYX chart architecture
User explicitly requested replacing i3investor with React+Vite, Express backend proxy, node-cache and Lightweight Charts. This supersedes the static/no-backend and no-price-fetching limits for historical Yahoo .KL data only. Added separate backend/services/bursaService.js, backend/data/myx_tickers.json and frontend/src/{App.jsx,components/{TickerSearch.jsx,StockChart.jsx}}. Adapted 1,128 metadata rows from Score Your Stock (CC BY 4.0); directory may differ from current listings and Yahoo coverage. Existing Next educational site embeds the isolated Vite build; US widgets remain. Root dev starts all three services; production Express serves Vite, Next export and API on one origin. The old static-host-only deployment cannot run the proxy. No public deployment performed. Yahoo access is unofficial and not a redistribution licence; live data errors remain visible, never replaced with mock charts.


## 15 November 2026 — Stock table CTA and pagination
Added a Browse stock table CTA immediately beside the dashboard search controls. It opens `/stocks` in a new browser tab and carries over the current query and market filter. The stock metadata table supports All instruments/Malaysia/US stocks/ETFs filters, name/code/.KL/sector search, 50 or 100 rows per page, Previous/Next controls at both ends, result counts, empty state and direct chart links. Query/filter/page-size changes reset pagination to page one. No price requests or price claims are introduced.


## 15 November 2026 — Stock table navigation correction
User clarified that the stock table should be an internal page in the same tab. Removed target=_blank, the external-link indicator and the new-tab screen-reader text from the dashboard CTA. Existing search/market query forwarding remains.


## 15 November 2026 — Quants terminal and virtual trading (explicit user scope)
The user's latest instructions supersede earlier brand, read-only portfolio and component-only persistence restrictions for an educational paper simulator. Rebranded visible interface to Quants and adapted the exact geometric Q/bar-chart SVG retrieved from the user's “Desain Ikon SVG Quants” chat to the requested cyan palette. Ajaib Terminal informed chart/watchlist/ticket grouping only; its logos and UI assets are not copied.

Bursa dashboard now embeds one complete Vite terminal, with market data and trading contexts shared within the module. US direct selections retain the original TradingView workspace. Added Yahoo batch quotes with per-symbol 10-second cache, visible-tab polling, inactive-position/pending-order tracking, labelled simplified simulated ticks, safe chart updates, two persistent virtual personas, board-lot validation, cash/share reservation, weighted entries, pending/cancel/simulate fill, and a cash ledger. Default paper fees are fictional 0.08% minimum MYR8 plus 0.03%, excluding taxes/stamp duty; the existing marketing MYR5 minimum remains a separate proposed tariff, explicitly distinguished.

localStorage is non-sensitive demo persistence, not a secure brokerage database. Keep one trading tab open; concurrent tabs can overwrite local demo state. No real execution, exchange-direct feed, real-time entitlement, liquidity/slippage or settlement simulation. Educational content/disclaimer and pending factual human-improvement declaration remain. No new public deployment.


## 15 November 2026 — Public-site UX refresh
User requested an Ajaib-inspired information website with the trading terminal kept separate. Reviewed https://ajaib.co.id/ for product-led hierarchy, concise navigation and FAQ/CTA placement. Created original Quants homepage copy and code-native workspace illustration (not market data), functional Malaysia/US/ETF product switches, website-versus-terminal paths, three-step introduction and native FAQ accordions. Kept Quants cyan identity and persistent dark/light themes. Removed live provider widgets from the homepage; they remain in the relevant market workspace. Header now explicitly labels Quants Terminal and includes Stock directory. Existing eight-topic educational routes and disclosures retained. No Ajaib logos, assets, copy, licensing claims or user statistics copied. Build/lint and Chrome checks at 360/768/900/1440 passed, including theme/product switches and mobile menu navigation into the standalone dashboard layout, with no runtime page errors. No public deployment.


## 16 November 2026 — Six information pages aligned with Home
User requested Markets, Pricing, Stock directory, Learn, Safety and Why Quants follow the new Home design, with Ajaib and PermataBank references. Ajaib homepage was reviewed; PermataBank homepage returned HTTP403, so no claim of full visual review is made. Original Quants styling uses shared semantic dark/light tokens, breadcrumb/hero/action area, topic-specific guide cards, larger consistent panels, tables, responsive spacing and an ExploreNext component. No reference brand assets, copy or licensing claims used.

Removed the full terminal and third-party market overview from Markets to preserve the authorized public-information/terminal separation. Chart and trading entry points remain explicit links. Stock directory's 1,128 Malaysia entries, filters, search and 50/100 paging are preserved; no fixture prices introduced. Updated a few obsolete read-only/no-demo-persistence descriptions to match implemented paper trading. Existing fee assumptions, risk/source material and three-broker/five-dimension benchmark remain.

Browser verification: all six pages render a single h1 and no embedded terminal, at widths360/768/1440 without horizontal overflow. Hero section targets resolve; 100-row stock filter/search and glossary work, light theme persists across navigation, and no runtime page errors were captured. Screenshots saved in the Codex workspace outputs. No public deployment.


## 18 November 2026 — Bursa daily percentage movers
Added Top Gainers/Top Losers (five each) above the terminal workspace. Dedicated `/api/myx/movers` scans the 1,128 directory tickers through existing normalized server-side quotes in batches of50, coalesces concurrent scans and caches a snapshot for five minutes. Rank only positive/negative daily provider percentage changes with positive price/previous close/volume, valid provider time, and the newest returned MYT session. Exclude artificial Live Sim quotes and previous-session rows. Return eligible/scanned/directory counts, session date and explicit partial-coverage/provider-delay notice; never substitute sample rankings on failure. UI polls visible tabs every60seconds, supports refresh/retry and opens the clicked ticker in the shared chart/order ticket.

Verification: 11 backend tests passed (including sorting/session exclusions, batching/coalescing/cache and failed scan). Vite build passed. Real endpoint scanned1,128 entries and returned893 eligible session2026-11-18 quotes at verification, with partial coverage disclosed. Chrome verified five rows per side, selection to matching order ticker, disclosure and 360px no-overflow, with no runtime page errors. Restarted this project's dev runner on3000 to load the backend route. No public deployment.


## 18 November 2026 — Resource optimization
Installed requested Modern Web Guidance project skill; applied measured code-splitting/render/poll/cache optimizations while preserving education, trading rules, price freshness, watchlist, chart and internal50/100-row directory. See docs/qa/PERFORMANCE_2026_11_18.md and JSON for actual sizes, checks and limitations. Entry436KB→261KB (~40% smaller), with chart code moved to its own lazy chunk; no claim of40% total transfer or latency reduction. Public version unchanged.


## 2 December 2026 — GitHub/Vercel source preparation
User requested a repository-ready build for Vercel. Added vercel.json (Other preset, static out artifact plus api/index.js Node function, same-origin API rewrite, explicit directory JSON inclusion,60s duration), Node24 pin, .env.example and deployment guide. Build now copies Vite dist into out/myx-chart after the Next export. Backend supports serverless mode without a cache maintenance interval, trusts Vercel's immediate proxy and allows generated preview/production origins. Price/cache semantics remain per-instance and no durable database or real brokerage introduced. Canonical metadata uses deployment environment values instead of the previous public brand URL. No GitHub push or public deployment performed. Source package excludes dependencies/cache/output/secrets/local hosting metadata and QA images. Verify real provider access and public routes on the eventual Vercel URL.

## 2 December 2026 — Malaysia homepage and demo access
Reworked the marketing homepage using the supplied Ajaib screenshots as a hierarchy reference with original Quants branding/copy: product navigation, terminal banner, centered hero, product tabs, proposed fee comparison, feature links and FAQs. Added /help/, /login/ and /register/. Demo access collects only a nickname and selects an existing retail/desk persona; nicknames persist in localStorage and current-tab sessions in sessionStorage. This is not secure authentication or a private account database. Existing persona portfolios persist and are shared by profiles selecting that persona. No passwords, identity data, fake licences, download links or user-count claims added.
Validation: production build/TypeScript, lint and 12 trading tests passed. Chrome smoke tests cover registration/login/logout, unknown/duplicate nickname errors, persona handoff to terminal, product dropdown/Escape, fees, themes, help navigation and 360/768/1024/1440 widths. Registration axe scan returned zero violations. Public deployment not performed.

## 2 December 2026 — Editorial homepage refinement
User requested relevant imagery, simpler copy and more varied layout. Replaced the centered placeholder-heavy homepage with a split Kuala Lumpur photo hero and tagline “Your market. Your next move.” Added locally hosted credited WebP photography, an explicitly historical Quants terminal preview, open editorial learning section, compact navigation links and FAQ rows. Preserved existing product/fee controls, login/register, directory, safety/onboarding links and exact disclaimer. No real user endorsements or fabricated marketing metrics added. See docs/HOMEPAGE_ASSETS.md for image provenance. This is an AI-assisted design revision, not a completed human review.

## 2 December 2026 — Device-led revision supersedes interim photography
User requested reverting the photo direction in favour of device illustrations following the supplied reference. Replaced photos with original vector hardware and a local historical Quants interface preview; added illustrative Malaysian stock phone visuals. Home uses a centered product hero. Replaced repeated subpage guide cards with content-specific market/product, fee, learning, safety and approach visuals, plus flatter market/lesson/risk layouts. Removed unused downloaded photographs. Existing demo authentication, trading engine, directory and assignment content retained. Public deployment not performed.

## 2 December 2026 — Device-led reference revision (supersedes photography)
The user rejected the photo direction and requested monitor/laptop/phone composition and a stock-chart phone panel. Replaced photography with original inline SVG hardware and illustrated phone interface; desktop/laptop screens show a labelled historical Quants screenshot. Current tagline: “Your market. Wherever you are.” Home retains registration/login/terminal and education disclosures. PageIntro provides separate product, pricing, learning, safety and positioning visuals. Markets uses open rows, Learn uses expandable topics, and Safety uses risk guidance with restrained dividers. No new runtime library. Assets and representation limits are documented in docs/HOMEPAGE_ASSETS.md.
Validation: production static export and TypeScript passed; lint passed. Chrome checks passed Home controls/FAQ/images, light/dark accessibility (zero axe violations), internal CTA responses and responsive widths; nine additional routes checked at 360/768/1440. Markets mobile overflow was found and fixed. Public deployment has not been performed.

## 2 December 2026 — Compact terminal presentation
Removed the large standalone terminal screenshot and kept the original monitor/laptop/phone composition beside a compact description block below products. Opening contains text and CTAs only. Product phone art uses a deliberately cropped 365-unit viewBox; responsive frames show its upper half. Rounded product pills, buttons, restrained panels and FAQ rows follow the supplied visual direction. The terminal block responds to its container width. Build/TypeScript, lint and Chrome smoke checks passed, including responsive routes and zero Home axe violations in both themes.

## 2 December 2026 — Preserve user-selected opening
User clarified the photographed version is the approved opening. Restored “Investing starts with understanding.”, its original supporting copy, dark-blue hero and full monitor/laptop/phone composition. Kept the separate terminal description minimal and removed its duplicate device graphic. Half-cropped product phone art remains. This supersedes the previous note about a text-only opening.

## 2 December 2026 — Help Center and About Quants
Rebuilt /help/ around the user-supplied search/FAQ/topic layout. Eight relevant categories filter twelve local articles, with search, clear/reset, empty results and native expandable answers. About Quants at /why-us/ now includes the project story, purpose, three values, audience pathways and project workstreams. This is coursework: no invented founders, investor logos, employee testimonials, financial licences or recruiting offers were added. The existing three-platform/five-dimension benchmark and its source citations remain below the About content. Approved Home opening remains unchanged. Content remains English for the Malaysian assignment audience.
Validation for Help/About revision: production build and TypeScript passed; lint passed. Chrome verified search, category selection, clearing filters, empty results and FAQ expansion; both pages fit 360/768/1440px, had zero axe WCAG violations in light and dark after contrast corrections, and raised no runtime errors. Three broker rows and the approved Home heading/device composition were verified. Local checks only; no public deployment.

## 2 December 2026 — Institutional copy and footer-only legal
User explicitly replaced the prior repeated-disclaimer policy. Added root SKILL.md and a superseding AGENTS.md amendment with concise financial-copy rules, banned generic language, factual capability limits and footer-only platform legal placement. Website header and embedded terminal each render one Sandbox badge on their active surface. Removed duplicated notices from Home/About/Pricing, authentication panels, onboarding and the order ticket; retained operational data timestamps, artificial scenario mode, cost exclusions, reset confirmations and third-party attributions. The approved Home title/device layout is retained. About/Vision now describe actual cached data retrieval, account controls, fees and intended market coverage without asserting exchange routing, licensing, uptime or execution latency.
Pricing separates Quants website 0.08%/MYR5 brokerage from terminal 0.08%/MYR8. Neither fee function nor trading-state logic was changed. External table references: Rakuten Trade and KenTrade fee pages checked 2 December 2026; clearing0.03% capMYR1000, ordinary-share stampMYR1 perMYR1000 or part capMYR1000, CDS baseMYR10 (KenTradeMYR10.80 inclSST), asset-class exceptions. Website rates remain proposals disclosed in the footer. Source records added with actual check date. Terminal clearing remains uncapped in its existing model and Pricing states that scope explicitly.
Validation: production build/TypeScript passed; 28 unit and12 trading-engine tests passed. Browser checked13 routes at360/768/1440, one Sandbox badge, full legal only in footers, no banned visible copy, unchanged fee arithmetic, registration→terminal and reset/cancel. Home/Pricing/About/Register axe scans returned zero violations. No runtime page errors. No deployment or GitHub push.

## 2 December 2026 — About: company values, departments and executive management
User clarified that About must describe company culture and organisation rather than product tutorials or project workstreams. Our Values now uses A Will to Win, Growth Mindset and Everyone is an Owner with original concise copy and no banned clichés. Added six departments: Research & Strategy, Trading Operations, Client Services, Technology & Security, Finance & Treasury, Risk & Compliance. Added CEO/COO/CFO role cards and responsibilities. User approved role-only cards; no personal names or credentials invented. Company presentation data lives in src/content/company.ts, with nullable leadership names.
Removed the tools/audience and behind-the-project sections from About. Moved the three-broker/five-dimension comparison and citations to /comparison/, with Pricing and footer navigation updated. The unrelated coursework execution disclaimer section was removed from About; full legal remains in the footer. Root SKILL.md records this content separation. Home/terminal logic unchanged.
Validation: build/TypeScript and lint passed. Chrome checked all three values,6 department cards,3 management roles, no competitor table or project-workstream content in About;3 benchmark rows remain on /comparison/ and the Pricing link navigates there. Both routes fit360/768/1440 and passed light/dark axe scans with zero violations. No runtime page errors. No deployment.

## 2 December 2026 — Opening fits a laptop viewport
Reduced hero padding, headline size, paragraph spacing and device width while retaining the chosen title, blue background, CTAs and original device composition. Device width scales with available viewport height. Removed inherited eyebrow/action margins that pushed the mockup below the fold. Build passed. Chrome measured the complete device/caption bottom at752.9px on1366×768,701.8px on1280×720,827.5px on1440×900 and625.6px on360×800, with no horizontal overflow.
