'use client';
import styles from './Contact.module.css';
import { SITE } from '@/config/site';

export default function Contact() {
  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className={`container ${styles.grid}`}>
        {/* Left — Info */}
        <div className={styles.info} data-aos="fade-right">
          <span className="section-label">STUDIO &amp; HOURS</span>
          <h2 className="section-title">Find Stacey in <span className="gold-text">{SITE.town}</span></h2>

          <div className={styles.addressCard}>
            <div className={styles.addressRow}>
              <span>📍</span>
              <div>
                <strong>Address</strong>
                <p>{SITE.fullAddress}</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  {SITE.addressNote}
                </p>
              </div>
            </div>
            <div className={styles.addressRow}>
              <span>🕐</span>
              <div>
                <strong>Opening Hours</strong>
                <p>Mon – Wed: 8:00 AM – 2:00 PM</p>
                <p>Thursday: 7:00 AM – 4:00 PM</p>
                <p>Fri – Sat: 6:00 AM – 5:00 PM (Early bridal starts)</p>
                <p>Sunday: 7:00 AM – 1:00 PM</p>
              </div>
            </div>
            <div className={styles.addressRow}>
              <span>📞</span>
              <div>
                <strong>Phone &amp; Booking</strong>
                <p>{SITE.phoneDisplay}</p>
              </div>
            </div>
            <div className={styles.addressRow}>
              <span>🚗</span>
              <div>
                <strong>Studio &amp; Mobile Options</strong>
                <p>{SITE.policyNote}</p>
              </div>
            </div>

            <div className={styles.btns}>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                📘 Message on Facebook
              </a>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                📍 Google Maps
              </a>
            </div>
          </div>

          {/* Hours Table */}
          <div className={styles.hours}>
            <h3 className={styles.hoursTitle}>Weekly Hours</h3>
            {SITE.hoursList.map((h, i) => (
              <div className={`${styles.hourRow} ${i % 2 === 0 ? styles.hourRowAlt : ''}`} key={i}>
                <span>{h.day}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className={styles.socials}>
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialPill}
            >
              📘 Facebook: {SITE.facebookHandle}
            </a>
            <span className={styles.socialPill} style={{ opacity: 0.7 }}>
              📷 Instagram: TBC
            </span>
            <span className={styles.socialPill} style={{ opacity: 0.7 }}>
              📅 Booking Link: TBC
            </span>
          </div>
        </div>

        {/* Right — Map */}
        <div className={styles.mapWrap} data-aos="fade-left">
          <iframe
            src={SITE.googleMapsEmbed}
            width="100%"
            height="500"
            style={{
              border: 0,
              borderRadius: 'var(--radius-lg)',
              filter: 'grayscale(20%) contrast(96%)',
            }}
            allowFullScreen
            loading="lazy"
            title={`${SITE.fullName} location on Google Maps`}
          ></iframe>
        </div>
      </div>
    </section>
  );
}
