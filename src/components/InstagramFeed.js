'use client';
import Link from 'next/link';
import styles from './InstagramFeed.module.css';
import { SITE } from '@/config/site';

const previewPhotos = [
  {
    src: '/stacey/champagne-glam-ba.png',
    alt: 'Before and after champagne shimmer soft glam by Stacey Jennifer Makeup',
  },
  {
    src: '/stacey/smokey-glam-ba.png',
    alt: 'Before and after smokey evening glam by Stacey Jennifer Makeup',
  },
  {
    src: '/stacey/blue-glam-ba.png',
    alt: 'Before and after blue accent occasion glam by Stacey Jennifer Makeup',
  },
  {
    src: '/stacey/pink-skull-sfx.png',
    alt: 'Pink and black glam skull makeup by Stacey Jennifer Makeup',
  },
];

export default function InstagramFeed() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">REAL CLIENT WORK</span>
          <h2 className="section-title">Before &amp; Afters, Glam &amp; <span className="gold-text">Creative</span></h2>
          <p className="section-subtitle">
            Real transformations from Stacey&apos;s portfolio — follow{' '}
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', color: 'var(--color-gold)' }}
            >
              Facebook ({SITE.facebookHandle})
            </a>{' '}
            for more recent looks and availability.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--space-6)',
            maxWidth: '1080px',
            margin: '0 auto',
          }}
          data-aos="fade-up"
        >
          {previewPhotos.map((photo, i) => (
            <div className={styles.reelWrap} key={i}>
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap} data-aos="fade-up">
          <Link href="/gallery" className="btn-outline">
            View All 10 Portfolio Looks
          </Link>
        </div>
      </div>
    </section>
  );
}
