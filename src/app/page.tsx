import Link from 'next/link';
import {DeviceVisual} from '@/components/market/DeviceVisual';
import {ArrowUpRight,ArrowRight} from 'lucide-react';
import {HomeFees} from '@/components/market/HomeFees';
import {HomeProducts} from '@/components/market/HomeProducts';

const questions=[
 {q:'Do I need experience to get started?',a:'No. Start with the investing guides, look up a company you know, or open the terminal. You can explore as a guest.'},
 
 {q:'What happens when I register?',a:'Create a nickname and choose an account persona. Profiles are saved in this browser; profiles using the same persona share its portfolio.'},
 {q:'Can I search Malaysian stocks?',a:'Yes. Search 1,128 community-snapshot directory entries by company or stock code, with 50 or 100 entries per page. Listing status and provider chart coverage can vary.'},
 {q:'Where do the terminal prices come from?',a:'The terminal uses Yahoo Finance quotes, which may be delayed or reflect the previous session. Scenario ticks generate artificial price movements when enabled. Quotes and charts depend on provider availability.'}
];
export default function Home(){return <div className="quants-landing reference-home editorial-home device-home">
 <div className="terminal-promo"><strong>Quants Terminal</strong><span>Meet your Bursa Malaysia practice space.</span><Link prefetch={false} href="/dashboard/">Take a look <ArrowRight size={15}/></Link></div>
 <section className="editorial-hero" aria-labelledby="hero-title">
  <div className="editorial-hero-copy"><span className="eyebrow">QUANTS · BUILT AROUND MALAYSIA</span><h1 id="hero-title">Investing swiftly,<br/><em>anywhere anytime.</em></h1><p>Bursa Malaysia research, charts and portfolio tools. Search by company or stock code and manage market and limit orders.</p><div className="landing-actions"><Link prefetch={false} className="button" href="/register/">Start exploring <ArrowUpRight size={18}/></Link><Link prefetch={false} className="hero-secondary" href="/dashboard/">Try the terminal <ArrowRight size={17}/></Link></div></div>
  <div className="hero-devices"><DeviceVisual/><p>Quants Terminal · Browser access</p></div>
 </section>
 <div className="editorial-index"><span>ONE PLACE TO BEGIN</span><Link prefetch={false} href="/stocks/?market=MY">Find a company <ArrowUpRight size={16}/></Link><Link prefetch={false} href="/learn/">Learn the basics <ArrowUpRight size={16}/></Link><Link prefetch={false} href="/dashboard/">Open the terminal <ArrowUpRight size={16}/></Link></div>
 <div className="landing-container"><HomeProducts/>
 <section className="terminal-compact" aria-labelledby="terminal-title"><div className="terminal-compact-inner"><div className="terminal-compact-copy"><span className="eyebrow">QUANTS TERMINAL</span><h2 id="terminal-title">Your trading workspace.</h2><p>Review candlestick charts, manage a watchlist and track orders and positions. Available in your browser.</p><div className="terminal-capabilities"><span>Stock charts</span><span>Watchlists</span><span>Order controls</span></div><Link prefetch={false} className="button" href="/dashboard/">Open the terminal <ArrowUpRight size={17}/></Link></div></div></section>
 <section className="learn-editorial" aria-labelledby="learn-title"><div className="learning-poster"><span>THE LEARNING ROOM</span><strong>A good question<br/>is a good start.</strong><div><b>01</b> What am I buying?<br/><b>02</b> What could it cost?<br/><b>03</b> What could go wrong?</div><small>Quants / Learn before you trade.</small></div><div><span className="eyebrow">MAKE ROOM FOR THE BASICS</span><h2 id="learn-title">You don’t need to<br/>know it all.<br/><em>Just start here.</em></h2><p>What is a stock? What does an ETF hold? And what should you check before investing? Let’s take it one question at a time.</p><Link prefetch={false} className="text-link" href="/learn/">Visit the learning room <ArrowRight size={17}/></Link><div className="learn-quicklinks"><Link prefetch={false} href="/getting-started/">How account opening works <ArrowUpRight size={15}/></Link><Link prefetch={false} href="/safety/">Recognise the risks <ArrowUpRight size={15}/></Link></div></div></section>
 <HomeFees/>
 <section className="editorial-faq" id="faq"><div><span className="eyebrow">GOOD QUESTIONS</span><h2>A few things<br/>before you begin.</h2><Link prefetch={false} className="text-link" href="/help/">More help <ArrowUpRight size={16}/></Link></div><div>{questions.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>
 <section className="editorial-close"><span className="eyebrow">GET CURIOUS. GET STARTED.</span><h2>Research. Orders.<br/>Portfolio.</h2><div className="landing-actions"><Link prefetch={false} className="button" href="/register/">Create a profile <ArrowUpRight size={17}/></Link><Link prefetch={false} className="text-link" href="/login/">Already exploring? Log in →</Link></div></section>
 
 </div></div>}

