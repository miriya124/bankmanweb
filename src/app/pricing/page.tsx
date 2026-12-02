import {ExploreNext} from '@/components/layout/ExploreNext';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { FeeCalculator } from '@/components/pricing/FeeCalculator';

export const metadata: Metadata = { title: 'Transparent pricing' };

export default function PricingPage() {
  return <div className="page-wrap information-page page-pricing">
    <PageIntro eyebrow="PRICING, WITH PERSPECTIVE" title="Small print. In plain sight.">
      Our fictional brokerage proposal puts the rate, minimum and exclusions together. Learn what a fee estimate includes before comparing the headline number.
    </PageIntro>
    <div className="callout"><strong>Proposed fees for an educational platform.</strong> These are Quants&apos;s illustrative design assumptions, not a real broker&apos;s offer or a statutory fee schedule. No real securities trade can be placed here. The separate paper terminal uses its own labelled simulated fee assumptions.</div>
    <section className="section" aria-labelledby="rates-title">
      <div className="section-head"><div><p className="eyebrow">A CLEAR STARTING POINT</p><h2 id="rates-title">Two markets. One clear method.</h2></div><p className="muted">For equities and ETFs in the respective markets. Each rate is per order.</p></div>
      <div className="table-wrap"><table className="data-table"><caption className="muted">Illustrative Quants fee proposal · native market currencies</caption><thead><tr><th scope="col">Market</th><th scope="col">Brokerage rate</th><th scope="col">Minimum brokerage</th><th scope="col">Platform fee</th></tr></thead><tbody><tr><th scope="row">Malaysia · MYR</th><td>0.08%</td><td>MYR 5.00</td><td>MYR 0.00</td></tr><tr><th scope="row">United States · USD</th><td>0.10%</td><td>USD 1.00</td><td>USD 0.00</td></tr></tbody></table></div>
      <p className="muted">The proposed account-opening and inactivity fees are MYR 0. There are no real accounts on this website. Transfer and FX policies are unspecified; do not assume they are free. Applicable third-party charges are excluded.</p>
    </section>
    <div id="fee-calculator"><FeeCalculator /></div>
    <section className="section" aria-labelledby="examples-title"><div className="section-head"><div><p className="eyebrow">SEE HOW IT WORKS</p><h2 id="examples-title">A rate is only part of the story.</h2></div></div><div className="content-grid two-col"><article className="card"><span className="tag">MY · ILLUSTRATIVE</span><h3>A MYR 2,000 order</h3><p>MYR 2,000 × 0.08% = MYR 1.60. The MYR 5 minimum applies, so the proposed brokerage is <strong>MYR 5.00</strong>.</p><p className="muted">Brokerage only. Applicable taxes, market charges and any other costs are excluded.</p></article><article className="card"><span className="tag">US · ILLUSTRATIVE</span><h3>A USD 2,000 order</h3><p>USD 2,000 × 0.10% = USD 2.00. This exceeds the USD 1 minimum, so the proposed brokerage is <strong>USD 2.00</strong>.</p><p className="muted">Brokerage only. No MYR conversion or exchange-rate assumption is included.</p></article></div></section>
    <section id="additional-charges" className="section" aria-labelledby="charges-title"><div className="section-head"><div><p className="eyebrow">BEYOND BROKERAGE</p><h2 id="charges-title">What else could affect your cost?</h2></div></div><div className="content-grid three-col"><article className="card"><h3>Market charges &amp; taxes</h3><p>Clearing, stamp duty, regulatory fees and tax may apply depending on the market, product and rules in force. They are excluded here; verify current rules and your broker&apos;s full schedule.</p></article><article className="card"><h3>Currency conversion</h3><p>Overseas investing may involve conversion charges or a spread between exchange rates. The proposal does not specify an FX rate or spread. MYR and USD estimates stay separate.</p></article><article className="card"><h3>Both sides of a transaction</h3><p>This calculator estimates brokerage for one order. A later sale can involve another fee. Bid–ask spreads and changes in price may also affect the outcome.</p></article></div><p className="muted">For real-market fee categories, consult the official <a className="text-link" href="https://www.moomoo.com/my/support/topic9_137" target="_blank" rel="noopener noreferrer">Moomoo Malaysia schedule</a> and <a className="text-link" href="https://www.rakutentrade.my/faqs/charges-and-fees" target="_blank" rel="noopener noreferrer">Rakuten Trade charges</a>. These sources do not set Quants&apos;s fictional rates.</p></section>
    <div className="callout"><strong>Compare the complete picture.</strong> A low headline rate does not tell you everything about a platform. <Link className="text-link" href="/why-us">Explore the broker comparison</Link> or <Link className="text-link" href="/learn">learn the basics of investing</Link>.</div>
  <ExploreNext/></div>;
}
