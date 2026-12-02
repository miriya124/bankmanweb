import bursaDirectory from '../../backend/data/myx_tickers.json';

export type MarketInstrument = {
  symbol: string;
  ticker: string;
  name: string;
  market: 'US' | 'MY';
  currency: 'USD' | 'MYR';
  kind: 'Stock' | 'ETF';
  exchange: string;
  widgetAvailable: boolean;
  description: string;
  sourceUrl: string;
  sector?: string;
  code?: string;
  apiTicker?: string;
};

// Symbols are allowlisted metadata, never a source of quotes or recommendations.
export const INSTRUMENTS: readonly MarketInstrument[] = [
  { symbol: 'NASDAQ:AAPL', ticker: 'AAPL', name: 'Apple Inc.', market: 'US', currency: 'USD', kind: 'Stock', exchange: 'NASDAQ', widgetAvailable: true, description: 'An example of a US-listed company share. A single company can move differently from the wider market.', sourceUrl: 'https://www.tradingview.com/symbols/NASDAQ-AAPL/' },
  { symbol: 'NASDAQ:MSFT', ticker: 'MSFT', name: 'Microsoft Corporation', market: 'US', currency: 'USD', kind: 'Stock', exchange: 'NASDAQ', widgetAvailable: true, description: 'An example of a US-listed company share. For Malaysian investors, exchange-rate movements also affect returns measured in MYR.', sourceUrl: 'https://www.tradingview.com/symbols/NASDAQ-MSFT/' },
  { symbol: 'NASDAQ:NVDA', ticker: 'NVDA', name: 'NVIDIA Corporation', market: 'US', currency: 'USD', kind: 'Stock', exchange: 'NASDAQ', widgetAvailable: true, description: 'An example of a US-listed company share. Recent price movements alone do not establish the future value of a business.', sourceUrl: 'https://www.tradingview.com/symbols/NASDAQ-NVDA/' },
  { symbol: 'NASDAQ:GOOGL', ticker: 'GOOGL', name: 'Alphabet Inc. Class A', market: 'US', currency: 'USD', kind: 'Stock', exchange: 'NASDAQ', widgetAvailable: true, description: 'An example of a US-listed company share. Company, sector and market risks can all affect its price.', sourceUrl: 'https://www.tradingview.com/symbols/NASDAQ-GOOGL/' },
  { symbol: 'AMEX:SPY', ticker: 'SPY', name: 'SPDR S&P 500 ETF Trust', market: 'US', currency: 'USD', kind: 'ETF', exchange: 'NYSE Arca', widgetAvailable: true, description: 'An exchange-traded fund that seeks to track the S&P 500 before expenses. A basket of securities still carries market risk.', sourceUrl: 'https://www.tradingview.com/symbols/AMEX-SPY/' },
  ...bursaDirectory.map((entry): MarketInstrument => ({
    symbol: `MYX:${entry.symbol}`, ticker: entry.symbol, name: entry.name,
    market: 'MY', currency: 'MYR', kind: 'Stock', exchange: 'Bursa Malaysia',
    widgetAvailable: false, sector: entry.sector, code: entry.code, apiTicker: entry.apiTicker,
    description: 'Directory snapshot imported 15 November 2026 from Score Your Stock (CC BY 4.0). Yahoo chart availability varies by security; this is not a live exchange listing register.',
    sourceUrl: `https://finance.yahoo.com/quote/${encodeURIComponent(entry.apiTicker)}/`,
  })),
];

export const DEFAULT_WATCHLIST = ['NASDAQ:AAPL', 'NASDAQ:MSFT', 'NASDAQ:NVDA', 'AMEX:SPY'];

const instrumentsBySymbol = new Map(INSTRUMENTS.map(item => [item.symbol, item]));

export function findInstrument(symbol: string): MarketInstrument | undefined {
  return instrumentsBySymbol.get(symbol);
}

export function sanitizeWatchlist(value: unknown): string[] {
  if (!Array.isArray(value)) return [...DEFAULT_WATCHLIST];
  return [...new Set(value.filter((symbol): symbol is string => typeof symbol === 'string' && Boolean(findInstrument(symbol))))];
}
