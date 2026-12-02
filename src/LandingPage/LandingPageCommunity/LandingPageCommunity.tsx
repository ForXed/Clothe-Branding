import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './LandingPageCommunity.module.css';

gsap.registerPlugin(ScrollTrigger);

const brands = [
  "AVANT-GARDE", "STREETWEAR", "COUTURE", "SUSTAINABLE", "DENIM", "MINIMALIST", 
  "TECHWEAR", "VINTAGE", "LUXURY", "BASICS"
];

const marqueeList = [...brands, ...brands];

const LandingPageCommunity: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !containerRef.current) return;

    // 1. Reveal Animation for the entire container
    gsap.from(containerRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      }
    });

    // The counters used to animate from zero, which left the section reading "0" until
    // the scroll trigger fired (and for good in a headless render). The numbers are small
    // and factual, so they are written straight into the markup instead.
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.section}>
        <div ref={containerRef} className={styles.container}>
            <h2 className={styles.heading}>The Infrastructure <br/> of Fashion</h2>
            <p className={styles.subtext}>
                Built for Nigerian production first: one brief, one quote, one order, one escrow,
                tracked end to end. The beta is small and every maker is reviewed by hand.
            </p>

            <div className={styles.statsGrid}>
                <div className={styles.statItem}>
                    <span className={styles.number} data-target="6" data-suffix="">6</span>
                    <span className={styles.label}>Order statuses tracked</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.number} data-target="100" data-suffix="%">100%</span>
                    <span className={styles.label}>Makers reviewed by hand</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.number} data-target="0" data-suffix="">0</span>
                    <span className={styles.label}>Cards charged in beta</span>
                </div>
            </div>
        </div>

        {/* Scrolling Marquee */}
        <div className={styles.marqueeContainer}>
            <div className={styles.marqueeTrack}>
                {marqueeList.map((item, index) => (
                    <span key={index} className={styles.marqueeItem}>
                        {item} <span className={styles.dot}>•</span>
                    </span>
                ))}
            </div>
        </div>
    </section>
  );
};

export default LandingPageCommunity;