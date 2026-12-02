import test from 'node:test';
import assert from 'node:assert/strict';
import { createQuoteService } from '../services/bursaService.js';
test('batch normalizes quotes, preserves provider timestamp and reuses 10-second cache', async () => {
 let calls = 0;
 const service = createQuoteService({client:{quote:async symbols => { calls++; return symbols.map(symbol=>({symbol,currency:'MYR',regularMarketPrice:10.52,regularMarketPreviousClose:10.4,regularMarketTime:new Date('2026-11-13T09:00:00Z'),bid:10.5,ask:10.52})); }}});
 try { const result=await service.getQuotes('1155.KL,5296.KL,1155.KL'); assert.equal(Object.keys(result).length,2); assert.equal(result['1155.KL'].price,10.52); assert.equal(result['1155.KL'].simulated,false); assert.equal(result['1155.KL'].updatedAt,Date.parse('2026-11-13T09:00:00Z')); await service.getQuotes('1155.KL'); assert.equal(calls,1); await assert.rejects(service.getQuotes('https://bad.example')); } finally {service.close();}
});
