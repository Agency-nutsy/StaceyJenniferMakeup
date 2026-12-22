'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';
import { SITE } from '@/config/site';

export default function Hero() {
  const statsRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('[data-target]');
          counters.forEach(counter => {
            const target = parseFloat(counter.dataset.target);
            const isDecimal = target % 1 !== 0;
            const suffix = counter.dataset.suffix || '';
            const duration = 1600;
            const startTime = performance.now();

            const animate = (currentTime) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = eased * target;

              if (isDecimal) {
                counter.textContent = current.toFixed(1) + suffix;
              } else {
                counter.textContent = Math.floor(current) + suffix;
              }

              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };
            requestAnimationFrame(animate);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <section id="home" className={styles.hero}>
      {/* Background layers */}
      <div className={styles.bgGlow}></div>
      <div className={styles.grain} aria-hidden="true">
        <svg width="100%" height="100%">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.grid}>
          {/* Left Column */}
          <div className={styles.left}>
            <div className={styles.locationLabel}>
              <span className={styles.goldLine}></span>
              ✦ 2026 SCOTTISH MAKEUP &amp; BEAUTY AWARDS FINALIST
            </div>

            <h1 className={styles.heading}>
              <span className={styles.line} style={{ animationDelay: '0.1s' }}>
                Flawless, <em className={styles.goldItalic}>Warm</em>
              </span>
              <span className={styles.line} style={{ animationDelay: '0.3s' }}>
                Makeup Artistry.
              </span>
            </h1>

            <p className={styles.subtitle}>
              Welcome to {SITE.fullName} in Kilwinning, North Ayrshire. Long-wearing bridal and occasion makeup tailored to your outfit and personal style — alongside brow treatments in a calm, welcoming studio or on location.
            </p>

            <div className={styles.ctas}>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                Message to Book
              </a>
              <Link href="/services" className="btn-outline">
                View Services &amp; Bridal
              </Link>
            </div>

            {/* Trust Stats */}
            <div className={styles.stats} ref={statsRef}>
              <div className={styles.stat}>
                <span className="counter-value" data-target="5.0" data-suffix="★">{mounted ? '0' : '5.0★'}</span>
                <span className="counter-label">Google Rating</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.stat}>
                <span className="counter-value" data-target="46" data-suffix="">{mounted ? '0' : '46'}</span>
                <span className="counter-label">Google Reviews</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.stat}>
                <span className="counter-value" data-target="2" data-suffix="×">{mounted ? '0' : '2×'}</span>
                <span className="counter-label">2026 Finalist</span>
              </div>
            </div>
          </div>

          {/* Right Column — Overlapping Floating Images */}
          <div className={styles.right}>
            <div className={styles.imageGrid}>
              <div className={styles.orb1}></div>
              <div className={styles.orb2}></div>

              <div className={`${styles.imgWrap} ${styles.imgMain}`}>
                <img
                  src="/stacey/champagne-glam-ba.png"
                  alt="Before and after champagne shimmer soft-glam makeup transformation by Stacey Jennifer Makeup"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className={`${styles.imgWrap} ${styles.imgTopRight}`}>
                <img
                  src="/stacey/smokey-glam-ba.png"
                  alt="Before and after smokey evening glam makeup by Stacey Jennifer Makeup"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating Badges */}
              <div className={styles.floatingBadge1}>
                <span className={styles.badgeIcon}>🏆</span>
                <span>2026 Finalist</span>
              </div>

              <div className={styles.floatingBadge2}>
                <span className={styles.badgeIcon}>⭐</span>
                <span>5.0 · 46 Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
