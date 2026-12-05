import React from 'react';
import { Link } from 'react-router-dom';
import styles from './LandingPageWaitlist.module.css';
import WaitlistForm from '../WaitlistForm/WaitlistForm';

/**
 * The funnel's front door. One field, one question, and an honest answer: joining the
 * list does not create an account and nobody is charged anything in the beta.
 */
const LandingPageWaitlist: React.FC = () => {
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

        <WaitlistForm source="landing" />

        <p className={styles.direct}>
          Prefer a page of its own? <Link to="/waitlist">brutige.name.ng/waitlist</Link>
        </p>

        <p className={styles.fineprint}>
          We keep the address, what side you are on and where you joined from. Nothing else,
          and no mailing list you cannot leave.
        </p>
      </div>
    </section>
  );
};

export default LandingPageWaitlist;
