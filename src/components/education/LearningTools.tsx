'use client';

import { useState } from 'react';
import styles from './LearningTools.module.css';

const glossary = [
  ['Stock / share', 'A unit of ownership in a company. Its price and any dividends are uncertain.'],
  ['ETF', 'An exchange-traded fund: a listed investment vehicle that can track an index or other underlying assets. Its holdings and risks vary.'],
  ['Brokerage fee', 'A charge by a broker for arranging a trade. A rate, minimum charge and other costs may all matter.'],
  ['Diversification', 'Spreading investments across different exposures to reduce concentration. It cannot prevent every loss.'],
  ['Volatility', 'The extent to which prices move up and down. Large movements can make short-term outcomes difficult to predict.'],
  ['Liquidity', 'How readily an investment can be bought or sold without materially affecting its price.'],
  ['Bid–ask spread', 'The gap between the price buyers offer and the price sellers ask. It is a trading cost to consider.'],
  ['Currency risk', 'The possibility that exchange-rate changes affect an overseas investment’s value in your home currency.'],
  ['Candlestick', 'A chart mark summarising an interval’s open, high, low and close prices. It is historical information, not a promise.'],
  ['e-KYC', 'Electronic know-your-customer: a real provider’s digital process for checking customer identity and eligibility. This site only explains it.'],
  ['MFA', 'Multi-factor authentication: using more than one verification factor for account access. Never disclose your one-time passcode.'],
  ['Margin', 'Borrowed money used for investing. It adds repayment obligations and can magnify losses. This fictional platform is cash-only.'],
];

const questions = [
  { question: 'A chart shows a strong price rise. What does that tell you?', options: ['The investment will keep rising.', 'Prices rose during the displayed period; future results remain uncertain.', 'The security is suitable for every investor.'], correct: 1, explanation: 'A chart describes past observations. It does not guarantee a future return or establish suitability.' },
  { question: 'The calculator shows RM5 brokerage. Is that the complete cost?', options: ['Yes, every other cost is included.', 'Yes, if the trade is small.', 'No. Other market, tax or FX costs may apply.'], correct: 2, explanation: 'Our estimator calculates fictional brokerage only. Read the exclusions and a real provider’s full schedule.' },
  { question: 'Someone promises guaranteed profits and asks for an urgent transfer. What is the safer first step?', options: ['Pause and independently check the entity and its official contact details.', 'Transfer a small amount to test it.', 'Trust a screenshot of a licence.'], correct: 0, explanation: 'Urgency and guaranteed profits are warning signs. Use the SC Investment Checker and verify independently.' },
];

export function LearningTools() {
  const [query, setQuery] = useState('');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const filtered = glossary.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(query.trim().toLowerCase()));
  const answered = Object.keys(answers).length;
  const correctCount = questions.filter((question, index) => answers[index] === question.correct).length;

  return <>
    <section className="section" aria-labelledby="glossary-title" id="glossary">
      <div className="section-head"><div><span className="eyebrow">PLAIN ENGLISH, PLEASE</span><h2 id="glossary-title">Your investing glossary.</h2></div><div className={styles.search}><label htmlFor="glossary-search">Find a term</label><input id="glossary-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try volatility or ETF" /></div></div>
      <p className="muted" role="status">{filtered.length} {filtered.length === 1 ? 'term' : 'terms'}{query.trim() ? ` matching “${query.trim()}”` : ' to explore'}.</p>
      <dl className={styles.glossary}>{filtered.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
      {filtered.length === 0 && <div className="callout"><h3>No matching terms.</h3><p>Try a broader word or clear your search.</p><button type="button" className="button button-secondary" onClick={() => setQuery('')}>Clear search</button></div>}
    </section>
    <section className="section" aria-labelledby="quiz-title" id="quiz"><span className="eyebrow">A QUICK KNOWLEDGE CHECK</span><h2 id="quiz-title">Three questions. Better habits.</h2><p className="muted">Choose an answer for immediate feedback. This is a learning exercise, not a suitability assessment.</p>
      <div className={styles.quiz}>{questions.map((question, index) => <fieldset key={question.question}><legend><span className="eyebrow">QUESTION {index + 1} / 3</span><span>{question.question}</span></legend><div className={styles.options}>{question.options.map((option, optionIndex) => <label key={option} className={answers[index] === optionIndex ? styles.selected : undefined}><input type="radio" name={`question-${index}`} checked={answers[index] === optionIndex} onChange={() => setAnswers((previous) => ({ ...previous, [index]: optionIndex }))} /><span>{option}</span></label>)}</div>{answers[index] !== undefined && <p className={styles.feedback} role="status"><strong>{answers[index] === question.correct ? 'Correct.' : 'Take another look.'}</strong> {question.explanation}</p>}</fieldset>)}</div>
      <div className={styles.result} aria-live="polite"><p>{answered === questions.length ? `You answered all three questions. ${correctCount} of 3 correct.` : `${answered} of 3 questions answered.`}</p>{answered > 0 && <button className="button button-secondary" type="button" onClick={() => setAnswers({})}>Reset quiz</button>}</div>
    </section>
  </>;
}
