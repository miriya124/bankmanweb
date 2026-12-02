import test from 'node:test';
import assert from 'node:assert/strict';
import { createBursaService, resolveTicker, sanitizeOHLCV } from '../services/bursaService.js';
import { createApp } from '../server.js';
const base = 1704067200;
const data = { meta: { symbol: '1155.KL', currency: 'MYR', gmtoffset: 28800 }, timestamp: [base + 86400, base, base + 300, base + 172800, base + 259200], indicators: { quote: [{ open: [2, 1, 1.1, null, 3], high: [3, 2, 2, 4, 2], low: [1, 0.5, 0.5, 1, 1], close: [2.5, 1.5, 1.7, 3, 3], volume: [100, 20, 25, 10, -1] }] } };
test('sorts/deduplicates exchange sessions, drops null and impossible OHLC', () => {
  const bars = sanitizeOHLCV(data);
  assert.equal(bars.length, 2); assert.ok(bars[0].time < bars[1].time); assert.equal(bars[0].close, 1.7); assert.equal(bars[0].volume, 25);
});
test('does not coerce missing/NaN prices or fabricate missing volume', () => {
  const input = structuredClone(data); input.indicators.quote[0].volume[0] = null;
  assert.equal(sanitizeOHLCV(input)[1].volume, null);
  input.indicators.quote[0].open.fill(NaN); assert.deepEqual(sanitizeOHLCV(input), []);
});
test('resolves exact stock codes, names/symbols and safe new numeric tickers', () => {
  assert.equal(resolveTicker('MAYBANK').apiTicker, '1155.KL'); assert.equal(resolveTicker('MRDIY').apiTicker, '5296.KL'); assert.equal(resolveTicker('1295.KL').symbol, 'PBBANK');
  assert.equal(resolveTicker('0000.KL').unverified, true);
  for (const input of ['AAPL', 'https://example.com', '../1155', null, ['1155.KL']]) assert.throws(() => resolveTicker(input), /Bursa/);
});
test('coalesces same-key requests, caches successes, never caches provider failures', async () => {
  let calls = 0;
  const service = createBursaService({ fetcher: async () => { calls++; await new Promise(r => setTimeout(r, 20)); return new Response(JSON.stringify({ chart: { result: [data] } })); } });
  try { await Promise.all([service.getChart('MAYBANK'), service.getChart('1155.KL')]); assert.equal(calls, 1); assert.equal((await service.getChart('1155.KL')).cache, 'HIT'); } finally { service.close(); }
});
test('respects upstream rate limits and reports missing data without fixtures', async () => {
  let calls = 0;
  const service = createBursaService({ fetcher: async () => { calls++; return new Response('', { status: 429, headers: { 'Retry-After': '120' } }); } });
  try { await assert.rejects(service.getChart('MAYBANK'), e => e.retryAfter === 120); await assert.rejects(service.getChart('MRDIY'), e => e.code === 'UPSTREAM_RATE_LIMIT'); assert.equal(calls, 1); } finally { service.close(); }
  const empty = createBursaService({ fetcher: async () => new Response(JSON.stringify({ chart: { result: [{ ...data, timestamp: [] }] } })) });
  try { await assert.rejects(empty.getChart('MAYBANK'), e => e.code === 'NO_DATA'); } finally { empty.close(); }
});
test('HTTP API enforces CORS and rejects invalid timeframe; GET directory matches codes', async () => {
  const { app, service } = createApp({ serveSite: false });
  const server = app.listen(0, '127.0.0.1'); await new Promise(r => server.once('listening', r));
  const url = `http://127.0.0.1:${server.address().port}`;
  try {
    const directory = await (await fetch(url + '/api/myx/tickers?q=5296')).json(); assert.equal(directory.tickers[0].symbol, 'MRDIY');
    const bad = await fetch(url + '/api/myx/chart?ticker=1155.KL&timeframe=bad'); assert.equal(bad.status, 400);
    const cors = await fetch(url + '/api/myx/tickers', { headers: { Origin: 'https://untrusted.example' } }); assert.equal(cors.status, 403);
  } finally { await new Promise(r => server.close(r)); service.close(); }
});

test('failed requests are retriable and wrong-symbol responses are rejected', async () => {
  let calls = 0;
  const service = createBursaService({ fetcher: async () => { calls++; return calls === 1 ? new Response('', { status: 500 }) : new Response(JSON.stringify({ chart: { result: [data] } })); } });
  try { await assert.rejects(service.getChart('MAYBANK')); assert.equal((await service.getChart('MAYBANK')).bars.length, 2); assert.equal(calls, 2); } finally { service.close(); }
  const wrong = createBursaService({ fetcher: async () => new Response(JSON.stringify({ chart: { result: [{ ...data, meta: { ...data.meta, symbol: 'AAPL' } }] } })) });
  try { await assert.rejects(wrong.getChart('MAYBANK'), /unexpected symbol/); } finally { wrong.close(); }
});
