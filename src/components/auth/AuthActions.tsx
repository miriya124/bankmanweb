'use client';
import Link from 'next/link';
import {useSyncExternalStore} from 'react';
import {SESSION_KEY,sessionSnapshot,subscribeSession,type DemoProfile} from '@/lib/demoAuth';
export function AuthActions({onNavigate}:{onNavigate?:()=>void}){const raw=useSyncExternalStore(subscribeSession,sessionSnapshot,()=>''),profile:DemoProfile|null=raw?JSON.parse(raw):null;return <div className="header-auth">{profile?<><Link prefetch={false} className="auth-session-link" href={`/dashboard/?persona=${profile.persona}`} onClick={onNavigate}>{profile.alias}</Link><button type="button" onClick={()=>{sessionStorage.removeItem(SESSION_KEY);window.dispatchEvent(new Event('quants-demo-auth'));}}>Log out</button></>:<><Link prefetch={false} href="/login/" onClick={onNavigate}>Log in</Link><Link prefetch={false} className="button" href="/register/" onClick={onNavigate}>Register</Link></>}</div>}
