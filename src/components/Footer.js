'use client';
import Link from 'next/link';
import styles from './Footer.module.css';
import { SITE } from '@/config/site';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services & Menu', href: '/services' },
  { label: 'Portfolio', href: '/gallery' },
  { label: 'About Stacey', href: '/team' },
  { label: 'Bridal & Packages', href: '/offers' },
  { label: 'Enquire & Hours', href: '/contact' },
];

const trustSignals = [
  { icon: '🏆', text: '2026 Finalist — Scottish Makeup Awards' },
  { icon: '💍', text: '2026 Finalist — Bridal Makeup Specialist' },
  { icon: '⭐', text: `${SITE.rating}★ Google Rating (${SITE.reviewCount} reviews)` },
  { icon: '🚗', text: 'On-Site Studio & Mobile Call-Outs' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Col 1 — Wordmark & About */}
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              <span style={{ color: 'var(--color-gold)', fontSize: '1.1rem' }}>✦</span>
              <span style={{ fontStyle: 'italic', letterSpacing: '0.02em' }}>Stacey Jennifer</span>
            </Link>
            <p className={styles.tagline}>{SITE.fullName} ({SITE.socialAlias})</p>
            <p className={styles.blurb}>{SITE.shortBlurb}</p>
            <div className={styles.socials}>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stacey Jennifer MUA on Facebook"
                className={styles.socialIcon}
                title="Message Stacey on Facebook"
              >
                📘
              </a>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className={styles.socialIcon}
                title="Find us on Google Maps"
              >
                📍
              </a>
              <Link
                href="/contact"
                aria-label="Instagram (coming soon)"
                className={styles.socialIcon}
                title="Instagram — handle TBC"
              >
                📷
              </Link>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Trust Signals */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Awards &amp; Recognition</h4>
            <div className={styles.trustList}>
              {trustSignals.map((signal, i) => (
                <div className={styles.trustItem} key={i}>
                  <span className={styles.trustIcon}>{signal.icon}</span>
                  <span>{signal.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4 — Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Book &amp; Visit</h4>
            <div className={styles.contactInfo}>
              <p>📍 {SITE.fullAddress}</p>
              <p>🕐 Mon–Wed: 8am–2pm · Thu: 7am–4pm</p>
              <p>🕐 Fri–Sat: 6am–5pm · Sun: 7am–1pm</p>
              <p>📅 Appointment Required</p>
            </div>
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{ marginTop: 'var(--space-4)', width: '100%', justifyContent: 'center' }}
            >
              Message to Book
            </a>
          </div>
        </div>

        <hr className="gold-line" style={{ margin: 'var(--space-10) 0 var(--space-6)' }} />

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {SITE.fullName}. All rights reserved. · Draft website — prices, studio address display &amp; phone to be confirmed with Stacey.
          </p>
        </div>
      </div>
    </footer>
  );
}
