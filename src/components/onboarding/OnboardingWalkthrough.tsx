'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, FileCheck2, Fingerprint, Info, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import styles from './OnboardingWalkthrough.module.css';

const steps = [
  { title: 'Understand account eligibility', label: 'Eligibility', Icon: UserRound, description: 'Before an account application, understand who a broker can serve and which products the account supports.', purpose: 'A real broker checks eligibility against its own criteria and the applicable rules. Requirements can vary by country, residency, age and account type.', points: ['Read the broker’s eligibility rules and full fee schedule.', 'Check the real provider through the SC Investment Checker.', 'Consider whether you can afford the risks and possible loss.'], safety: 'No eligibility check happens here. No account is opened and no personal information is requested.' },
  { title: 'Learn what personal details real brokers request', label: 'Personal details', Icon: FileCheck2, description: 'Know why an actual broker may ask for contact, identity and financial information.', purpose: 'Customer identification helps a real provider understand who is applying. Read the privacy notice and understand why each item is necessary before sharing it.', points: ['Use the provider’s verified official website or app.', 'Understand the purpose of collection and how to contact the provider.', 'Never send identity documents through unsolicited chat messages.'], safety: 'This walkthrough explains personal details without collecting names, NRIC numbers, addresses, passwords or bank details.' },
  { title: 'Understand document and identity verification', label: 'Identity checks', Icon: Fingerprint, description: 'Real electronic know-your-customer processes may check identity documents and a facial or liveness capture.', purpose: 'Verification may help a real provider assess whether the applicant matches the identity presented. A check is not proof that an investment is suitable or safe.', points: ['Read the real provider’s document and image requirements.', 'Check camera or upload permissions and its privacy notice.', 'Be alert to identity theft and requests from impersonators.'], safety: 'There is no camera access, document upload, biometric collection or identity verification on Quants.' },
  { title: 'Learn about suitability and risk disclosures', label: 'Risks & terms', Icon: ShieldCheck, description: 'Understanding the product is as important as understanding the application.', purpose: 'A broker may ask about knowledge, financial circumstances or objectives. Read the relevant terms and risk disclosures and ask the real provider about anything unclear.', points: ['Understand volatility, liquidity and currency risk.', 'Read the full fee schedule and product disclosures.', 'Do not treat a questionnaire or an account approval as investment advice.'], safety: 'There is no personal suitability assessment here. The fictional concept is cash-only and does not offer margin or borrowing.' },
  { title: 'Understand account review and approval', label: 'Review', Icon: CheckCircle2, description: 'An actual provider reviews an application and communicates the outcome through its official channels.', purpose: 'Review may take time and further information may be needed. Do not assume that completing steps guarantees approval, returns or investor protection.', points: ['Verify messages using the provider’s official contact details.', 'Use strong, unique passwords and MFA on real accounts.', 'Never share a one-time password or transfer money to an impersonator.'], safety: 'Finishing this educational walkthrough does not verify an identity, approve an application or create an account.' },
];

export function OnboardingWalkthrough() {
  const [index, setIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const step = steps[index];
  const Icon = step.Icon;
  function move(next: number) {
    setIndex(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function finish() {
    setComplete(true);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return <section className={styles.walkthrough} aria-label="Educational onboarding walkthrough">
    <div className={styles.sidebar}>
      <p className="eyebrow">HOW ONBOARDING WORKS</p>
      <h2>A little preparation.<br />A clearer beginning.</h2>
      <p>Five steps to understand the process. Zero personal information needed.</p>
      <ol className={styles.steps} aria-label="Walkthrough progress">{steps.map((item, position) => <li key={item.label} className={position === index && !complete ? styles.current : position < index || complete ? styles.visited : ''} aria-current={position === index && !complete ? 'step' : undefined}><span className={styles.stepNumber}>{position < index || complete ? <Check size={15} aria-hidden="true" /> : `0${position + 1}`}</span><span>{item.label}</span></li>)}</ol>
      <div className={styles.privacy}><LockKeyhole size={18} aria-hidden="true" /><p>No uploads. No camera.<br />No identity data collected.</p></div>
    </div>
    <div className={styles.content}>
      {complete ? <div className={styles.completed}>
        <span className={styles.completeIcon}><CheckCircle2 size={36} aria-hidden="true" /></span>
        <p className="eyebrow">WALKTHROUGH COMPLETE</p>
        <h2 ref={heading} tabIndex={-1}>Demo completed — no real account was created.</h2>
        <p>You have explored how an actual broker might explain onboarding. Quants has not collected personal information, verified your identity or approved an account.</p>
        <div className={styles.completionActions}><Link className="button" href="/safety">Explore investor safety <ArrowRight size={17} aria-hidden="true" /></Link><button className="button button-secondary" type="button" onClick={() => { setComplete(false); move(0); }}>Restart walkthrough</button></div>
      </div> : <>
        <div className={styles.topline}><span className={styles.stepIcon}><Icon size={24} aria-hidden="true" /></span><span>STEP {index + 1} OF {steps.length}</span></div>
        <h2 ref={heading} tabIndex={-1}>{step.title}</h2>
        <p className={styles.description}>{step.description}</p>
        <div className={styles.purpose}><h3>Why this step exists</h3><p>{step.purpose}</p></div>
        <h3>What to keep in mind</h3>
        <ul className={styles.points}>{step.points.map(point => <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>)}</ul>
        <div className={styles.safety}><Info size={18} aria-hidden="true" /><p>{step.safety}</p></div>
        <div className={styles.controls}><button className="button button-secondary" type="button" disabled={index === 0} onClick={() => move(index - 1)}><ArrowLeft size={17} aria-hidden="true" /> Previous step</button>{index === steps.length - 1 ? <button className="button" type="button" onClick={finish}>Finish walkthrough <Check size={17} aria-hidden="true" /></button> : <button className="button" type="button" onClick={() => move(index + 1)}>Next step <ArrowRight size={17} aria-hidden="true" /></button>}</div>
      </>}
    </div>
  </section>;
}
