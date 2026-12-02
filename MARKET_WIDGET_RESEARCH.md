# Market widget research

Reviewed 7 November 2026. Documentation, symbol-directory and local-browser checks are recorded separately below. This is not a claim that every symbol was observed on a deployed domain.

## Integration decision

Use TradingView's current official Web Components, not the separately licensed Charting Library or an unofficial API. The [format comparison](https://www.tradingview.com/widget-docs/widget-formats/) recommends Web Components for modern sites. The [October 2026 release notes](https://www.tradingview.com/widget-docs/whats-new/) confirm Advanced Chart now supports this format and native attribute changes. It may internally use a provider iframe; this does not turn it into a static image.

The [configuration guide](https://www.tradingview.com/widget-docs/tutorials/web-components/configuring/) documents ES module loading and `tv-` custom elements. The [theme guide](https://www.tradingview.com/widget-docs/tutorials/web-components/styling-and-themes/) documents the `theme` attribute and closed shadow roots. The [sizing guide](https://www.tradingview.com/widget-docs/tutorials/web-components/layout-and-sizing/) recommends explicit responsive container dimensions. All three are applied without inspecting or extracting quote data.

Modules:

- `https://widgets.tradingview-widget.com/w/en/tv-advanced-chart.js`
- `https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js`
- `https://widgets.tradingview-widget.com/w/en/tv-market-overview.js`

Advanced Chart uses `symbol="NASDAQ:AAPL" interval="1D"` from the documented modern snippet. Ticker Tape uses a comma-separated `symbols` list. Market Overview uses documented JSON `symbol-sectors` entries containing `sectionName` and `symbols`; the [official configuration](https://br.tradingview.com/widget-docs/widgets/watchlists/market-overview/) exposed this syntax during review. Only internally authored allowlisted attributes enter the element. No user-provided HTML or scripts are injected.

## Symbols and coverage

All available-to-select instrument identifiers were verified against their official TradingView symbol pages:

| ID | Directory evidence | Embed decision |
| --- | --- | --- |
| `NASDAQ:AAPL` | [Apple](https://www.tradingview.com/symbols/NASDAQ-AAPL/) | Default chart, US stock |
| `NASDAQ:MSFT` | [Microsoft](https://www.tradingview.com/symbols/NASDAQ-MSFT/) | US stock |
| `NASDAQ:NVDA` | [NVIDIA](https://www.tradingview.com/symbols/NASDAQ-NVDA/) | US stock |
| `NASDAQ:GOOGL` | [Alphabet Class A](https://www.tradingview.com/symbols/NASDAQ-GOOGL/) | US stock |
| `AMEX:SPY` | [SPDR S&P 500 ETF Trust](https://www.tradingview.com/symbols/AMEX-SPY/) | ETF; exchange shown as NYSE Arca |
| `MYX:MAYBANK` | [Malayan Banking](https://www.tradingview.com/symbols/MYX-MAYBANK/) | Metadata and outbound link only |

The reviewed [Asia/Pacific widget coverage](https://www.tradingview.com/widget-docs/markets/asia-pacific/) does not list Bursa Malaysia. This is insufficient evidence to advertise an embedded Bursa feed. Selecting Maybank therefore shows the documented limitation and offers US instruments as working alternatives. Symbol-directory presence alone does not establish redistribution permission.

Market Overview also uses `SP:SPX` ([S&P 500 cash index](https://www.tradingview.com/symbols/SP-SPX/)) and `FX:EURUSD` ([EUR/USD directory](https://www.tradingview.com/symbols/FX-EURUSD/)). These are explicitly an index and a currency reference, not offered products or an assertion of Malaysian exchange coverage. No FOREXCOM index CFD is relabeled as a cash index. Widget-level restrictions can still cause a provider unavailable message.

## Truthfulness and privacy

The [North America coverage table](https://www.tradingview.com/widget-docs/markets/north-america/) lists US NASDAQ, NYSE and Arca stocks via Cboe One as delayed. The [data FAQ](https://www.tradingview.com/widget-docs/faq/data/) says widget permissions differ from personal paid subscriptions; unavailable symbols must not be substituted with fabricated quotes. The implementation labels US equities/ETFs delayed, gives no unverified duration, does not compute a fake last-update timestamp and leaves status/time details to the provider. The watchlist contains metadata only. After markets close, historical/last quotations may remain visible.

The [TradingView privacy policy](https://www.tradingview.com/privacy-policy/) describes device/network and analytics information associated with widgets. This site does not request identity or brokerage credentials, but third-party browser requests occur when widgets load. Attribution and a provider link stay visible. Public-page text must not imply that embedding a third party means zero browser data collection.

## Lifecycle and verification boundary

The client-only loader deduplicates each ES module and removes a widget element when its React instance unmounts. Switching chart symbols/themes updates the documented attributes. Containers size through CSS. A timeout or module-load failure produces a retry and provider link; a loaded component is not treated as proof of a fresh quote. Provider-rendered data/market errors remain the provider's responsibility and the outbound link stays available.

Browser validation must separately establish module/network loading, interactive chart rendering, two-symbol switching, themes and mobile dimensions. Tests of local watchlist state or custom-element attributes alone do not establish a functioning external feed. See the final QA report for what was actually observed.

### Local provider check performed

The isolated harness `.tools/verify-official-widgets.mjs` ran against installed headless Chrome and a temporary localhost server. All three current official modules loaded and registered; 243 provider network responses were recorded, with zero page JavaScript errors. Visual inspection confirmed externally sourced AAPL candles with the provider's Cboe One and delayed-data badge, an actual switch to a visibly different MSFT chart, the chart's light theme, a populated ticker and populated grouped overview. The 360px page measured `scrollWidth=360`, matching its viewport. These checks verify the official provider/configuration separately from the integrated application and deployed-origin checks.

Evidence:

- `docs/qa/official-widgets-dark-desktop.png`
- `docs/qa/official-widgets-msft-desktop.png`
- `docs/qa/official-widgets-light-desktop.png`
- `docs/qa/official-widgets-mobile.png`
- `docs/qa/official-widgets-network.json`

Optional heatmap, independent Twelve Data adapter and simulated portfolio were omitted: the three required official widgets cover the requested core without extra keys, licensing assumptions or duplicate visuals.
