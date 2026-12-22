'use client';
import Link from 'next/link';
import styles from './Offers.module.css';
import { SITE } from '@/config/site';

const offers = [
  {
    icon: '💍',
    title: 'Bridal Suite & Party Package',
    desc: 'Tailored bridal makeup with wedding-morning scheduling for the bride, bridesmaids, and mothers — in-studio or mobile venue call-outs.',
    badge: '2026 FINALIST',
    validity: 'Custom quote & travel fees TBC with Stacey',
  },
  {
    icon: '👰',
    title: 'Bridal Trial Session',
    desc: 'Relaxed pre-wedding consultation and full makeup run-through to match your dress, undertone, and desired longevity.',
    badge: 'BRIDAL',
    validity: 'Price & deposit policy TBC with Stacey',
  },
  {
    icon: '✨',
    title: 'Occasion Glam',
    desc: 'Full-face glam, soft glam, wedding guest, or prom/party makeup designed for flawless all-day wear tailored to your outfit.',
    badge: 'POPULAR',
    validity: 'Early 6:00 AM Fri & Sat starts available',
  },
  {
    icon: '🪶',
    title: 'Makeup & Brows Pairing',
    desc: 'Combine your occasion or bridal prep with tailored brow treatments — loved by repeat clients across North Ayrshire.',
    badge: 'ADD-ON',
    validity: 'Confirm brow menu & lash inclusion TBC',
  },
];

export default function Offers() {
  return (
    <section id="offers" className={`section ${styles.offers}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">BRIDAL &amp; PACKAGES</span>
          <h2 className="section-title">Tailored For Your <span className="gold-text">Big</span> Moments</h2>
          <p className="section-subtitle">
            Draft package structure based on Stacey&apos;s 2026 award categories and client reviews. Exact per-service pricing, deposit policies, and bridal travel fees to be confirmed directly with Stacey.
          </p>
        </div>

        <div className={styles.offersGrid}>
          {offers.map((offer, i) => (
            <div className={styles.offerCard} key={i} data-aos="fade-up" data-aos-delay={i * 80}>
              <div className={styles.offerBadge}>{offer.badge}</div>
              <span className={styles.offerIcon}>{offer.icon}</span>
              <h3 className={styles.offerTitle}>{offer.title}</h3>
              <p className={styles.offerDesc}>{offer.desc}</p>
              <p className="offer-validity">{offer.validity}</p>
              <Link href="/contact" className={styles.offerBtn}>
                Enquire for Availability
              </Link>
            </div>
          ))}
        </div>

        {/* Early Morning & Mobile Note */}
        <div className={styles.voucherSection} data-aos="fade-up">
          <div className={styles.voucherCard}>
            <h3 className={styles.voucherTitle}>🌅 Early Bridal Mornings &amp; Mobile Call-Outs</h3>
            <p className={styles.voucherDesc}>
              With 6:00 AM starts on Fridays and Saturdays and both on-site studio and mobile/outdoor services available, Stacey makes wedding and event mornings calm, punctual, and stress-free.
            </p>
            <div className={styles.voucherAmounts}>
              <span className={styles.voucherAmount}>Fri–Sat: 6am–5pm</span>
              <span className={styles.voucherAmount}>Sun: 7am–1pm</span>
              <span className={styles.voucherAmount}>Appointment Required</span>
            </div>
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Message Stacey on Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
