import NodeCache from 'node-cache';
import { readFileSync } from 'node:fs';

export const tickers = JSON.parse(readFileSync(new URL('../data/myx_tickers.json', import.meta.url), 'utf8'));
const aliases = new Map(tickers.flatMap(t => [[t.code, t], [t.symbol.toUpperCase(), t], [t.apiTicker, t]]));
export const TIMEFRAMES = Object.freeze({ '1M': { range: '1mo', interval: '1d' }, '3M': { range: '3mo', interval: '1d' }, '6M': { range: '6mo', interval: '1d' }, '1Y': { range: '1y', interval: '1d' }, '5Y': { range: '5y', interval: '1wk' } });
export class DataError extends Error {
  constructor(message, status = 502, code = 'DATA_UNAVAILABLE', retryAfter) { super(message); this.status = status; this.code = code; this.retryAfter = retryAfter; }
}
export function resolveTicker(input) {
  if (typeof input !== 'string' || input.length > 32) throw new DataError('Enter a Bursa symbol or code, for example MAYBANK or 1155.KL.', 400, 'INVALID_TICKER');
  const value = input.trim().toUpperCase().replace(/^MYX:/, '');
  const known = aliases.get(value);
  if (known) return known;
  const apiTicker = /^\d{4,5}[A-Z]{0,2}$/.test(value) ? `${value}.KL` : value;
  if (!/^\d{4,5}[A-Z]{0,2}\.KL$/.test(apiTicker)) throw new DataError('Use a Bursa numeric Yahoo ticker ending in .KL.', 400, 'INVALID_TICKER');
  return { code: apiTicker.slice(0, -3), apiTicker, symbol: apiTicker, name: 'Ticker outside the bundled directory', unverified: true };
}

// Return only complete, internally consistent candles. Last valid observation wins per session.
export function sanitizeOHLCV(result, now = Date.now()) {
  const timestamps = result?.timestamp;
  const quote = result?.indicators?.quote?.[0];
  if (!Array.isArray(timestamps) || !quote) return [];
  const offset = Number.isFinite(result.meta?.gmtoffset) ? result.meta.gmtoffset : 28800;
  const sessions = new Map();
  timestamps.forEach((timestamp, index) => {
    if (!Number.isSafeInteger(timestamp) || timestamp <= 0 || timestamp * 1000 > now + 86400000) return;
    const values = ['open', 'high', 'low', 'close'].map(key => quote[key]?.[index]);
    if (!values.every(value => typeof value === 'number' && Number.isFinite(value) && value > 0)) return;
    const [open, high, low, close] = values;
    if (high < Math.max(open, close, low) || low > Math.min(open, close, high)) return;
    // Daily/weekly bars use a session date in exchange time, expressed as UTC midnight seconds.
    const day = new Date((timestamp + offset) * 1000).toISOString().slice(0, 10);
    const time = Date.parse(`${day}T00:00:00Z`) / 1000;
    const rawVolume = quote.volume?.[index];
    const volume = typeof rawVolume === 'number' && Number.isFinite(rawVolume) && rawVolume >= 0 ? rawVolume : null;
    sessions.set(time, { time, open, high, low, close, volume });
  });
  return [...sessions.values()].sort((a, b) => a.time - b.time);
}

export function createBursaService({ fetcher = fetch, now = Date.now, cache = new NodeCache({ stdTTL: 300, checkperiod: 60, maxKeys: 1500, useClones: false }) } = {}) {
  const pending = new Map();
  let blockedUntil = 0;
  const getChart = async (input, timeframe = '6M') => {
    const ticker = resolveTicker(input);
    if (!Object.hasOwn(TIMEFRAMES, timeframe)) throw new DataError('Unsupported timeframe.', 400, 'INVALID_TIMEFRAME');
    const key = `${ticker.apiTicker}:${timeframe}`;
    const cached = cache.get(key);
    if (cached) return { ...cached, cache: 'HIT' };
    if (now() < blockedUntil) throw new DataError('Yahoo is temporarily rate-limiting chart requests. Try again later.', 503, 'UPSTREAM_RATE_LIMIT', Math.ceil((blockedUntil - now()) / 1000));
    if (pending.has(key)) return pending.get(key);
    if (pending.size >= 8) throw new DataError('The chart service is busy. Try again shortly.', 503, 'SERVICE_BUSY', 5);
    const request = (async () => {
      const { range, interval } = TIMEFRAMES[timeframe];
      const url = new URL(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker.apiTicker)}`);
      url.search = new URLSearchParams({ range, interval, includePrePost: 'false', events: 'div,splits' }).toString();
      let response;
      try { response = await fetcher(url, { signal: AbortSignal.timeout(15000), headers: { Accept: 'application/json' } }); }
      catch { throw new DataError('The market-data provider could not be reached. Try again later.', 504, 'UPSTREAM_TIMEOUT'); }
      if (response.status === 429) {
        const header = response.headers.get('retry-after');
        const seconds = /^\d+$/.test(header ?? '') ? Number(header) : 60;
        blockedUntil = now() + Math.max(60, Math.min(seconds, 3600)) * 1000;
        throw new DataError('Yahoo is temporarily rate-limiting chart requests. Try again later.', 503, 'UPSTREAM_RATE_LIMIT', Math.ceil((blockedUntil - now()) / 1000));
      }
      if (response.status === 404) throw new DataError('Yahoo has no chart for this ticker. It may be new, renamed, delisted or unsupported.', 404, 'NO_DATA');
      if (!response.ok) throw new DataError('Yahoo could not provide chart data. Please try again later.');
      let body;
      try { body = await response.json(); } catch { throw new DataError('Yahoo returned an unreadable response.'); }
      const result = body?.chart?.result?.[0];
      if (!result || body.chart.error) throw new DataError('No chart history is available for this ticker.', 404, 'NO_DATA');
      if (result.meta?.symbol?.toUpperCase() !== ticker.apiTicker || result.meta?.currency !== 'MYR') throw new DataError('The provider returned an unexpected symbol or currency.');
      const bars = sanitizeOHLCV(result, now());
      if (!bars.length) throw new DataError('No valid price candles are available for this period.', 404, 'NO_DATA');
      const payload = { ticker, timeframe, interval, currency: 'MYR', timezone: result.meta.exchangeTimezoneName || 'Asia/Kuala_Lumpur', bars,
        source: 'Yahoo Finance (unofficial endpoint)', fetchedAt: new Date(now()).toISOString(), lastBarDate: new Date(bars.at(-1).time * 1000).toISOString().slice(0, 10),
        exchangeDelayMinutes: Number.isFinite(result.meta.exchangeDataDelayedBy) ? result.meta.exchangeDataDelayedBy : null,
        cache: 'MISS', notice: 'Historical provider data; not a real-time feed or execution price. Availability is not guaranteed.' };
      // A full cache must not turn a valid provider response into an error.
      try { cache.set(key, payload); } catch { /* response remains usable */ }
      return payload;
    })();
    pending.set(key, request);
    try { return await request; } finally { pending.delete(key); }
  };
  return { getChart, close: () => cache.close() };
}


export function createQuoteService({ client, cache = new NodeCache({ stdTTL: 10, checkperiod: 0, maxKeys: 2000 }), now = Date.now } = {}) {
  let queue = Promise.resolve();
  let cooldown = 0;
  const number = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
  async function getQuotes(input) {
    if (typeof input !== 'string' || input.length > 1500) throw new DataError('Provide comma-separated .KL symbols.', 400, 'INVALID_SYMBOLS');
    const symbols = [...new Set(input.split(',').map(value => resolveTicker(value).apiTicker))];
    if (!symbols.length || symbols.length > 50) throw new DataError('Request between 1 and 50 symbols.', 400, 'INVALID_SYMBOLS');
    const run = async () => {
      const missing = symbols.filter(symbol => !cache.has(symbol));
      if (missing.length) {
        if (now() < cooldown) throw new DataError('Quote provider is temporarily unavailable. Try again later.', 503, 'QUOTE_COOLDOWN', 60);
        let quotes;
        try { quotes = await client.quote(missing); }
        catch { cooldown = now() + 60000; throw new DataError('Yahoo batch quotes are unavailable. No simulated prices were substituted.', 503, 'QUOTES_UNAVAILABLE', 60); }
        for (const raw of Array.isArray(quotes) ? quotes : [quotes]) {
          if (!raw || !missing.includes(raw.symbol) || raw.currency !== 'MYR') continue;
          const price = number(raw.regularMarketPrice);
          if (price === null || price <= 0) continue;
          const prevClose = number(raw.regularMarketPreviousClose);
          const change = number(raw.regularMarketChange) ?? (prevClose !== null ? price - prevClose : null);
          const date = raw.regularMarketTime instanceof Date ? raw.regularMarketTime.getTime() : typeof raw.regularMarketTime === 'number' ? raw.regularMarketTime * 1000 : null;
          cache.set(raw.symbol, { symbol: raw.symbol, price, prevClose, change, changePercent: number(raw.regularMarketChangePercent) ?? (prevClose > 0 && change !== null ? change / prevClose * 100 : null), volume: number(raw.regularMarketVolume), bid: number(raw.bid), ask: number(raw.ask), updatedAt: date, fetchedAt: now(), marketState: raw.marketState || 'UNKNOWN', source: 'Yahoo Finance', simulated: false });
        }
      }
      return Object.fromEntries(symbols.map(symbol => [symbol, cache.get(symbol) || { symbol, price: null, error: 'QUOTE_UNAVAILABLE', simulated: false }]));
    };
    const task = queue.then(run, run); queue = task.catch(() => {}); return task;
  }
  return { getQuotes, close: () => cache.close() };
}
