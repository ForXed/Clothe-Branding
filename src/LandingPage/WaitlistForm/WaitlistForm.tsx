import React, { useState } from 'react';
import styles from './WaitlistForm.module.css';
import { joinWaitlist } from '../../services/waitlistService';
import { ApiError } from '../../services/apiClient';
import WaitlistSelect from './WaitlistSelect';
import type { WaitlistRole, WaitlistSource } from '../../types/waitlist';

const ROLE_OPTIONS: { value: WaitlistRole; label: string }[] = [
  { value: 'BUYER', label: 'I run a brand' },
  { value: 'MAKER', label: 'I make clothes' },
  { value: 'BOTH', label: 'Both, honestly' },
];

interface WaitlistFormProps {
  source: WaitlistSource;
  /** Fixed role, or the role select when undefined. */
  role?: WaitlistRole;
  /** "inline" is the compact single-line variant used inside other sections. */
  variant?: 'full' | 'inline';
  /** "light" for light backgrounds; the landing section is dark. */
  theme?: 'dark' | 'light';
  note?: string;
}

type Status = 'idle' | 'sending' | 'done';

/**
 * The funnel's one input. Both the landing hero section and the makers section mount this,
 * so there is a single place where "join the list" is spelled and a single place it can fail.
 */
const WaitlistForm: React.FC<WaitlistFormProps> = ({
  source,
  role,
  variant = 'full',
  theme = 'dark',
  note,
}) => {
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [roleInterest, setRoleInterest] = useState<WaitlistRole>(role ?? 'BUYER');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fieldError, setFieldError] = useState('');

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) {
      setFieldError('We need an address to write to.');
      return;
    }
    if (status === 'sending') return;

    setStatus('sending');
    setFieldError('');
    setMessage('');

    try {
      const trimmedWhatsapp = whatsapp.trim();
      const result = await joinWaitlist({
        email,
        roleInterest: role ?? roleInterest,
        source,
        note,
        ...(trimmedWhatsapp ? { whatsapp: trimmedWhatsapp } : {}),
      });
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

  if (status === 'done') {
    return (
      <div
        className={`${styles.success} ${variant === 'inline' ? styles.successInline : ''} ${theme === 'light' ? styles.light : ''}`}
        role="status"
      >
        <p className={styles.successTitle}>You&rsquo;re on the list.</p>
        <p className={styles.successBody}>
          {message.replace(/^You are (already )?on the list\.?\s*/i, '')}
        </p>
      </div>
    );
  }

  return (
    <form
      className={`${styles.form} ${variant === 'inline' ? styles.formInline : ''} ${theme === 'light' ? styles.light : ''}`}
      onSubmit={submit}
      noValidate
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`waitlist-email-${source}`}>
          Email address
        </label>
        <input
          id={`waitlist-email-${source}`}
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

      {role ? null : (
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`waitlist-role-${source}`}>
            Which side are you on?
          </label>
          <WaitlistSelect
            id={`waitlist-role-${source}`}
            value={roleInterest}
            options={ROLE_OPTIONS}
            onChange={(value) => setRoleInterest(value as WaitlistRole)}
          />
        </div>
      )}

      <div className={`${styles.field} ${styles.fieldWide}`}>
        <label className={styles.label} htmlFor={`waitlist-whatsapp-${source}`}>
          WhatsApp (optional)
        </label>
        <input
          id={`waitlist-whatsapp-${source}`}
          type="tel"
          inputMode="tel"
          className={styles.input}
          placeholder="+234 801 234 5678"
          value={whatsapp}
          onChange={(event) => setWhatsapp(event.target.value)}
          autoComplete="tel"
          maxLength={40}
        />
      </div>

      <button type="submit" className={styles.submit} disabled={status === 'sending'}>
        {status === 'sending' ? 'Adding you…' : 'Join the waitlist'}
      </button>

      {message ? <p className={styles.notice}>{message}</p> : null}
    </form>
  );
};

export default WaitlistForm;
