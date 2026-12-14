import bankingContact from './banking-contact';
import sessionSecurity from './session-security';
import passwordRecovery from './password-recovery';
import rfpStrategy from './rfp-strategy';
import streamHatchet from './stream-hatchet';
import accessToJustice from './access-to-justice';
import oncue from './oncue';
import type { CaseStudy } from '../types';

export const cases: CaseStudy[] = [
  bankingContact,
  sessionSecurity,
  passwordRecovery,
  rfpStrategy,
  streamHatchet,
  accessToJustice,
  oncue,
].sort((a, b) => a.order - b.order);

/** Next case in the loop (featured and more work only). */
export function nextCase(slug: string) {
  const list = cases.filter((c) => c.group !== 'play');
  const i = list.findIndex((c) => c.slug === slug);
  return list[(i + 1) % list.length];
}
