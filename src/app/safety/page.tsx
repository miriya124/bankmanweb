import {ExploreNext} from '@/components/layout/ExploreNext';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { SourceLinks } from '@/components/education/SourceLinks';

export const metadata: Metadata = { title: 'Safety & Investor Protection' };

const risks = [
  { title: 'Prices can fall', label: 'Market & company risk', consequence: 'A company’s difficulties or wider economic events can reduce a share’s value. You may lose part or all of your investment.', practice: 'Understand the business and your loss capacity. A longer holding period does not guarantee recovery.', source: ['sec-risk'] },
  { title: 'An exit may take time', label: 'Liquidity risk', consequence: 'An instrument may have few willing buyers. The price available when selling may differ from the last displayed price.', practice: 'Learn about trading volume and the bid–ask spread. A visible quote is not a promise of execution.', source: ['sec-risk'] },
  { title: 'Currency changes matter', label: 'Foreign-exchange risk', consequence: 'A USD investment can change in MYR value even when its USD price stays the same.', practice: 'Consider conversion charges and exchange-rate exposure separately from the security’s return.', source: ['sec-international'] },
  { title: 'One holding is one exposure', label: 'Concentration risk', consequence: 'Putting everything into one company, sector or region makes the outcome depend heavily on that exposure.', practice: 'Learn how diversification spreads exposure. Several similar ETFs can still hold the same companies.', source: ['sec-diversification'] },
  { title: 'Credentials can be stolen', label: 'Cybersecurity & identity theft', consequence: 'Phishing pages and reused passwords can expose real brokerage accounts and personal information.', practice: 'Use unique passwords and MFA where offered. Reach the provider through a verified website; never share an OTP.', source: ['rakuten-mfa', 'rakuten-scams'] },
  { title: 'A familiar logo can be fake', label: 'Scams & impersonation', consequence: 'A copied brand, social-media group or promise of guaranteed profits can conceal an unauthorised scheme.', practice: 'Check the exact entity and official contact details independently. Pause when pressured to transfer money.', source: ['sc-scams', 'sc-checker'] },
  { title: 'Identity data is sensitive', label: 'Privacy & personal data', consequence: 'Identity documents and financial details can be misused if shared with the wrong service.', practice: 'Read why data is requested, how it is protected and who receives it. This educational walkthrough collects no identity data.', source: ['pdpa-principles'] },
  { title: 'Borrowing adds obligations', label: 'Margin & leverage risk', consequence: 'Using borrowed funds magnifies exposure and may require additional cash or forced selling when prices fall.', practice: 'Quants’s fictional product is cash-only. It does not offer margin accounts or leveraged trading.', source: ['sec-accounts'] },
];

export default function SafetyPage() {
  return <div className="page-wrap information-page page-safety">
    <PageIntro eyebrow="INVESTOR PROTECTION" title="Confidence starts with caution.">Understand the risks, verify the provider, and give yourself time to decide. Investing always involves uncertainty.</PageIntro>
    <section className="callout" aria-labelledby="check-first">
      <span className="eyebrow">BEFORE YOU INVEST</span><h2 id="check-first">Check the person. Check the platform.</h2>
      <p>The SC Investment Checker helps verify whether an individual or entity is authorised to offer capital-market services in Malaysia. Also consult the Investor Alert List; an absence from the list is not proof of authorisation.</p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}><a className="button" href="https://www.sc.com.my/investment-checker" target="_blank" rel="noopener noreferrer">Open SC Investment Checker ↗</a><a className="button button-secondary" href="https://www.sc.com.my/investor-alert-list" target="_blank" rel="noopener noreferrer">View Investor Alert List ↗</a></div>
      <SourceLinks ids={['sc-checker', 'sc-alert']} />
    </section>
    <section className="section" aria-labelledby="risk-guide"><div className="section-head"><div><span className="eyebrow">RISK → CONSEQUENCE → PRACTICE</span><h2 id="risk-guide">Know what you are taking on.</h2></div><p className="muted">Education helps you ask better questions. It cannot remove investment risk.</p></div>
      <div className="content-grid two-col">{risks.map((risk, index) => <article className="card" key={risk.label}><span className="card-number">{String(index + 1).padStart(2, '0')} / {risk.label}</span><h3>{risk.title}</h3><p>{risk.consequence}</p><p><strong>Build the habit.</strong> {risk.practice}</p><SourceLinks ids={risk.source} /></article>)}</div>
    </section>
    <section className="section"><div className="content-grid two-col"><div><span className="eyebrow">OUR BOUNDARIES</span><h2>A learning platform with clear limits.</h2><p>Quants is fictional and has no brokerage licence, custody arrangement, compensation scheme or deposit protection. We do not accept money, execute real securities orders, open real brokerage accounts or verify your identity. Paper accounts and orders use virtual funds only.</p><Link className="text-link" href="/sources">Read our disclosures →</Link></div><div className="card"><h3>About your browser and market widgets</h3><p>Watchlists and virtual account balances, positions and trade history are stored locally in this browser. TradingView widgets connect your browser to a third party; the Malaysian chart proxy requests historical Yahoo data on the server and may process technical connection information under that provider’s policies. Their data availability and delays vary by instrument.</p><SourceLinks ids={['tv-data', 'tv-privacy']} /></div></div></section>
  <ExploreNext/></div>;
}
