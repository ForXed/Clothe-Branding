// src/pages/OAuthCallback.tsx
// Landing page for the Google sign-in redirect.
//
// The backend finishes the OAuth exchange server side, sets the cookies and
// redirects the browser here (OAUTH_SUCCESS_REDIRECT_URL = /oauth/callback). There
// is no token in the URL: the only thing this page can do is ask /authentication/me
// who just signed in and route them.
//
// Cold starts are the reason this page is defensive. The API takes 30-95 s to boot,
// and this used to wait on that request forever - the screen sat on "Finishing
// sign-in" with no way out. Now every attempt is time-boxed, retried once (the
// cookie can land a beat after the redirect), and the page always ends in a state
// that has a button on it.
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

import { useAuth } from '../auth/AuthContext';
import { homePathFor } from '../auth/homePath';

const ATTEMPT_TIMEOUT_MS = 12_000;
const RETRY_DELAY_MS = 800;

type Phase = 'working' | 'failed';

const OAuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refresh } = useAuth();
  const [phase, setPhase] = useState<Phase>('working');
  const [message, setMessage] = useState<string>('Finishing sign-in…');
  const [attempt, setAttempt] = useState(0);

  const backendError = searchParams.get('error');

  // No "already started" ref here on purpose. React StrictMode mounts effects
  // twice in development: a ref guard let the second (real) run return early while
  // the first had already been cancelled, which left the page on "Finishing
  // sign-in" forever. Each run owns a local `cancelled` flag instead.
  useEffect(() => {
    if (backendError) {
      setPhase('failed');
      setMessage('Google sign-in was cancelled or refused.');
      return;
    }

    let cancelled = false;

    const withTimeout = <T,>(promise: Promise<T>): Promise<T> =>
      Promise.race([
        promise,
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error('timed out')), ATTEMPT_TIMEOUT_MS),
        ),
      ]);

    void (async () => {
      for (let i = 0; i < 2; i += 1) {
        try {
          const me = await withTimeout(refresh());
          if (cancelled) return;

          if (me) {
            navigate(homePathFor(me), { replace: true });
            return;
          }
        } catch {
          if (cancelled) return;
          // fall through to the retry / failure state
        }

        if (i === 0) {
          setMessage('Still finishing sign-in…');
          await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
          if (cancelled) return;
        }
      }

      if (cancelled) return;
      setPhase('failed');
      setMessage(
        'We could not confirm your session. The server may still be starting - try again in a moment.',
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [attempt, backendError, navigate, refresh]);

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <p style={{ fontSize: '1rem', opacity: 0.85 }}>{message}</p>

      {phase === 'failed' && (
        <button
          type="button"
          onClick={() => {
            setPhase('working');
            setMessage('Finishing sign-in…');
            setAttempt((n) => n + 1);
          }}
          style={{
            border: '1px solid currentColor',
            background: 'transparent',
            color: 'inherit',
            padding: '0.6rem 1.4rem',
            cursor: 'pointer',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontSize: '0.75rem',
          }}
        >
          Try again
        </button>
      )}

      <Link to="/login" style={{ textDecoration: 'underline' }}>
        Back to sign in
      </Link>
    </div>
  );
};

export default OAuthCallback;
