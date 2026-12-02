'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDownUp, ArrowUpRight, BookOpen, Check, ChevronRight, Globe2, Info, ListPlus, Moon, Plus, Search, ShieldCheck, Star, Sun, X } from 'lucide-react';
import { DEFAULT_WATCHLIST, findInstrument, INSTRUMENTS, sanitizeWatchlist } from '@/config/symbols';
import { MarketDataDisclosure, TradingViewAdvancedChart, TradingViewMarketOverview, TradingViewTickerTape, type WidgetTheme } from '@/components/market/TradingViewWidgets';
import { BursaChartModule } from '@/components/market/BursaChartModule';
import styles from './MarketDashboard.module.css';

const STORAGE_KEY = 'arus-vista-watchlist-v1';
type MarketFilter = 'All' | 'US stocks' | 'ETFs' | 'Malaysia';

export default function MarketDashboard() {
  const [selectedSymbol, setSelectedSymbol] = useState('NASDAQ:AAPL');
  const [ready, setReady] = useState(false);
  const [watchlist, setWatchlist] = useState<string[]>([...DEFAULT_WATCHLIST]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<MarketFilter>('All');
  const [resultLimit, setResultLimit] = useState(25);
  const [theme, setTheme] = useState<WidgetTheme>('dark');
  const [saveLocally, setSaveLocally] = useState(false);
  const [notice, setNotice] = useState('');
  const selected = findInstrument(selectedSymbol) ?? INSTRUMENTS[0];

  useEffect(() => {
    // Restore only allowlisted, non-sensitive preferences after server hydration.
    const restore = window.setTimeout(() => {
      const requested = new URL(window.location.href).searchParams.get('symbol');
      if (requested && findInstrument(requested)) { setSelectedSymbol(requested); if (findInstrument(requested)?.market === 'MY') setFilter('Malaysia'); }
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved !== null) { setWatchlist(sanitizeWatchlist(JSON.parse(saved))); setSaveLocally(true); }
      } catch { setNotice('Saved watchlist could not be restored. Your session still works.'); }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(restore);
  }, []);

  const candidates = INSTRUMENTS.filter((item) => {
    const matchesSearch = `${item.ticker} ${item.code ?? ''} ${item.apiTicker ?? ''} ${item.name} ${item.exchange} ${item.sector ?? ''}`.toLowerCase().includes(search.toLowerCase().trim());
    const matchesFilter = filter === 'All' || (filter === 'US stocks' && item.market === 'US' && item.kind === 'Stock') || (filter === 'ETFs' && item.kind === 'ETF') || (filter === 'Malaysia' && item.market === 'MY');
    return matchesSearch && matchesFilter;
  });

  function updateWatchlist(next: string[]) {
    const safe = sanitizeWatchlist(next);
    setWatchlist(safe);
    if (saveLocally) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(safe)); }
      catch { setNotice('Browser storage is unavailable. Changes are kept for this visit.'); setSaveLocally(false); }
    }
  }

  function togglePersistence(enabled: boolean) {
    setSaveLocally(enabled);
    try {
      if (enabled) localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
      else localStorage.removeItem(STORAGE_KEY);
      setNotice(enabled ? 'Instrument list saved only in this browser.' : 'Saved list removed from this browser.');
    } catch { setSaveLocally(false); setNotice('Browser storage is unavailable. Your watchlist works for this visit.'); }
  }

  return <div className={styles.workspace} data-theme={theme}>
    <div className={styles.topbar}>
      <div><span className={styles.eyebrow}>The market workspace</span><h1>Look closer.<span> Understand more.</span></h1></div>
      <div className={styles.toolbar}><span className={styles.viewOnly}><span />Read-only workspace</span><button className={styles.themeToggle} type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}<span>{theme === 'dark' ? 'Light' : 'Dark'} view</span></button></div>
    </div>
    {ready && selected.market !== 'MY' && <div className={styles.ticker}><TradingViewTickerTape theme={theme} /></div>}
    <div className={styles.workspaceGrid}>
      <aside className={styles.sidebar} aria-label="Instrument watchlist and search">
        <div className={styles.panelHeading}><div><Star size={15} /><h2>Your watchlist</h2></div><span>{watchlist.length}</span></div>
        <p className={styles.smallNote}>A list to explore. No holdings or orders.</p>
        <div className={styles.watchlist}>
          {watchlist.length === 0 && <p className={styles.emptyState}>Your watchlist is empty. Add an instrument from the list below.</p>}
          {watchlist.map((symbol) => {
            const item = findInstrument(symbol)!;
            return <div key={symbol} className={`${styles.watchRow} ${selectedSymbol === symbol ? styles.selectedRow : ''}`}><button className={styles.instrumentButton} type="button" aria-pressed={selectedSymbol === symbol} onClick={() => setSelectedSymbol(symbol)}><span className={styles.symbolAvatar}>{item.ticker.slice(0, 1)}</span><span><strong>{item.ticker}</strong><small>{item.market} · {item.kind}</small></span></button><button className={styles.removeButton} type="button" aria-label={`Remove ${item.ticker} from watchlist`} onClick={() => { updateWatchlist(watchlist.filter((entry) => entry !== symbol)); setNotice(`${item.ticker} removed from watchlist.`); }}><X size={14} /></button></div>;
          })}
        </div>
        <label className={styles.persistence}><input type="checkbox" checked={saveLocally} onChange={(event) => togglePersistence(event.target.checked)} />Save list in this browser</label>
        <div className={styles.discoverHeading}><ListPlus size={16} /><h2>Discover instruments</h2></div>
        <label className={styles.search}><Search size={16} /><span className={styles.srOnly}>Search instruments</span><input type="search" placeholder="Search Bursa or US stock name" value={search} onChange={(event) => { setSearch(event.target.value); setResultLimit(25); }} /></label>
        <Link className={styles.directoryCta} href={`/stocks?${new URLSearchParams({ q: search, market: filter === 'Malaysia' ? 'MY' : filter === 'US stocks' ? 'US' : filter === 'ETFs' ? 'ETF' : 'all' })}`} >Browse stock table <ChevronRight size={15} aria-hidden="true"/></Link>
        <label className={styles.filterLabel}>Market<select value={filter} onChange={(event) => { const next = event.target.value as MarketFilter; setFilter(next); setResultLimit(25); if (next === 'Malaysia') setSelectedSymbol('MYX:MAYBANK'); else if (next === 'US stocks') setSelectedSymbol('NASDAQ:AAPL'); else if (next === 'ETFs') setSelectedSymbol('AMEX:SPY'); }}>{(['All', 'US stocks', 'ETFs', 'Malaysia'] as const).map((label) => <option key={label}>{label}</option>)}</select></label>
        <div className={styles.discoverList}>
          {candidates.length === 0 && <p className={styles.emptyState}>No instruments match. Try another name or market.</p>}
          {candidates.slice(0, resultLimit).map((item) => <div className={styles.discoverRow} key={item.symbol}><button type="button" className={styles.discoverSelect} onClick={() => setSelectedSymbol(item.symbol)} aria-label={`View ${item.ticker}`}><strong>{item.ticker}</strong><span>{item.name}</span></button><button className={styles.addButton} type="button" disabled={watchlist.includes(item.symbol)} aria-label={watchlist.includes(item.symbol) ? `${item.ticker} already in watchlist` : `Add ${item.ticker} to watchlist`} onClick={() => { updateWatchlist([...watchlist, item.symbol]); setNotice(`${item.ticker} added to watchlist.`); }}>{watchlist.includes(item.symbol) ? <Check size={15} /> : <Plus size={15} />}</button></div>)}
        </div>
        <p className={styles.smallNote} role="status">{candidates.length} matching instruments · showing {Math.min(resultLimit, candidates.length)}.</p>
        {candidates.length > resultLimit && <button className={styles.themeToggle} type="button" onClick={() => setResultLimit(value => value + 25)}>Show 25 more results</button>}
        <p className={styles.smallNote}>Search {INSTRUMENTS.filter(item => item.market === 'MY').length.toLocaleString()} Malaysian directory entries by name, symbol or numeric .KL code. Directory imported 15 Nov 2026; current listings and Yahoo data availability may differ. <Link href="/sources#bursa-directory">Directory source</Link>. Quotes appear only inside provider widgets.</p>
        <p className={styles.status} role="status">{notice}</p>
      </aside>

      <div className={styles.chartColumn}>
        {ready && (selected.market === 'MY' ? <BursaChartModule symbol={selectedSymbol} theme={theme} showSearch={false} /> : <section className={styles.chartPanel} aria-labelledby="selected-instrument">
          <div className={styles.chartHeader}><div className={styles.instrumentIdentity}><span className={styles.largeAvatar}>{selected.ticker.slice(0, 1)}</span><div><div className={styles.symbolLine}><h2 id="selected-instrument">{selected.ticker}</h2><span className={styles.marketBadge}>{selected.kind}</span></div><p>{selected.name}</p></div></div><div className={styles.chartMeta}><strong>{selected.exchange}</strong><span>{selected.currency} · {selected.widgetAvailable ? 'Delayed data' : 'Embed unavailable'}</span></div></div>
          <div className={styles.mobileSelector}><label htmlFor="mobile-symbol">Instrument</label><select id="mobile-symbol" value={selectedSymbol} onChange={(event) => setSelectedSymbol(event.target.value)}>{INSTRUMENTS.map((item) => <option key={item.symbol} value={item.symbol}>{item.ticker} — {item.name}</option>)}</select></div>
          <TradingViewAdvancedChart symbol={selectedSymbol} theme={theme} />
          <div className={styles.chartTip}><Info size={14} /><span>Explore intervals, zoom and drawing tools in the chart. Historical prices do not predict future returns.</span></div>
        </section>)}
        {!ready && <p className={styles.smallNote} role="status">Loading market workspace…</p>}
        <div className={styles.bottomGrid} style={selected.market === 'MY' ? { gridTemplateColumns: '1fr' } : undefined}>
          {ready && selected.market !== 'MY' && <section className={styles.overviewPanel}><div className={styles.sectionHeading}><Globe2 size={16} /><h2>The wider picture</h2><span>Provider data</span></div><TradingViewMarketOverview theme={theme} /></section>}
          <section className={styles.learningPanel}><span className={styles.eyebrow}>Learn as you look</span><h2>A chart is a starting point.</h2><p>Price tells you what happened. It does not tell you what happens next.</p><div className={styles.learningItem}><span>01</span><div><h3>Read a candle</h3><p>A candle summarizes the open, high, low and close for one interval.</p></div></div><div className={styles.learningItem}><span>02</span><div><h3>Change your perspective</h3><p>Compare time intervals. A short-term move may look different across a longer period.</p></div></div><div className={styles.learningItem}><span>03</span><div><h3>Put risk in the picture</h3><p>Consider concentration, liquidity and currency exposure before making real decisions.</p></div></div><Link href="/learn" className={styles.textLink}>Understand price charts <ArrowUpRight size={16} /></Link></section>
        </div>
      </div>

      <aside className={styles.contextColumn} aria-label="Selected instrument information">
        <details className={`${styles.contextPanel} ${styles.instrumentDetails}`} open><summary className={styles.sectionHeading}><Info size={16} /><h2>Instrument brief</h2></summary><span className={styles.contextTicker}>{selected.ticker}</span><h3>{selected.name}</h3><dl className={styles.facts}><div><dt>Market</dt><dd>{selected.market === 'MY' ? 'Malaysia' : 'United States'}</dd></div><div><dt>Instrument</dt><dd>{selected.kind}</dd></div><div><dt>Currency</dt><dd>{selected.currency}</dd></div><div><dt>Widget coverage</dt><dd>{selected.market === 'MY' ? 'Yahoo historical OHLCV' : 'US delayed feed'}</dd></div></dl><p>{selected.description}</p><a href={selected.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>View data provider (external) <ArrowUpRight size={14} /></a></details>
        <section className={`${styles.contextPanel} ${styles.riskPanel}`}><ShieldCheck size={23} /><span className={styles.eyebrow}>Pause before you act</span><h3>Curiosity is useful.<br />Certainty is risky.</h3><p>This workspace does not offer trading or recommendations. Every investment can lose value.</p><Link href="/safety" className={styles.textLink}>Know the risks <ChevronRight size={15} /></Link></section>
        <Link href="/pricing" className={styles.toolCard}><ArrowDownUp size={18} /><div><strong>Understand the cost</strong><span>Try the proposed fee calculator</span></div><ArrowUpRight size={16} /></Link>
        <Link href="/learn" className={styles.toolCard}><BookOpen size={18} /><div><strong>Build your foundation</strong><span>Beginner investing essentials</span></div><ArrowUpRight size={16} /></Link>
      </aside>
    </div>
    <div className={styles.dataFooter}>{selected.market === 'MY' ? <p className={styles.smallNote}>Historical Malaysian OHLCV: Yahoo Finance via our proxy. Chart rendering: TradingView Lightweight Charts. Availability and delay vary; these are not execution prices.</p> : <MarketDataDisclosure />}<p className={styles.academicDisclaimer}>This website and digital trading platform are developed for educational purposes only as part of BWBBK2013 Bank Management. The platform does not provide actual financial services or investment advice.</p></div>
  </div>;
}
