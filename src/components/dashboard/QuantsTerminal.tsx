'use client';
import {useEffect,useState} from 'react';
import {BursaChartModule} from '@/components/market/BursaChartModule';
import {findInstrument} from '@/config/symbols';
import dynamic from 'next/dynamic';
const MarketDashboard=dynamic(()=>import('./MarketDashboard'),{loading:()=> <p role="status">Loading market workspace…</p>});
export default function QuantsTerminal(){
 const [selection,setSelection]=useState<string|null>(null);
 useEffect(()=>{const timer=setTimeout(()=>setSelection(new URLSearchParams(window.location.search).get('symbol') || 'MYX:MAYBANK'),0);return()=>clearTimeout(timer);},[]);
 if(!selection) return <div className="quants-terminal-host" role="status" style={{padding:30,color:'#94a3b8'}}>Loading Quants terminal…</div>;
 const instrument=findInstrument(selection);
 if(instrument && instrument.market!=='MY') return <MarketDashboard/>;
 return <div className="quants-terminal-host"><BursaChartModule symbol={selection} theme="dark"/></div>;
}
