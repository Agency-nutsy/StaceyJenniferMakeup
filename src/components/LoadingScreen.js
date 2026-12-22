'use client';
import { useState, useEffect } from 'react';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => setLoading(false), 1200);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className={`${styles.loaderWrap} ${fading ? styles.fadeOut : ''}`}>
      <div className={styles.circleReveal}></div>

      <div className={styles.content}>
        <div className={styles.iconWrap}>
          <span className={`${styles.glitter} ${styles.g1}`}>✦</span>
          <span className={`${styles.glitter} ${styles.g2}`}>✦</span>
          <span className={`${styles.glitter} ${styles.g3}`}>✦</span>
          <span className={`${styles.glitter} ${styles.g4}`}>✦</span>
        </div>

        <div className={styles.customLogo}>
          <span className={styles.customLogoTop}>KILWINNING · NORTH AYRSHIRE</span>
          <div className={styles.customLogoMain} style={{ fontStyle: 'italic', fontWeight: 500 }}>
            Stacey Jennifer
          </div>
          <span className={styles.customLogoBottom}>MAKEUP ARTISTRY &amp; BROWS</span>
        </div>

        <div className={styles.progressWrap}>
          <div className={styles.progressBar}></div>
        </div>
      </div>
    </div>
  );
}
