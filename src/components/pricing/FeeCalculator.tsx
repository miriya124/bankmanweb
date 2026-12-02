'use client';

import { useState } from 'react';
import { ArrowUpRight, Calculator, Info } from 'lucide-react';
import { calculateFee, FEE_RULES, formatCurrency, type FeeMarket } from '@/lib/fees';
import styles from './FeeCalculator.module.css';

export function FeeCalculator() {
  const [market, setMarket] = useState<FeeMarket>('MY');
  const [amount, setAmount] = useState('2000');
  let estimate;
  let error = '';
  try { estimate = calculateFee(market, amount); }
  catch (issue) { error = issue instanceof Error ? issue.message : 'Check your trade value.'; }
  const rule = FEE_RULES[market];

  return <section className={styles.calculator} aria-labelledby="calculator-title">
    <div className={styles.inputs}>
      <span className={styles.icon}><Calculator size={22} aria-hidden="true" /></span>
      <p className="eyebrow">THE NUMBERS, EXPLAINED</p>
      <h2 id="calculator-title">Know the brokerage.<br />Before the example.</h2>
      <p className="muted">Explore our fictional fee proposal. This is a brokerage-only estimate for one order, not an all-in transaction cost.</p>
      <label htmlFor="fee-market">Market</label>
      <select id="fee-market" value={market} onChange={event => setMarket(event.target.value as FeeMarket)}>
        <option value="MY">Malaysia · MYR</option>
        <option value="US">United States · USD</option>
      </select>
      <label htmlFor="trade-value">Trade value <span>({rule.currency})</span></label>
      <div className={styles.amountField}><span aria-hidden="true">{rule.currency}</span><input id="trade-value" type="text" inputMode="decimal" maxLength={24} value={amount} onChange={event => setAmount(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'fee-error fee-hint' : 'fee-hint'} autoComplete="off" /></div>
      <p id="fee-hint" className={styles.hint}>Up to two decimal places. Maximum 1 billion in the selected currency.</p>
      {error && <p id="fee-error" role="alert" className={styles.error}>{error}</p>}
    </div>
    <div className={styles.result} aria-live="polite" aria-atomic="true">
      <div className={styles.resultTop}><span>Proposed brokerage</span><span className={styles.badge}>ILLUSTRATIVE</span></div>
      <p className={styles.total} data-testid="brokerage-total">{estimate ? formatCurrency(estimate.brokerageCents, estimate.currency) : '—'}</p>
      <p className={styles.resultCaption}>Brokerage only · per order</p>
      <dl className={styles.breakdown}>
        <div><dt>Trade value</dt><dd>{estimate ? formatCurrency(estimate.notionalCents, estimate.currency) : '—'}</dd></div>
        <div><dt>Proposed rate</dt><dd>{rule.ratePercent.toFixed(2)}%</dd></div>
        <div><dt>Minimum brokerage</dt><dd>{formatCurrency(rule.minimumCents, rule.currency)}</dd></div>
        <div><dt>Proposed platform fee</dt><dd>{formatCurrency(0, rule.currency)}</dd></div>
        <div className={styles.subtotal}><dt>Brokerage subtotal</dt><dd>{estimate ? formatCurrency(estimate.subtotalCents, estimate.currency) : '—'}</dd></div>
      </dl>
      <p className={styles.formula}>Formula: max(trade value × {rule.ratePercent.toFixed(2)}%, {formatCurrency(rule.minimumCents, rule.currency)}), rounded to cents.</p>
      <div className={styles.exclusions}><Info size={17} aria-hidden="true" /><p>Excludes applicable exchange, clearing, regulatory charges, taxes and currency conversion costs. No FX conversion is performed.</p></div>
      <a className={styles.notesLink} href="#additional-charges">Understand the excluded costs <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  </section>;
}
