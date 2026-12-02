export const PERSONAS = { retail: { name: 'Quant Retail', initial: 10000000 }, desk: { name: 'Institutional Desk', initial: 100000000 } };
export const cents = value => Math.round(value * 100);
export const fees = (gross, enabled = true) => enabled ? Math.max(800, Math.round(gross * 0.0008)) + Math.round(gross * 0.0003) : 0;
export function freshAccount(id, initialCapital = PERSONAS[id].initial) {
  if (!Number.isSafeInteger(initialCapital) || initialCapital < 100 || initialCapital > 100000000000) throw Error('Initial capital must be MYR 1.00 to MYR 1,000,000,000.00.');
  return {initialCapital, cash: initialCapital, positions: {}, orders: [], ledger: []};
}
export const freshState = () => ({ version: 1, active: 'retail', accounts: { retail: freshAccount('retail'), desk: freshAccount('desk') } });
export function available(account, exclude) {
  const reserved = account.orders.filter(o => o.status === 'PENDING' && o.side === 'BUY' && o.id !== exclude).reduce((sum,o) => sum + cents(o.limitPrice * o.shares) + fees(cents(o.limitPrice * o.shares),o.fees),0);
  return account.cash - reserved;
}
export function sellable(account, ticker, exclude) {
  return (account.positions[ticker]?.totalShares || 0) - account.orders.filter(o => o.status === 'PENDING' && o.side === 'SELL' && o.ticker === ticker && o.id !== exclude).reduce((sum,o) => sum + o.shares,0);
}
export function validate(account, order, price, exclude) {
  if (!/^\d{4,5}[A-Z]{0,2}\.KL$/.test(order.ticker)) throw Error('Select a valid Bursa .KL ticker.');
  if (!['BUY','SELL'].includes(order.side) || !['MARKET','LIMIT'].includes(order.type)) throw Error('Invalid order type.');
  if (!Number.isSafeInteger(order.shares) || order.shares <= 0 || order.shares % 100 || order.shares > 100000000) throw Error('Use whole board lots: 100 shares per lot.');
  if (!Number.isFinite(price) || price <= 0 || price > 1000000) throw Error('A valid, recently fetched market price is required.');
  const gross = cents(price * order.shares), fee = fees(gross,order.fees);
  if (!Number.isSafeInteger(gross) || !Number.isSafeInteger(fee)) throw Error('Trade value exceeds the supported range.');
  if (order.side === 'BUY' && gross + fee > available(account,exclude)) throw Error('Insufficient buying power, including pending buy reservations and fees.');
  if (order.side === 'SELL' && order.shares > sellable(account,order.ticker,exclude)) throw Error('Insufficient shares. Pending sell orders reserve held shares; short selling is disabled.');
  if (order.side === 'SELL' && available(account,exclude) + gross - fee < 0) throw Error('Sale proceeds and cash cannot cover the estimated fees.');
  return { gross, fee };
}
export function fill(account, order, price, simulated = false) {
  const { gross, fee } = validate(account,order,price,order.id);
  const positions = { ...account.positions }, held = positions[order.ticker];
  let realizedPnL = 0;
  if (order.side === 'BUY') {
    const totalShares = (held?.totalShares || 0) + order.shares;
    positions[order.ticker] = { ticker: order.ticker, totalShares, avgEntryPrice: ((held?.avgEntryPrice || 0) * (held?.totalShares || 0) + price * order.shares) / totalShares };
  } else {
    realizedPnL = cents((price - held.avgEntryPrice) * order.shares) - fee;
    if (held.totalShares === order.shares) delete positions[order.ticker];
    else positions[order.ticker] = { ...held, totalShares: held.totalShares - order.shares };
  }
  const trade = { ...order, status: 'FILLED', price, gross, fee, realizedPnL, simulated, filledAt: Date.now() };
  return { ...account, cash: account.cash + (order.side === 'BUY' ? -gross - fee : gross - fee), positions, orders: account.orders.some(o => o.id === order.id) ? account.orders.map(o => o.id === order.id ? trade : o) : [...account.orders,trade], ledger: [...account.ledger,{ ...trade, cashAfter: account.cash + (order.side === 'BUY' ? -gross - fee : gross - fee) }] };
}
export function place(account, order, quote) {
  if (account.orders.some(o => o.id === order.id)) throw Error('This order was already submitted.');
  if (!usable(quote)) throw Error('Market quote unavailable or stale. Refresh quotes before trading.');
  if (order.type === 'LIMIT' && (!Number.isFinite(order.limitPrice) || order.limitPrice <= 0)) throw Error('Enter a positive limit price.');
  const crosses=order.type === 'MARKET' || (order.side === 'BUY' ? quote.price <= order.limitPrice : quote.price >= order.limitPrice);
  validate(account,order,crosses ? quote.price : order.limitPrice);
  if (crosses) return fill(account,order,quote.price,quote.simulated);
  return { ...account, orders: [...account.orders,{ ...order,status:'PENDING' }] };
}
export const usable = quote => Number.isFinite(quote?.price) && quote.price > 0 && Number.isFinite(quote?.fetchedAt) && Date.now() - quote.fetchedAt < 35000;
export function processPrices(account, prices) {
  let next = account;
  for (const order of account.orders) {
    const q = prices[order.ticker];
    if (order.status !== 'PENDING' || !usable(q) || !(order.side === 'BUY' ? q.price <= order.limitPrice : q.price >= order.limitPrice)) continue;
    try { next = fill(next,order,q.price,q.simulated); }
    catch (error) { next = { ...next,orders:next.orders.map(o => o.id === order.id ? {...o,status:'REJECTED',reason:error.message} : o) }; }
  }
  return next;
}
export function restore(raw) {
  try {
    const state = JSON.parse(raw);
    if (state.version !== 1 || !Object.hasOwn(PERSONAS,state.active)) return freshState();
    for (const id of Object.keys(PERSONAS)) {
      const a = state.accounts[id];
      if (!a || !Number.isSafeInteger(a.cash) || a.cash < 0 || !Array.isArray(a.orders) || !Array.isArray(a.ledger) || !a.positions || typeof a.positions !== 'object') return freshState();
      if (a.initialCapital === undefined) a.initialCapital = PERSONAS[id].initial;
      if (!Number.isSafeInteger(a.initialCapital) || a.initialCapital < 100 || a.initialCapital > 100000000000) return freshState();
      for (const [ticker,p] of Object.entries(a.positions)) if (!/^\d{4,5}[A-Z]{0,2}\.KL$/.test(ticker) || p.ticker !== ticker || !Number.isSafeInteger(p.totalShares) || p.totalShares <= 0 || p.totalShares % 100 || !Number.isFinite(p.avgEntryPrice) || p.avgEntryPrice <= 0) return freshState();
      if (a.orders.some(o => !o.id || !['BUY','SELL'].includes(o.side) || !['MARKET','LIMIT'].includes(o.type) || !['FILLED','PENDING','CANCELLED','REJECTED'].includes(o.status) || !/^\d{4,5}[A-Z]{0,2}\.KL$/.test(o.ticker) || !Number.isSafeInteger(o.shares) || o.shares <= 0 || o.shares % 100 || (o.type === 'LIMIT' && (!Number.isFinite(o.limitPrice) || o.limitPrice <= 0)))) return freshState();
    }
    return state;
  } catch { return freshState(); }
}
