export type FeeMarket = 'MY' | 'US';
export type FeeCurrency = 'MYR' | 'USD';

export const MAX_TRADE_AMOUNT = 1_000_000_000;

export const FEE_RULES = {
  MY: { currency: 'MYR', label: 'Malaysia', rateBasisPoints: 8, ratePercent: 0.08, minimumCents: 500 },
  US: { currency: 'USD', label: 'United States', rateBasisPoints: 10, ratePercent: 0.1, minimumCents: 100 },
} as const;

export interface FeeEstimate {
  market: FeeMarket;
  currency: FeeCurrency;
  notionalCents: number;
  brokerageCents: number;
  platformFeeCents: 0;
  subtotalCents: number;
  isAllIn: false;
}

export function calculateFee(market: FeeMarket, amountInput: string): FeeEstimate {
  if (market !== 'MY' && market !== 'US') throw new Error('Choose a supported market.');
  if (typeof amountInput !== 'string' || !amountInput.trim()) throw new Error('Enter a trade value.');
  const amount = amountInput.trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(amount)) {
    throw new Error('Use a positive number with up to two decimal places, without commas or exponents.');
  }
  const [whole, fraction = ''] = amount.split('.');
  const notionalCents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  if (!Number.isSafeInteger(notionalCents) || notionalCents > MAX_TRADE_AMOUNT * 100) {
    throw new Error('Enter a trade value of 1,000,000,000 or less.');
  }
  if (notionalCents <= 0) throw new Error('Enter a trade value greater than zero.');
  const rule = FEE_RULES[market];
  // Integer cents and basis points keep rounding deterministic; half a cent rounds up.
  const brokerageCents = Math.max(rule.minimumCents, Math.floor((notionalCents * rule.rateBasisPoints + 5_000) / 10_000));
  return { market, currency: rule.currency, notionalCents, brokerageCents, platformFeeCents: 0, subtotalCents: brokerageCents, isAllIn: false };
}

export function formatCurrency(cents: number, currency: FeeCurrency): string {
  return new Intl.NumberFormat('en-MY', { style: 'currency', currency, currencyDisplay: 'code', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100);
}
