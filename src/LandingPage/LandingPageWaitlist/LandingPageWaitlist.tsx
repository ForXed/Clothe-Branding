import React, { useState } from 'react';
import styles from './LandingPageWaitlist.module.css';
import { joinWaitlist } from '../../services/waitlistService';
import { ApiError } from '../../services/apiClient';
import type { WaitlistRole } from '../../types/waitlist';

const ROLE_OPTIONS: { value: WaitlistRole; label: string }[] = [
  { value: 'BUYER', label: 'I run a brand' },
  { value: 'MAKER', label: 'I make clothes' },
  { value: 'BOTH', label: 'Both, honestly' },
];

type Status = 'idle' | 'sending' | 'done';

/**
 * The funnel's front door. One field, one question, and an honest answer: joining the
 * list does not create an account and nobody is charged anything in the beta.
 */
const LandingPageWaitlist: React.FC = () => {
  const [email, setEmail] = useState('');
  const [roleInterest, setRoleInterest] = useState<WaitlistRole>('BUYER');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fieldError, setFieldError] = useState('');

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setFieldError('');
    setMessage('');

    try {
      const result = await joinWaitlist({ email, roleInterest, source: 'landing' });
      setStatus('done');
      setMessage(result.message);
    } catch (error) {
      setStatus('idle');
      if (error instanceof ApiError) {
        if (error.status === 429) {
          setMessage('That is a few too many tries from this connection. Give it a minute and try again.');
          return;
        }
        const detail = error.firstFieldError;
        if (detail) {
          setFieldError(detail);
          return;
        }
        setMessage(error.message);
        return;
      }
      setMessage('Something went wrong. Try again in a moment.');
    }
  };

  return (
    <section className={styles.section} id="waitlist">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Early access</p>
        <h2 className={styles.headline}>
          Get in <span className={styles.italic}>before</span> we open.
        </h2>
        <p className={styles.subtext}>
          Brutige is in beta with a small group of makers and brands. Leave an address and we
          will write to you when your side of the marketplace is ready — no account, no card,
          no noise in between.
        </p>

        {status === 'done' ? (
          <div className={styles.success} role="status">
            <p className={styles.successTitle}>You&rsquo;re on the list.</p>
            <p className={styles.successBody}>{message.replace(/^You are (already )?on the list\.?\s*/i, '')}</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="waitlist-email">
                Email address
              </label>
              <input
                id="waitlist-email"
                type="email"
                className={styles.input}
                placeholder="you@yourbrand.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
              {fieldError ? <p className={styles.error}>{fieldError}</p> : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="waitlist-role">
                Which side are you on?
              </label>
              <select
                id="waitlist-role"
                className={styles.select}
                value={roleInterest}
                onChange={(event) => setRoleInterest(event.target.value as WaitlistRole)}
              >
                {ROLE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className={styles.submit} disabled={status === 'sending'}>
              {status === 'sending' ? 'Adding you…' : 'Join the waitlist'}
            </button>

            {message ? <p className={styles.notice}>{message}</p> : null}
          </form>
        )}

        <p className={styles.fineprint}>
          We keep the address, what side you are on and where you joined from. Nothing else,
          and no mailing list you cannot leave.
        </p>
      </div>
    </section>
  );
};

export default LandingPageWaitlist;
