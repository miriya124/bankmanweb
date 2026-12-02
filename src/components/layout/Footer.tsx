'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Brand } from './Brand';
import { DISCLAIMER } from '@/config/site';
export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/dashboard')) return null;
  return <footer className="site-footer"><div className="footer-top"><div><Brand/><p>A clearer view of investing.<br/>Built for curious Malaysian investors.</p><span className="tag">Fictional educational platform</span></div><div className="footer-links"><div><h2>Explore</h2><Link prefetch={false} href="/dashboard">Market dashboard</Link><Link prefetch={false} href="/markets">Markets & products</Link><Link prefetch={false} href="/pricing">Proposed pricing</Link><Link prefetch={false} href="/features">Digital features</Link></div><div><h2>Understand</h2><Link prefetch={false} href="/getting-started">Onboarding explained</Link><Link prefetch={false} href="/learn">Learning room</Link><Link prefetch={false} href="/safety">Risk & safety</Link><Link prefetch={false} href="/why-us">Our approach</Link></div><div><h2>Verify</h2><Link prefetch={false} href="/sources">Sources & disclosures</Link><Link prefetch={false} href="/sources#ai-use">AI use declaration</Link><Link prefetch={false} href="/sources#market-data">Market data & privacy</Link><a href="https://www.sc.com.my/investment-checker" target="_blank" rel="noreferrer">SC Investment Checker ↗</a></div></div></div><div className="footer-disclaimer"><p>{DISCLAIMER}</p><span>BWBBK2013 · Semester A261 · 2026</span><p className="footer-small">Demo accounts and paper trades use virtual funds only. No deposits. Investment values can fall. TradingView data availability and delay vary by instrument. This concept has no brokerage licence.</p></div></footer>;
}
