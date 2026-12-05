import React from 'react';
import { Link } from 'react-router-dom';
import styles from './WaitlistPage.module.css';
import WaitlistForm from '../LandingPage/WaitlistForm/WaitlistForm';

/** The same mark the footer uses: a white disc with the black V. */
const BrutigeMark: React.FC = () => (
  <svg width="34" height="34" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="25" cy="25" r="25" fill="white" />
    <path d="M24.6 13L24.6 30.5L14 36.5L24.6 13Z" fill="black" />
    <path d="M25.4 13L25.4 30.5L36 36.5L25.4 13Z" fill="black" />
  </svg>
);

/**
 * The funnel's own address, for links that cannot scroll a landing page: brutige.name.ng/waitlist.
 * Same promise as the section on the landing page - no account, no card, one honest reply.
 */
const WaitlistPage: React.FC = () => {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Back to the Brutige home page">
          <BrutigeMark />
          <span className={styles.wordmark}>brutige</span>
        </Link>

        <p className={styles.eyebrow}>Early access</p>
        <h1 className={styles.headline}>
          Get in <span className={styles.italic}>before</span> we open.
        </h1>
        <p className={styles.subtext}>
          Brutige is in beta with a small group of makers and brands. Leave an address and we will
          write to you when your side of the marketplace is ready — no account, no card, no noise
          in between.
        </p>

        <WaitlistForm source="page" />

        <p className={styles.fineprint}>
          We keep the address, what side you are on and where you joined from. Nothing else, and no
          mailing list you cannot leave.
        </p>

        <p className={styles.back}>
          <Link to="/">Back to the home page</Link>
        </p>
      </div>
    </main>
  );
};

export default WaitlistPage;
