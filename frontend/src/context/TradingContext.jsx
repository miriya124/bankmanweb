import { createContext, useCallback, useContext, useEffect, useReducer, useState } from 'react';
import { freshState, freshAccount, restore, place, processPrices, fill } from '../trading/engine.js';
const KEY = 'quants-paper-accounts-v1';
const Context = createContext(null);
function reducer(state, action) {
  if (action.type === 'SWITCH') return {...state,active:action.id};
  if (action.type === 'RESTORE') return action.state;
  const account = state.accounts[state.active];
  let next = account;
  try {
    if (action.type === 'PLACE') next = place(account,action.order,action.quote);
    if (action.type === 'PRICES') {
      const accounts = Object.fromEntries(Object.entries(state.accounts).map(([id,a]) => [id,processPrices(a,action.prices)]));
      return Object.keys(accounts).every(id => accounts[id] === state.accounts[id]) ? state : {...state,accounts};
    }
    if (action.type === 'RESET') next = freshAccount(state.active,account.initialCapital);
    if (action.type === 'CAPITAL') next = freshAccount(state.active,action.initialCapital);
    if (action.type === 'CANCEL') next = {...account,orders:account.orders.map(o => o.id === action.id && o.status === 'PENDING' ? {...o,status:'CANCELLED'} : o)};
    if (action.type === 'SIMULATE') {
      const order = account.orders.find(o => o.id === action.id && o.status === 'PENDING');
      if (order) next = fill(account,order,order.limitPrice,true);
    }
    return {...state,accounts:{...state.accounts,[state.active]:next},feedback:action.type === 'PLACE' ? {id:action.order.id,ok:true,text:next.orders.at(-1).status === 'PENDING' ? 'Limit order queued. Cash or shares reserved.' : 'Paper order filled.'} : null};
  } catch (error) { return {...state,feedback:{id:crypto.randomUUID(),ok:false,text:error.message}}; }
}
export function TradingProvider({children}) {
  const [state,dispatch] = useReducer(reducer,null,() => {let restored;try{restored=restore(localStorage.getItem(KEY));}catch{restored=freshState();}const persona=new URLSearchParams(window.location.search).get('persona');return persona==='retail'||persona==='desk'?{...restored,active:persona}:restored;});
  const [storageError,setStorageError] = useState('');
  useEffect(() => {try {const {feedback,...saved} = state; void feedback; localStorage.setItem(KEY,JSON.stringify(saved));} catch {setStorageError('Browser storage unavailable. Trades will be lost when this page closes.');}},[state]);
  useEffect(() => { const fn = e => {if (e.key === KEY && e.newValue) dispatch({type:'RESTORE',state:restore(e.newValue)});}; window.addEventListener('storage',fn); return () => window.removeEventListener('storage',fn); },[]);
  const updatePrices = useCallback(prices => dispatch({type:'PRICES',prices}),[]);
  return <Context.Provider value={{state,account:state.accounts[state.active],dispatch,updatePrices,storageError}}>{children}</Context.Provider>;
}
export const useTradingEngine = () => useContext(Context);
