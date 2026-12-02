'use client';
import {useSyncExternalStore} from 'react';
const subscribe=(fn:()=>void)=>{window.addEventListener('quants-theme',fn);return()=>window.removeEventListener('quants-theme',fn);};
export function ThemeToggle(){const theme=useSyncExternalStore(subscribe,()=>document.documentElement.dataset.theme||'dark',()=> 'dark');return <button className="theme-toggle" type="button" aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} onClick={()=>{const next=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;document.documentElement.style.colorScheme=next;try{localStorage.setItem('quants-theme',next);}catch{}window.dispatchEvent(new Event('quants-theme'));}}>{theme==='dark'?'☀ Light':'☾ Dark'}</button>;}
