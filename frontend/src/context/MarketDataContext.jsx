import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getQuotes } from '../services/api.js';
import { useTradingEngine } from './TradingContext.jsx';
const Context = createContext(null);
export function MarketDataProvider({activeTicker,watchlist,children}) {
  const {state,updatePrices} = useTradingEngine();
  const [searchSymbols,setSearchSymbols]=useState([]);
  const [base,setBase] = useState({}), [simulated,setSimulated] = useState({}), [liveSim,setLiveSim] = useState(false), [error,setError] = useState(''), [clock,setClock] = useState(Date.now());
  const tracked = [...new Set([activeTicker,...watchlist,...searchSymbols,...Object.values(state.accounts).flatMap(a => [...Object.keys(a.positions),...a.orders.filter(o => o.status === 'PENDING').map(o => o.ticker)])])].sort().join(',');
  useEffect(() => {
    let stopped = false, timer, controller, generation=0;
    const run = async () => {
      clearTimeout(timer);
      if (stopped || document.visibilityState !== 'visible') return;
      const runId=++generation;
      controller = new AbortController();
      const signal=controller.signal;
      try {
        const symbols = tracked.split(',').filter(Boolean), result = {};
        for (let i=0;i<symbols.length;i+=50) Object.assign(result,await getQuotes(symbols.slice(i,i+50),signal));
        if (!stopped && runId===generation) {setBase(old => ({...old,...result}));setError(Object.values(result).some(q => !Number.isFinite(q.price)) ? 'Some ticker quotes are unavailable.' : '');}
      } catch (issue) {if (!stopped && runId===generation && !signal.aborted) setError(issue.message);}
      finally {if (!stopped && runId===generation && document.visibilityState === 'visible') timer = setTimeout(run,10000);}
    };
    const visibility = () => {++generation;clearTimeout(timer);controller?.abort();if(document.visibilityState === 'visible') run();};
    run(); document.addEventListener('visibilitychange',visibility);
    return () => {stopped=true;clearTimeout(timer);controller?.abort();document.removeEventListener('visibilitychange',visibility);};
  },[tracked]);
  useEffect(() => {
    setSimulated({});
    if (!liveSim) return;
    const timer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setSimulated(old => Object.fromEntries(tracked.split(',').filter(t => Number.isFinite(base[t]?.price) && Date.now() - base[t].fetchedAt < 35000).map(t => {
        const anchor=base[t].price, tick=anchor < 1 ? 0.005 : 0.01;
        const prior=old[t]?.price || anchor;
        const maxTicks=Math.max(1,Math.floor(anchor*0.02/tick));
        const offset=Math.max(-maxTicks,Math.min(maxTicks,Math.round((prior-anchor)/tick)+(Math.random()<0.5?-1:1)));
        const price=Number(Math.max(tick,anchor+offset*tick).toFixed(3));
        return [t,{...base[t],price,change:price-base[t].prevClose,changePercent:base[t].prevClose ? (price-base[t].prevClose)/base[t].prevClose*100 : null,simulated:true,simulationTime:Date.now()}];
      })));
    },2500);
    return () => clearInterval(timer);
  },[liveSim,base,tracked]);
  useEffect(()=>{let timer;const sync=()=>{clearInterval(timer);if(document.visibilityState==='visible'){setClock(Date.now());timer=setInterval(()=>setClock(Date.now()),5000);}};sync();document.addEventListener('visibilitychange',sync);return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',sync);};},[]);
  const prices = useMemo(() => liveSim ? {...base,...simulated} : base,[base,simulated,liveSim]);
  useEffect(() => {if(document.visibilityState === 'visible') updatePrices(prices);},[prices,updatePrices]);
  return <Context.Provider value={{prices,liveSim,setLiveSim,error,clock,setSearchSymbols}}>{children}</Context.Provider>;
}
export const useMarketData = () => useContext(Context);
