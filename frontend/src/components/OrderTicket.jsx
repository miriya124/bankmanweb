import { useEffect, useRef, useState } from 'react';
import { useTradingEngine } from '../context/TradingContext.jsx';
import { useMarketData } from '../context/MarketDataContext.jsx';
import { available, sellable, cents, fees, usable, validate } from '../trading/engine.js';
export const money = n => Number.isFinite(n) ? n.toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2}) : '—';
export const priceText = n => Number.isFinite(n) ? n.toFixed(n < 1 ? 3 : 2) : '—';
export default function OrderTicket({ticker,symbol}) {
  const {account,dispatch,state} = useTradingEngine(), {prices,liveSim} = useMarketData();
  const [side,setSide] = useState('BUY'),[type,setType] = useState('MARKET'),[quantity,setQuantity] = useState('1'),[limit,setLimit] = useState(''),[feeOn,setFeeOn] = useState(true);
  const priorPrice=useRef(null),[direction,setDirection]=useState(1);
  useEffect(()=>{const price=prices[ticker]?.price;if(Number.isFinite(price)){if(priorPrice.current!==null&&price!==priorPrice.current)setDirection(price>priorPrice.current?1:-1);priorPrice.current=price;}},[prices,ticker]);
  const quote=prices[ticker], crosses=type==='MARKET'||(side==='BUY'?quote?.price<=Number(limit):quote?.price>=Number(limit)), price=crosses?quote?.price:Number(limit), shares=Number(quantity)*100;
  const gross=Number.isFinite(price) ? cents(price*shares) : 0, fee=fees(gross,feeOn);
  useEffect(() => {setLimit('');},[ticker]);
  let issue='';
  try {if(type==='LIMIT'&&(!Number.isFinite(Number(limit))||Number(limit)<=0)) throw Error('Enter a positive limit price.');if (!usable(quote)) throw Error('Waiting for a fresh quote. Orders are disabled.');validate(account,{ticker,side,type,shares,fees:feeOn},price);} catch(error){issue=error.message;}
  const submit=e => {e.preventDefault();dispatch({type:'PLACE',quote:prices[ticker],order:{id:crypto.randomUUID(),ticker,side,type,shares,limitPrice:type === 'LIMIT'?Number(limit):null,fees:feeOn,createdAt:Date.now()}});};
  return <aside className="order-panel panel"><div className="panel-heading"><h2>Order ticket</h2><span className="pill">PAPER ONLY</span></div><div className="order-stock"><strong>{symbol}</strong><span>{ticker} · MYR</span></div><div className="segmented sides">{['BUY','SELL'].map(v=><button type="button" className={v.toLowerCase()} key={v} aria-pressed={side===v} onClick={()=>setSide(v)}>{v}</button>)}</div>
    <div className="market-price"><span>{liveSim?'Simulated price':'Latest provider price'}</span><strong key={`${ticker}-${quote?.price}`} className={direction<0?'negative tick-flash tick-down':'positive tick-flash tick-up'}>MYR {priceText(quote?.price)}</strong></div>
    <div className="bid-ask"><span>Provider bid <b>{priceText(quote?.bid)}</b></span><span>Provider ask <b>{priceText(quote?.ask)}</b></span></div>
    <form onSubmit={submit}><label>Order type<select aria-label="Order type" value={type} onChange={e=>setType(e.target.value)}><option value="MARKET">Market</option><option value="LIMIT">Limit</option></select></label>
    {type==='LIMIT'&&<label>Limit price (MYR)<input aria-label="Limit price (MYR)" required type="number" min="0.005" step="0.005" value={limit} onChange={e=>setLimit(e.target.value)} placeholder={priceText(quote?.price)}/></label>}
    <label>Quantity (lots)<input aria-label="Quantity" required type="number" min="1" step="1" value={quantity} onChange={e=>setQuantity(e.target.value)}/></label>
    <div className="muted">{Number.isFinite(shares)?shares.toLocaleString():0} shares · 1 lot = 100 shares</div><label className="check"><input type="checkbox" checked={feeOn} onChange={e=>setFeeOn(e.target.checked)}/> Include simulated fees</label>
    <dl className="order-summary"><div><dt>Trade value</dt><dd>MYR {money(gross/100)}</dd></div><div><dt>Estimated fees</dt><dd>MYR {money(fee/100)}</dd></div><div className="summary-total"><dt>{side==='BUY'?'Estimated total':'Estimated proceeds'}</dt><dd>MYR {money((side==='BUY'?gross+fee:gross-fee)/100)}</dd></div><div><dt>Buying power</dt><dd>MYR {money(available(account)/100)}</dd></div><div><dt>Available to sell</dt><dd>{(sellable(account,ticker)/100).toLocaleString()} lots</dd></div></dl>
    {issue&&<p className="validation" role="status">{issue}</p>}<button className={`execute ${side.toLowerCase()}`} type="submit" disabled={!!issue}>{type==='LIMIT'?'Place paper':'Paper'} {side.toLowerCase()} · {symbol}</button></form>
    {state.feedback&&<p className={state.feedback.ok?'feedback positive':'feedback negative'} role="status">{state.feedback.text}</p>}
    <p className="fine-print">Fictional estimate: 0.08% brokerage (minimum MYR 8) + 0.03% clearing. Excludes stamp duty, taxes and other charges; differs from the proposed marketing fee schedule. No real orders or funds.</p><p className="fine-print">Paper market orders use the latest available quote, which may be delayed or a previous session close. No liquidity, slippage or settlement simulation.</p></aside>;
}
