import { describe, expect, it } from 'vitest';
import { calculateFee, formatCurrency } from '../src/lib/fees';

describe('illustrative brokerage calculation', () => {
  it('applies the MY minimum and percentage in cents', () => {
    expect(calculateFee('MY', '2000').brokerageCents).toBe(500);
    expect(calculateFee('MY', '6250').brokerageCents).toBe(500);
    expect(calculateFee('MY', '10000').brokerageCents).toBe(800);
  });
  it('applies the US rule without currency conversion', () => {
    expect(calculateFee('US', '500')).toMatchObject({ currency: 'USD', brokerageCents: 100, isAllIn: false });
    expect(calculateFee('US', '10000').brokerageCents).toBe(1000);
  });
  it('rounds percentage fees half-up to the nearest cent', () => {
    expect(calculateFee('US', '1005').brokerageCents).toBe(101);
    expect(calculateFee('US', '1004.99').brokerageCents).toBe(100);
    expect(calculateFee('MY', '10006.25').brokerageCents).toBe(801);
  });
  it('accepts decimal cents and the documented maximum', () => {
    expect(calculateFee('MY', ' 0002000.50 ').notionalCents).toBe(200050);
    expect(calculateFee('MY', '0.01').brokerageCents).toBe(500);
    expect(calculateFee('US', '1000000000').brokerageCents).toBe(100000000);
  });
  it.each(['', ' ', '0', '0.00', '-1', '+5', 'abc', 'NaN', 'Infinity', '1e4', '1,000', '12.345', '1000000000.01', '99999999999999999999999'])('rejects invalid or excessive input: %s', (input) => {
    expect(() => calculateFee('MY', input)).toThrow();
  });
  it('does not silently use a rule for an unsupported market', () => {
    expect(() => calculateFee('HK' as 'MY', '2000')).toThrow('supported market');
  });
  it('formats the native currency to two places', () => {
    expect(formatCurrency(500, 'MYR')).toMatch(/MYR\s*5\.00/);
    expect(formatCurrency(100, 'USD')).toMatch(/USD\s*1\.00/);
  });
});
