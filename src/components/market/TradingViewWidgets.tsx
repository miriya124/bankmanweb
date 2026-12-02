'use client';

import { useEffect, useRef, useState } from 'react';
import { findInstrument } from '@/config/symbols';
import styles from './TradingViewWidgets.module.css';

export type WidgetTheme = 'light' | 'dark';
type WidgetName = 'advanced-chart' | 'ticker-tape' | 'market-overview';
const loaders = new Map<WidgetName, Promise<void>>();

function loadWidget(name: WidgetName): Promise<void> {
  const previous = loaders.get(name);
  if (previous) return previous;
  const promise = new Promise<void>((resolve, reject) => {
    if (customElements.get(`tv-${name}`)) { resolve(); return; }
    const script = document.createElement('script');
    script.type = 'module';
    script.src = `https://widgets.tradingview-widget.com/w/en/tv-${name}.js`;
    script.dataset.tradingview = name;
    script.onload = () => { void customElements.whenDefined(`tv-${name}`).then(() => resolve()); };
    script.onerror = () => { script.remove(); loaders.delete(name); reject(new Error('Market widget could not load')); };
    document.head.appendChild(script);
  });
  loaders.set(name, promise);
  return promise;
}

function TradingViewWidget({ name, theme, attributes, title, height, sourceUrl = 'https://www.tradingview.com/' }: {
  name: WidgetName; theme: WidgetTheme; attributes: Record<string, string>; title: string; height: number; sourceUrl?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const element = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [attempt, setAttempt] = useState(0);
  const serializedAttributes = JSON.stringify(attributes);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let active = true;
    const widget = document.createElement(`tv-${name}`);
    widget.style.display = 'block';
    widget.style.width = '100%';
    widget.style.height = '100%';
    widget.setAttribute('aria-label', title);
    host.appendChild(widget);
    element.current = widget;
    const timeout = window.setTimeout(() => { if (active) setStatus('unavailable'); }, 20000);
    void loadWidget(name).then(() => {
      if (active) { window.clearTimeout(timeout); setStatus('ready'); }
    }).catch(() => {
      if (active) { window.clearTimeout(timeout); setStatus('unavailable'); }
    });
    return () => {
      active = false;
      window.clearTimeout(timeout);
      widget.remove();
      element.current = null;
    };
  }, [name, title, attempt]);

  useEffect(() => {
    const widget = element.current;
    if (!widget) return;
    const values = JSON.parse(serializedAttributes) as Record<string, string>;
    for (const [key, value] of Object.entries(values)) widget.setAttribute(key, value);
    widget.setAttribute('theme', theme);
  }, [serializedAttributes, theme, attempt]);

  return <section className={styles.widget} aria-label={title} style={{ colorScheme: theme }} data-widget={name}>
    <div className={styles.canvas} style={{ height }}>
      <div ref={container} className={styles.host} />
      {status === 'loading' && <div className={`${styles.placeholder} ${name === 'ticker-tape' ? styles.compact : ''}`} role="status"><span className={styles.loader} />Loading TradingView widget…</div>}
      {status === 'unavailable' && <div className={`${styles.placeholder} ${name === 'ticker-tape' ? styles.compact : ''}`} role="status"><strong>Market widget unavailable</strong><span>Your network or browser may be blocking the provider.</span><button type="button" className={styles.retry} onClick={() => { setStatus('loading'); setAttempt((value) => value + 1); }}>Try again</button><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Open on TradingView ↗</a></div>}
    </div>
    <div className={styles.attribution}><a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">Market data and charts by TradingView</a><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Open provider ↗</a></div>
  </section>;
}

export function TradingViewAdvancedChart({ symbol, theme = 'dark', height = 510 }: { symbol: string; theme?: WidgetTheme; height?: number }) {
  const instrument = findInstrument(symbol);
  if (!instrument?.widgetAvailable) return <MarketWidgetFallback sourceUrl={instrument?.sourceUrl} />;
  return <TradingViewWidget name="advanced-chart" title="Interactive market chart" theme={theme} height={height} sourceUrl={instrument.sourceUrl} attributes={{ symbol: instrument.symbol, interval: '1D', 'chart-type': 'candles', 'show-drawing-toolbar': '' }} />;
}

export function TradingViewTickerTape({ theme = 'light' }: { theme?: WidgetTheme }) {
  return <TradingViewWidget name="ticker-tape" title="Market ticker tape" theme={theme} height={100} attributes={{ symbols: 'NASDAQ:AAPL,NASDAQ:MSFT,NASDAQ:NVDA,AMEX:SPY', direction: 'horizontal', 'item-size': 'compact' }} />;
}

export function TradingViewMarketOverview({ theme = 'light' }: { theme?: WidgetTheme }) {
  return <TradingViewWidget name="market-overview" title="Market overview" theme={theme} height={430} attributes={{ 'symbol-sectors': JSON.stringify([
    { sectionName: 'US stocks', symbols: ['NASDAQ:AAPL', 'NASDAQ:MSFT', 'NASDAQ:NVDA', 'NASDAQ:GOOGL'] },
    { sectionName: 'ETF', symbols: ['AMEX:SPY'] },
    { sectionName: 'Indices', symbols: ['SP:SPX'] },
    { sectionName: 'Currencies', symbols: ['FX:EURUSD'] },
  ]) }} />;
}

export function MarketWidgetFallback({ sourceUrl = 'https://www.tradingview.com/widget-docs/markets/asia-pacific/' }: { sourceUrl?: string }) {
  return <div className={styles.fallback} role="status"><span className={styles.eyebrow}>Coverage limitation</span><h3>Bursa chart unavailable in this embed</h3><p>This symbol is verified on TradingView, but Bursa Malaysia is not in the public-widget coverage reviewed for this project. No substitute price or chart is generated.</p><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Check the official symbol page ↗</a><p><a href="/markets#bursa-market">Explore Malaysian candlestick charts in the chart module ↓</a></p><p>The Malaysian module uses Yahoo data with Lightweight Charts. Select a US stock or ETF to use this TradingView embed.</p></div>;
}

export function MarketDataDisclosure() {
  return <div className={styles.disclosure}><strong>Read-only market data · TradingView</strong><p>US stock and ETF widgets use delayed data; availability varies by exchange. Read the provider’s market-status and time labels. Outside market hours, a last quotation may remain visible. This website does not verify feed freshness or invent update times. Watchlists contain instrument metadata, not quotes.</p><p><a href="https://www.tradingview.com/widget-docs/faq/data/" target="_blank" rel="noopener noreferrer">Data limitations ↗</a><span> · </span><a href="/sources">Sources & third-party privacy</a></p></div>;
}
