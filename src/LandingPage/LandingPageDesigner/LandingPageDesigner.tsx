import React from 'react';
import styles from './LandingPageDesigner.module.css';
import image3 from '../../assets/image3.jpg';
import WaitlistForm from '../WaitlistForm/WaitlistForm';

const LandingPageDesigner: React.FC = () => {
  return (
    <section className={styles.container}>
        <div className={styles.imageWrapper}>
            <img src={image3} alt="Sewing Machine" />
        </div>
        <div className={styles.textWrapper}>
            <h2 className={styles.heading}>For Professional Makers</h2>
            <ul className={styles.list}>
                <li>
                    <strong>Brand White-labelling</strong>
                    <p>Your logo, your tags, our infrastructure.</p>
                </li>
                <li>
                    <strong>Inventory Management</strong>
                    <p>Real-time tracking of fabrics and finished goods.</p>
                </li>
                <li>
                    <strong>Delivery, agreed per order</strong>
                    <p>You and the brand settle the delivery terms before production starts.</p>
                </li>
            </ul>

            <div className={styles.waitlistBlock}>
                <h3 className={styles.waitlistHeading}>Not ready to apply yet?</h3>
                <p className={styles.waitlistCopy}>
                    Maker places are reviewed by hand and released in small groups. Leave an
                    address and we will write when the next group opens.
                </p>
                <WaitlistForm source="makers" role="MAKER" theme="light" />
            </div>
        </div>
    </section>
  );
};

export default LandingPageDesigner;