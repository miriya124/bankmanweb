import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { OnboardingWalkthrough } from '@/components/onboarding/OnboardingWalkthrough';

export const metadata: Metadata = { title: 'Understand digital onboarding' };

export default function GettingStartedPage() {
  return <div className="page-wrap">
    <PageIntro eyebrow="GETTING STARTED, SAFELY" title="Understand the process. Keep your information.">
      Explore how a real broker might open an account and explain electronic know-your-customer (e-KYC) checks. This walkthrough teaches the steps without asking you to apply.
    </PageIntro>
    <div className="callout"><strong>An explanation, with no personal information requested.</strong> Quants is a fictional educational platform. There are no application fields, uploads, camera checks, passwords or bank details.</div>
    <OnboardingWalkthrough />
    <section className="section" aria-labelledby="prepare-title"><div className="section-head"><div><p className="eyebrow">BEFORE A REAL APPLICATION</p><h2 id="prepare-title">Three checks to carry with you.</h2></div></div><div className="content-grid three-col"><article className="card"><span className="card-number">01</span><h3>Verify the real provider</h3><p>Use the Securities Commission Malaysia&apos;s official search tools and verify the exact entity. A familiar logo or unsolicited message is not enough.</p><a className="text-link" href="https://www.sc.com.my/investment-checker" target="_blank" rel="noopener noreferrer">SC Investment Checker ↗</a></article><article className="card"><span className="card-number">02</span><h3>Read before sharing</h3><p>Understand the purpose of each requested detail, read the real provider&apos;s privacy notice, and confirm that you are using its official site or app.</p><Link className="text-link" href="/safety">Learn about personal-data risks →</Link></article><article className="card"><span className="card-number">03</span><h3>Understand the investment</h3><p>Approval to use an account is not a promise of returns. Consider the risks, fees and your financial circumstances before making any actual decision.</p><Link className="text-link" href="/learn">Explore the investing basics →</Link></article></div></section>
    <p className="muted">This is a general illustration, not an exact application process for any named broker. Requirements and checks vary. Review the <Link className="text-link" href="/sources">source registry and disclosures</Link> and the real provider&apos;s current requirements.</p>
  </div>;
}
