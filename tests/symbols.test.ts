import { describe, expect, it } from 'vitest';
import { DEFAULT_WATCHLIST, findInstrument, INSTRUMENTS, sanitizeWatchlist } from '../src/config/symbols';

describe('market metadata and browser-saved watchlists', () => {
  it('allows only known symbols without duplicating saved entries', () => {
    expect(sanitizeWatchlist(['NASDAQ:AAPL', 'NASDAQ:AAPL', 'NOT:REAL', null, 2, 'NASDAQ:MSFT'])).toEqual(['NASDAQ:AAPL', 'NASDAQ:MSFT']);
  });
  it('preserves an intentionally empty watchlist', () => {
    expect(sanitizeWatchlist([])).toEqual([]);
  });
  it.each([null, undefined, 'NASDAQ:AAPL', { symbol: 'NASDAQ:AAPL' }])('uses a new default array for malformed saved data', value => {
    const restored = sanitizeWatchlist(value);
    expect(restored).toEqual(DEFAULT_WATCHLIST);
    expect(restored).not.toBe(DEFAULT_WATCHLIST);
  });
  it('resolves every configured instrument and rejects untrusted symbols', () => {
    for (const instrument of INSTRUMENTS) expect(findInstrument(instrument.symbol)).toBe(instrument);
    expect(findInstrument('<script>')).toBeUndefined();
    expect(findInstrument('NASDAQ:NOTREAL')).toBeUndefined();
  });
  it('keeps verified Malaysian metadata separate from confirmed widget coverage', () => {
    expect(findInstrument('MYX:MAYBANK')).toMatchObject({ market: 'MY', currency: 'MYR', widgetAvailable: false });
  });
});
