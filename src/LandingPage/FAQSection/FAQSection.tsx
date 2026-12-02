import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './FAQSection.module.css';

gsap.registerPlugin(ScrollTrigger);

// 👇 Interface for FAQ data
interface FAQItem {
  q: string;
  a: string;
}

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  // 👇 Typed refs
  const container = useRef<HTMLElement>(null);
  const accordionRefs = useRef<(HTMLElement | null)[]>([]);

  useGSAP(() => {
    if (!container.current) return;
    
    gsap.from(`.${styles.faqItem}`, {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "power4.out"
    });
  }, { scope: container });

  const toggleFAQ = (index: number) => {
    const isOpening = openIndex !== index;
    const content = accordionRefs.current[index];
    
    // 👇 Safety check for DOM element
    if (!content) return; 
    
    const icon = content.parentElement?.querySelector(`.${styles.faqIcon}`) as HTMLElement | null;

    // Close the previous one if it exists
    if (openIndex !== null) {
      const prevContent = accordionRefs.current[openIndex];
      if (prevContent) {
        const prevIcon = prevContent.parentElement?.querySelector(`.${styles.faqIcon}`) as HTMLElement | null;
        gsap.to(prevContent, { height: 0, duration: 0.5, ease: "power3.inOut" });
        if (prevIcon) gsap.to(prevIcon, { rotate: 0, duration: 0.5 });
      }
    }

    // Open the new one
    if (isOpening) {
      gsap.to(content, { height: "auto", duration: 0.6, ease: "elastic.out(1, 0.8)" });
      if (icon) gsap.to(icon, { rotate: 45, duration: 0.5 });
      setOpenIndex(index);
    } else {
      setOpenIndex(null);
    }
  };

  const faqs: FAQItem[] = [
    { q: "What is the Minimum Order Quantity?", a: "Every maker sets their own minimum and maximum batch, and the discovery page shows both before you brief them." },
    { q: "What is the standard production cycle?", a: "Agreed per order. You set a deadline in the brief and the maker quotes a timeline back; nothing is promised until you accept a quote." },
    { q: "Can I integrate my own supply chain?", a: "Not in this beta. You brief makers who applied to Brutige and were verified here, rather than plugging in an outside supplier." },
    { q: "How do you handle global logistics?", a: "Not yet. Makers deliver to the address agreed in the order; cross-border shipping and customs are outside the beta." }
  ];

  return (
    <section ref={container} className={styles.faqSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          COMMON <br /> <span className={styles.outline}>QUERIES</span>
        </h2>
        
        <div className={styles.faqList}>
          {faqs.map((faq, idx) => (
            <div key={idx} className={styles.faqItem} onClick={() => toggleFAQ(idx)}>
              <div className={styles.faqQuestion}>
                <h3>{faq.q}</h3>
                <span className={styles.faqIcon}>+</span>
              </div>
              
              <div 
                ref={el => { accordionRefs.current[idx] = el; }} 
                className={styles.answerWrapper}
              >
                <div className={styles.faqAnswer}>
                  <p>{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;