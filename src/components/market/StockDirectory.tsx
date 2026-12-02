'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {PageIntro} from '@/components/layout/PageIntro';
import {ExploreNext} from '@/components/layout/ExploreNext';
import { INSTRUMENTS } from '@/config/symbols';
import styles from './StockDirectory.module.css';

type Market = 'all' | 'MY' | 'US' | 'ETF';
const markets: { value: Market; label: string }[] = [
  { value: 'all', label: 'All instruments' }, { value: 'MY', label: 'Malaysia' },
  { value: 'US', label: 'US stocks' }, { value: 'ETF', label: 'ETFs' },
];
export function StockDirectory() {
  const [query, setQuery] = useState('');
  const [market, setMarket] = useState<Market>('all');
  const [pageSize, setPageSize] = useState(50);
  const [page, setPage] = useState(1);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      setQuery((params.get('q') || '').slice(0, 100));
      const requested = params.get('market');
      if (markets.some(item => item.value === requested)) setMarket(requested as Market);
      if (params.get('size') === '100') setPageSize(100);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const search = query.trim().toLowerCase();
  const filtered = INSTRUMENTS.filter(item => {
    const matches = `${item.ticker} ${item.code || ''} ${item.apiTicker || ''} ${item.name} ${item.sector || ''} ${item.exchange}`.toLowerCase().includes(search);
    const matchesMarket = market === 'all' || (market === 'MY' && item.market === 'MY') || (market === 'US' && item.market === 'US' && item.kind === 'Stock') || (market === 'ETF' && item.kind === 'ETF');
    return matches && matchesMarket;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize);
  function resetFilters() { setQuery(''); setMarket('all'); setPage(1); }
  function pagination(position: string) {
    return <nav className={styles.pagination} aria-label={`Stock table pagination ${position}`}>
      <span>Page {currentPage} of {totalPages}</span>
      <div><button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={15} aria-hidden="true"/>Previous</button><button type="button" disabled={currentPage === totalPages || rows.length === 0} onClick={() => setPage(currentPage + 1)}>Next<ChevronRight size={15} aria-hidden="true"/></button></div>
    </nav>;
  }
  return <div className={`page-wrap information-page page-stocks ${styles.directory}`}>
    <PageIntro eyebrow="EXPLORE / STOCK DIRECTORY" title="A clearer starting point for your research.">Search companies, compare directory entries and choose a stock to explore. The chart opens in the separate Quants Terminal.</PageIntro>
    <section className={styles.filters} aria-label="Stock table filters">
      <div className={styles.searchField}><label htmlFor="stock-table-search">Search stocks</label><div><Search size={17} aria-hidden="true"/><input id="stock-table-search" type="search" placeholder="MAYBANK, Public Bank, 5296.KL…" maxLength={100} value={query} onChange={event => { setQuery(event.target.value); setPage(1); }}/></div></div>
      <div><label htmlFor="stock-table-market">Market</label><select id="stock-table-market" value={market} onChange={event => { setMarket(event.target.value as Market); setPage(1); }}>{markets.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
      <div><label htmlFor="stock-table-size">Rows per page</label><select id="stock-table-size" value={pageSize} onChange={event => { setPageSize(Number(event.target.value)); setPage(1); }}><option value="50">50</option><option value="100">100</option></select></div>
      <button className={styles.reset} type="button" onClick={resetFilters}>Clear filters</button>
    </section>
    <p className={styles.results} role="status">{filtered.length ? `Showing ${start + 1}–${Math.min(start + pageSize, filtered.length)} of ${filtered.length.toLocaleString()} instruments` : 'No matching instruments'}</p>
    {pagination('top')}
    <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Searchable stock directory table">
      <table><caption className={styles.srOnly}>Stock symbols, company names, market, sector and chart links. This directory contains metadata, not live prices.</caption><thead><tr><th scope="col">Symbol / code</th><th scope="col">Company name</th><th scope="col">Market</th><th scope="col">Sector</th><th scope="col">Currency</th><th scope="col">Explore</th></tr></thead><tbody>
        {rows.map(item => <tr key={item.symbol}><th scope="row"><strong>{item.ticker}</strong><small>{item.apiTicker || item.symbol}</small></th><td>{item.name}</td><td>{item.market === 'MY' ? 'Malaysia' : 'United States'}{item.kind === 'ETF' && <small>ETF</small>}</td><td>{item.sector || '—'}</td><td>{item.currency}</td><td><Link prefetch={false} href={`/dashboard?symbol=${encodeURIComponent(item.symbol)}`} aria-label={`Open ${item.ticker} chart`} className={styles.chartLink}>Open chart<ArrowUpRight size={14} aria-hidden="true"/></Link></td></tr>)}
        {rows.length === 0 && <tr><td colSpan={6}><div className={styles.empty}><h2>No stocks match your filters.</h2><p>Try another company name, stock code or market.</p><button type="button" onClick={resetFilters}>Show all instruments</button></div></td></tr>}
      </tbody></table>
    </div>
    {pagination('bottom')}
    <p className={styles.note}>Malaysia: {INSTRUMENTS.filter(item => item.market === 'MY').length.toLocaleString()} directory entries, imported 15 November 2026. US stocks and ETFs are the examples supported by this project. This is a directory snapshot, not a live exchange register or a price table. Chart availability varies by provider. <Link prefetch={false} href="/sources#bursa-data-title">Directory source and data limitations →</Link></p>
    <ExploreNext title="Found a company worth understanding?" description="Open its chart from the table, or keep learning before placing a virtual order."/>
  </div>;
}
