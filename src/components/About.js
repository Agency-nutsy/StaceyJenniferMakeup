'use client';
import Link from 'next/link';
import styles from './About.module.css';
import { SITE } from '@/config/site';

const features = [
  { icon: '🏆', text: '2× 2026 Scottish Awards Finalist' },
  { icon: '📅', text: 'Appointment Required (6am Fri/Sat Starts)' },
  { icon: '🚗', text: 'On-Site Studio & Mobile Call-Outs' },
  { icon: '⭐', text: `${SITE.rating} Stars — ${SITE.reviewCount} Google Reviews` },
];

export default function About() {
  return (
    <section className={`section ${styles.about}`}>
      <div className={`container ${styles.grid}`}>
        {/* Left Column — Image Stack */}
        <div className={styles.imageStack} data-aos="fade-right">
          <div className={styles.img1}>
            <img
              src="/stacey/mature-glam-ba.png"
              alt="Before and after radiant mature skin glam makeup transformation by Stacey Jennifer Makeup"
              width={600}
              height={450}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className={styles.img2}>
            <img
              src="/stacey/bronze-glam-ba.png"
              alt="Before and after warm bronze soft-glam transformation by Stacey Jennifer Makeup"
              width={600}
              height={450}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className={styles.floatingCard}>
            <span className={styles.floatingRating}>★ {SITE.rating} / 5</span>
            <span className={styles.floatingText}>Based on {SITE.reviewCount} Google Reviews</span>
          </div>
        </div>

        {/* Right Column — Text */}
        <div className={styles.text} data-aos="fade-left">
          <span className="section-label">THE ARTISTRY</span>
          <h2 className="section-title">Warm, Bubbly &amp; <span className="gold-text">Effortlessly</span> You</h2>
          <p className={styles.body}>
            Known across Kilwinning and North Ayrshire as{' '}
            <strong>{SITE.socialAlias}</strong>, Stacey creates a calming, comfortable, and
            beautifully decorated space where you can relax before any big day. Reviewers
            consistently describe her as friendly, patient, and welcoming — with quick
            communication and a knack for accommodating tight or last-minute schedules.
          </p>
          <p className={styles.body}>
            Every bridal and occasion look is tailored to match your outfit, skin, and personal
            style — crafted for flawless all-day wear that still feels like you. Now recognised as a{' '}
            <strong>2026 Finalist</strong> for both <em>Occasion Make Up Artist of the Year</em>{' '}
            and <em>Bridal Make Up Specialist of the Year</em>.
          </p>

          <div className={styles.features}>
            {features.map((f, i) => (
              <div className={styles.pill} key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <span className={styles.pillIcon}>{f.icon}</span>
                <span className={styles.pillText}>{f.text}</span>
              </div>
            ))}
          </div>

          <Link href="/contact" className={styles.ctaLink}>
            Check Opening Hours &amp; Enquire →
          </Link>
        </div>
      </div>
    </section>
  );
}
