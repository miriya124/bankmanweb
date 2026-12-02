import {useState} from 'react';
import {useTradingEngine} from '../context/TradingContext.jsx';
import {PERSONAS,cents} from '../trading/engine.js';
import {money} from './OrderTicket.jsx';
export default function CapitalSettings({onDone}){
 const {account,state,dispatch}=useTradingEngine();
 const [amount,setAmount]=useState((account.initialCapital/100).toFixed(2)),[confirm,setConfirm]=useState(false);
 const value=Number(amount),valid=/^\d+(?:\.\d{1,2})?$/.test(amount)&&Number.isFinite(value)&&value>=1&&value<=1000000000;
 return <form onSubmit={e=>{e.preventDefault();if(!valid)return;if(!confirm){setConfirm(true);return;}dispatch({type:'CAPITAL',initialCapital:cents(value)});onDone();}}><p>Set virtual starting capital for <strong>{PERSONAS[state.active].name}</strong>. Other paper accounts are unchanged.</p><label htmlFor="initial-capital">Initial capital (MYR)</label><input id="initial-capital" autoComplete="off" type="number" min="1" max="1000000000" step="0.01" required value={amount} disabled={confirm} onChange={e=>setAmount(e.target.value)}/><p className="fine-print">MYR 1.00–1,000,000,000.00 · Maximum two decimal places.</p>{confirm?<p className="validation" role="alert">Confirm reset to MYR {money(value)}? All positions, pending orders and trade history for this account will be cleared.</p>:<p className="fine-print">Applying a new starting balance resets this account. This is virtual capital, not a deposit.</p>}<div className="modal-actions"><button type="button" onClick={()=>confirm?setConfirm(false):onDone()}>{confirm?'Back':'Cancel'}</button><button type="submit" disabled={!valid} className={confirm?'danger':''}>{confirm?'Confirm capital & reset':'Review change'}</button></div></form>;
}
