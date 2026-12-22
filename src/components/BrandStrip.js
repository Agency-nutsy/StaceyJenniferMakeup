'use client';
import styles from './BrandStrip.module.css';

const highlights = [
  '2026 Occasion MUA Finalist',
  '2026 Bridal Specialist Finalist',
  '5.0★ · 46 Google Reviews',
  'Appointment Required',
  'In-Studio & Mobile Call-Outs',
  'Kilwinning & North Ayrshire',
];

export default function BrandStrip() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.label}>Award-Nominated Makeup Artistry &amp; Brows in North Ayrshire</p>
        <div className="brand-strip">
          {highlights.map((item, i) => (
            <span className="brand-logo" key={i}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
