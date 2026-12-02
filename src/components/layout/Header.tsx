'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {ThemeToggle} from './ThemeToggle';
import { Brand } from './Brand';
import { navigation } from '@/config/site';
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  if (pathname.startsWith('/dashboard')) return null;
  return <><div className="demo-bar"><span className="status-dot"/> Fictional platform. Real learning.<Link prefetch={false} href="/sources#disclaimer">Educational purpose only <ArrowUpRight size={12}/></Link></div><header className="site-header"><div className="header-inner"><Brand/><nav aria-label="Primary navigation" id="primary-menu" className={open ? 'primary-nav is-open' : 'primary-nav'}>{navigation.map(n => <Link prefetch={false} key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? 'page' : undefined} onClick={() => setOpen(false)}>{n.label}</Link>)}<Link prefetch={false} href="/dashboard" className="button nav-cta" onClick={() => setOpen(false)}>Quants Terminal <ArrowUpRight size={15}/></Link></nav><ThemeToggle/><button className="menu-toggle" aria-controls="primary-menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div></header></>;
}
