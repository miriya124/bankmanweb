import {tickers,DataError} from './bursaService.js';
const session=ms=>new Date(ms+8*3600000).toISOString().slice(0,10);
export function rankMovers(quotes,directory=tickers){
 const known=new Map(directory.map(t=>[t.apiTicker,t]));
 const valid=Object.values(quotes).filter(q=>known.has(q.symbol)&&q.simulated!==true&&Number.isFinite(q.price)&&q.price>0&&Number.isFinite(q.prevClose)&&q.prevClose>0&&Number.isFinite(q.changePercent)&&Number.isFinite(q.updatedAt)&&q.updatedAt>0&&q.volume>0);
 const sessionDate=valid.length?session(Math.max(...valid.map(q=>q.updatedAt))):null;
 const current=valid.filter(q=>session(q.updatedAt)===sessionDate).map(q=>({...q,name:known.get(q.symbol).name,ticker:known.get(q.symbol).symbol}));
 const tie=(a,b)=>a.symbol.localeCompare(b.symbol);
 return {gainers:current.filter(q=>q.changePercent>0).sort((a,b)=>b.changePercent-a.changePercent||tie(a,b)).slice(0,5),losers:current.filter(q=>q.changePercent<0).sort((a,b)=>a.changePercent-b.changePercent||tie(a,b)).slice(0,5),sessionDate,eligible:current.length,quotesAvailable:valid.length};
}
export function createMoversService({quoteService,directory=tickers,now=Date.now}){
 let snapshot=null,expires=0,pending=null;
 async function getMovers(){
  if(snapshot&&now()<expires)return snapshot;
  if(pending)return pending;
  pending=(async()=>{const quotes={};let scanned=0,issue=null;
   for(let i=0;i<directory.length;i+=50){const batch=directory.slice(i,i+50);try{Object.assign(quotes,await quoteService.getQuotes(batch.map(t=>t.apiTicker).join(',')));scanned+=batch.length;}catch{issue='Provider scan incomplete; rankings cover only available quotes.';break;}}
   const ranked=rankMovers(quotes,directory);
   if(!ranked.quotesAvailable)throw new DataError('Market movers unavailable. No example prices were substituted.',503,'MOVERS_UNAVAILABLE');
   snapshot={...ranked,scanned,directorySize:directory.length,partial:scanned<directory.length||ranked.eligible<directory.length,notice:issue||'Ranked by provider daily percentage change, among available traded quotes in the latest returned session. Coverage is not a certified complete Bursa ranking.',fetchedAt:now(),refreshSeconds:300,source:'Yahoo Finance',simulated:false};expires=now()+300000;return snapshot;
  })();try{return await pending;}finally{pending=null;}
 }
 return {getMovers};
}
