import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { SourceLinks } from '@/components/education/SourceLinks';

export const metadata: Metadata = { title: 'Platform Features' };

const features = [
  { number: '01', label: 'EXPLORE', title: 'A workspace for understanding markets.', description: 'Search Bursa equities, explore candlestick charts and practise market or limit orders. A single quote feed updates watchlists, paper positions and order tickets; provider delays apply.', href: '/dashboard', action: 'Explore the dashboard', status: 'Interactive market viewing' },
  { number: '02', label: 'ORGANISE', title: 'Keep your research in view.', description: 'Search Malaysian directory entries by stock name, symbol or numeric .KL code and add them to your watchlist. Malaysian selections display historical Yahoo candlestick and volume charts using TradingView Lightweight Charts; supported US instruments retain their TradingView embeds. Watchlists and paper account portfolios are saved in this browser.', href: '/dashboard', action: 'Build a watchlist', status: 'Working local watchlist' },
  { number: '03', label: 'UNDERSTAND COSTS', title: 'See the fee before the fine print.', description: 'Try a trade amount in MYR or USD. Our calculator shows the brokerage rate and minimum, with additional market, tax and FX costs explicitly excluded.', href: '/pricing', action: 'Estimate fees', status: 'Working fee estimator' },
  { number: '04', label: 'GET FAMILIAR', title: 'Walk through account opening safely.', description: 'Explore a five-step explanation of what a real broker may check. No forms ask for your identity, no documents are uploaded and no account is created.', href: '/getting-started', action: 'Try the walkthrough', status: 'Interactive education' },
  { number: '05', label: 'BUILD KNOWLEDGE', title: 'Learn the terms behind the screen.', description: 'Read beginner lessons, look up unfamiliar words and check your understanding with a short quiz. Each topic connects practical examples with a risk reminder.', href: '/learn', action: 'Start learning', status: 'Lessons, glossary & quiz' },
  { number: '06', label: 'STAY AWARE', title: 'Make verification part of the process.', description: 'Understand volatility, currency exposure, liquidity and scams. Follow official Malaysian resources to check a real provider before sharing information or money.', href: '/safety', action: 'Build safer habits', status: 'Risk education & official links' },
];

export default function FeaturesPage() {
  return <div className="page-wrap"><PageIntro eyebrow="BUILT AROUND YOUR QUESTIONS" title="Useful tools. Clear purpose.">A focused set of features to explore markets, understand costs and build confidence through knowledge.</PageIntro>
    <section className="content-grid two-col" aria-label="Available features">{features.map((feature) => <article className="card" key={feature.number}><span className="card-number">{feature.number} / {feature.label}</span><h2 style={{ fontSize: '1.65rem' }}>{feature.title}</h2><p>{feature.description}</p><p><span className="tag">{feature.status}</span></p><Link className="text-link" href={feature.href}>{feature.action} →</Link></article>)}</section>
    <section className="section callout"><span className="eyebrow">ACCOUNT MANAGEMENT</span><h2>Practise with a portfolio.</h2><p>Choose Quant Retail (MYR 100,000) or Institutional Desk (MYR 1,000,000), place buy and sell orders, monitor unrealized PnL across held stocks and review the trade ledger. Reset the demo at any time. </p><Link href="/learn#diversification" className="text-link">Learn about allocation and diversification →</Link></section>
    <section className="section"><h2>Market data belongs in context.</h2><p>The Malaysia view uses an Express proxy to fetch historical Yahoo OHLCV data for a selected .KL ticker, with caching and clear unavailable states. Charts use TradingView Lightweight Charts, a rendering library that does not supply market data.</p><SourceLinks ids={['yahoo-charts', 'lightweight-charts']} /><p>US TradingView embeds remain read-only. Malaysian orders use the latest available Yahoo quote or scenario price movements. Check the widget’s own market status, source and delay labels, and consider that a closed market may show its last available observation.</p><SourceLinks ids={['tv-data']} /></section>
  </div>;
}
