import {createMoversService} from './services/moversService.js';
import express from 'express';
import NodeCache from 'node-cache';
import YahooFinance from 'yahoo-finance2';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { createBursaService, createQuoteService, DataError, tickers, TIMEFRAMES } from './services/bursaService.js';

const root = fileURLToPath(new URL('../', import.meta.url));
export function createApp({ service, quoteService, serveSite = true, serverless = false } = {}) {
  quoteService ||= createQuoteService({ client: new YahooFinance() });
  // The server owns its bounded in-memory cache; fetching and sanitization stay in the service.
  service ||= createBursaService({ cache: new NodeCache({ stdTTL: 300, checkperiod: serverless ? 0 : 60, maxKeys: 1500, useClones: false }) });
  const moversService=createMoversService({quoteService});
  const app = express();
  app.disable('x-powered-by');
  if(serverless) app.set('trust proxy',1);
  const origins = new Set((process.env.CORS_ORIGINS || 'http://127.0.0.1:3000,http://localhost:3000,http://127.0.0.1:5173,http://localhost:5173').split(',').map(value => value.trim()));
  for(const host of [process.env.VERCEL_URL,process.env.VERCEL_PROJECT_PRODUCTION_URL]){if(host)origins.add(`https://${host}`);}
  app.use('/api', helmet({ contentSecurityPolicy: false }), cors({ origin(origin, callback) { callback(null, !origin || origins.has(origin)); }, methods: ['GET'], credentials: false }));
  app.use('/api', (req, res, next) => {
    if (req.headers.origin && !origins.has(req.headers.origin)) return res.status(403).json({ error: { code: 'ORIGIN_DENIED', message: 'This origin is not allowed.' } });
    res.set('Cache-Control', 'no-store'); next();
  });
  app.use('/api/myx', rateLimit({ windowMs: 60000, limit: 120, standardHeaders: 'draft-8', legacyHeaders: false, handler: (_req, res) => res.status(429).json({ error: { code: 'RATE_LIMIT', message: 'Too many requests. Please wait a minute.' } }) }));
  app.use('/api/quotes', rateLimit({ windowMs: 60000, limit: 60, standardHeaders: 'draft-8', legacyHeaders: false }));
  app.get('/api/quotes', async (req, res, next) => {
    try { res.json(await quoteService.getQuotes(req.query.symbols)); } catch (error) { next(error); }
  });
  app.get('/api/myx/movers',async (_req,res,next)=>{try{res.json(await moversService.getMovers());}catch(error){next(error);}});
  app.get('/api/health' , (_req, res) => res.json({ status: 'ok', directoryEntries: tickers.length }));
  app.get('/api/myx/tickers', (req, res) => {
    res.set('Cache-Control','public, max-age=300');
    const q = String(req.query.q || '').slice(0, 100).toUpperCase();
    const filtered = tickers.filter(t => `${t.code} ${t.apiTicker} ${t.symbol} ${t.name} ${t.sector}`.toUpperCase().includes(q));
    res.json({ tickers: filtered, total: filtered.length, timeframes: Object.keys(TIMEFRAMES), directory: { source: 'Score Your Stock', url: 'https://scoreyourstock.com/data', license: 'CC BY 4.0', importedAt: '2026-11-15', notice: 'Community directory snapshot; verify current listings. Data availability varies by ticker.' } });
  });
  app.get('/api/myx/chart', async (req, res, next) => {
    try {
      const payload = await service.getChart(req.query.ticker, req.query.timeframe || '6M');
      res.set('X-Cache', payload.cache).json(payload);
    } catch (error) { next(error); }
  });
  app.use('/api', (_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Unknown API endpoint.' } }));
  // Vite build and existing Next static export share one origin with the proxy.
  app.use('/myx-chart', helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"], connectSrc: ["'self'"], imgSrc: ["'self'", 'data:'], frameAncestors: ["'self'"] } } }), express.static(resolve(root, 'frontend/dist'), { index: 'index.html',setHeaders(res,path){if(/[\\/]assets[\\/].+[-][A-Za-z0-9_-]{8}\.(?:js|css)$/.test(path))res.set('Cache-Control','public, max-age=31536000, immutable');} }));
  if (serveSite && existsSync(resolve(root, 'out'))) app.use(express.static(resolve(root, 'out'), { extensions: ['html'], index: 'index.html',setHeaders(res,path){if(path.includes('_next')&&path.includes('static'))res.set('Cache-Control','public, max-age=31536000, immutable');} }));
  app.use((error, _req, res, _next) => {
    const known = error instanceof DataError;
    if (!known) console.error('Chart service error:', error.message);
    if (known && error.retryAfter) res.set('Retry-After', String(error.retryAfter));
    res.status(known ? error.status : 500).json({ error: { code: known ? error.code : 'INTERNAL_ERROR', message: known ? error.message : 'Unexpected server error.' } });
  });
  return { app, service, quoteService };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { app, service, quoteService } = createApp({ serveSite: process.env.SERVE_SITE !== 'false' });
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, process.env.HOST || '127.0.0.1', () => console.log(`Quants + MYX proxy: http://127.0.0.1:${port}`));
  server.requestTimeout = 20000; server.headersTimeout = 25000;
  for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => server.close(() => { service.close(); quoteService.close(); process.exit(0); }));
}
