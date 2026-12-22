'use client';
import styles from './Testimonials.module.css';
import { SITE } from '@/config/site';

const reviewThemes = [
  {
    text: 'Warm, bubbly, patient, and welcoming from the moment you arrive — reviewers consistently describe Stacey’s space as calming, comfortable, and beautifully decorated.',
    name: 'Client Review Theme',
    service: 'Atmosphere & Experience · 5.0★',
    stars: 5,
  },
  {
    text: 'Flawless, long-wearing makeup that stays put all day and night, thoughtfully tailored to match each client’s outfit, colouring, and personal style.',
    name: 'Bridal & Occasion Feedback',
    service: 'All-Day Wear · 5.0★',
    stars: 5,
  },
  {
    text: 'Praised for quick, friendly communication and going out of her way to accommodate last-minute bookings and tight event-morning schedules.',
    name: 'Repeat Client Feedback',
    service: 'Reliability & Communication · 5.0★',
    stars: 5,
  },
  {
    text: 'Strong repeat-client loyalty across Kilwinning and North Ayrshire for both makeup appointments and brow treatments.',
    name: 'Local North Ayrshire Reviews',
    service: 'Makeup & Brows · 5.0★',
    stars: 5,
  },
];

const duplicatedReviews = [...reviewThemes, ...reviewThemes];

export default function Testimonials() {
  return (
    <section id="reviews" className={`section ${styles.testimonials}`}>
      <div className={styles.grain} aria-hidden="true"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>

        <div className={styles.headerRow} data-aos="fade-up">
          <div className={styles.headerLeft}>
            <span className="section-label">CLIENT LOVE</span>
            <h2 className="section-title">Rated <span className="gold-text">{SITE.rating}★</span> Across {SITE.reviewCount} Reviews</h2>
          </div>
        </div>

        <div className={styles.carouselWrap} data-aos="fade-up" data-aos-delay="100">
          <div className={styles.track}>
            {duplicatedReviews.map((review, i) => (
              <div className={styles.card} key={i}>
                <div className={styles.stars}>
                  {'★'.repeat(review.stars).split('').map((s, j) => (
                    <span key={j} className={styles.star}>★</span>
                  ))}
                </div>
                <div className={styles.quoteDecor}>&ldquo;</div>
                <p className={styles.text}>{review.text}</p>
                <div className={styles.footer}>
                  <span className={styles.name}>{review.name}</span>
                  {review.service && <span className={styles.service}>{review.service}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Google Rating Bar */}
        <div className={styles.googleBar} data-aos="fade-up">
          <div className={styles.googleRating}>
            <span className={styles.googleStar}>⭐</span>
            <span className={styles.googleScore}>{SITE.rating} / 5 on Google</span>
            <span className={styles.googleCount}>Based on {SITE.reviewCount} reviews (review themes summarised)</span>
          </div>
          <a
            href={SITE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            See Stacey on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
