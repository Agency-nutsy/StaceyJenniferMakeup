'use client';
import { useState, useRef } from 'react';
import styles from './BookingForm.module.css';
import { SITE } from '@/config/site';

const serviceOptions = [
  'Bridal Makeup (Wedding Day)',
  'Bridal Trial',
  'Bridal Party / On-Location Call-Out',
  'Soft Glam Occasion Makeup',
  'Full-Face Event / Party Glam',
  'Wedding Guest Makeup',
  'Prom / Graduation Makeup',
  'Brow Treatments',
  'Makeup & Brows Combo',
];

const timeSlots = [
  'Early Bridal Morning (6:00 AM – 8:00 AM Fri/Sat)',
  'Morning (8:00 AM – 11:00 AM)',
  'Midday (11:00 AM – 2:00 PM)',
  'Afternoon (2:00 PM – 5:00 PM Thu–Sat)',
  'Sunday Morning (7:00 AM – 1:00 PM)',
];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    const name = form.querySelector('[name="name"]').value.trim();
    const date = form.querySelector('[name="date"]').value;

    const newErrors = {};
    if (!name) newErrors.name = true;
    if (!date) newErrors.date = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4500);
  };

  return (
    <section className={`section ${styles.booking}`}>
      <div className={styles.topGlow}></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">APPOINTMENT REQUIRED</span>
          <h2 className="section-title">Book &amp; <span className="gold-text">Enquire</span></h2>
          <p className="section-subtitle">
            All appointments are by prior booking only. Until a direct booking link (e.g. Fresha/Booksy) or phone number is confirmed, please message Stacey directly on{' '}
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}
            >
              Facebook ({SITE.facebookHandle})
            </a>
            .
          </p>
        </div>

        <div className={styles.formWrap} data-aos="fade-up" data-aos-delay="100">
          <form ref={formRef} onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="booking-name">Full Name</label>
              <input
                id="booking-name"
                name="name"
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="booking-service">Service Interested In</label>
              <select id="booking-service" name="service" className="form-input">
                {serviceOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className={styles.row}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="booking-date">Preferred Date</label>
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  className={`form-input ${errors.date ? 'error' : ''}`}
                  min={today}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="booking-time">Preferred Slot</label>
                <select id="booking-time" name="time" className="form-input">
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="booking-message">Event / Outfit Notes (Optional)</label>
              <textarea
                id="booking-message"
                name="message"
                className="form-input"
                rows={3}
                placeholder="e.g. Wedding date & venue, number in bridal party, outfit colour, soft glam or full glam..."
              ></textarea>
            </div>

            <button type="submit" className="form-submit">
              Preview Enquiry (Draft Mode — Message on Facebook)
            </button>

            <div className={`confirmation-overlay ${submitted ? 'active' : ''}`}>
              <span className="check">✨</span>
              <p>Draft preview only — please send your enquiry directly to Stacey Jennifer MUA on Facebook to confirm availability.</p>
            </div>
          </form>
        </div>

        {/* Alternative Contact */}
        <div className={styles.altContact} data-aos="fade-up">
          <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" className={styles.altItem}>
            <span>📘</span>
            <div>
              <strong>Message to Book</strong>
              <span>facebook.com/{SITE.facebookHandle}</span>
            </div>
          </a>
          <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={styles.altItem}>
            <span>📍</span>
            <div>
              <strong>Location (Confirm w/ Stacey)</strong>
              <span>{SITE.fullAddress}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
