'use client';
import { useState } from 'react';
import styles from './FAQ.module.css';
import { SITE } from '@/config/site';

const faqs = [
  {
    q: 'Do I need to book an appointment in advance?',
    a: 'Yes — an appointment is required for all makeup and brow services. Message Stacey Jennifer MUA directly on Facebook to check availability, including early Friday/Saturday morning slots.',
  },
  {
    q: 'Where is Stacey Jennifer Makeup located?',
    a: `Her Google listing shows ${SITE.fullAddress}. However, a recent reviewer mentioned a move to a new home salon — please confirm directly when booking whether you will be attending 156 Main St or receiving the private home salon address upon booking.`,
  },
  {
    q: 'Does Stacey offer mobile / on-location bridal makeup?',
    a: 'Yes! Stacey offers both on-site studio appointments and outdoor/mobile call-out services, which is ideal for bridal parties and wedding venues. Please confirm travel radius and travel fees directly with her.',
  },
  {
    q: 'What awards has Stacey been shortlisted for?',
    a: 'Stacey is a 2026 Finalist for Occasion Make Up Artist of the Year (5th Scottish Makeup Awards 2026) and a 2026 Finalist for Bridal Make Up Specialist of the Year (8th Scottish Beauty Industry Awards 2026).',
  },
  {
    q: 'What are the opening hours?',
    a: 'Monday – Wednesday: 8:00 AM – 2:00 PM · Thursday: 7:00 AM – 4:00 PM · Friday – Saturday: 6:00 AM – 5:00 PM (early starts tailored for bridal/event mornings) · Sunday: 7:00 AM – 1:00 PM.',
  },
  {
    q: 'Where can I see prices, deposit policies, and exact brow treatments?',
    a: 'No official itemized price list or deposit policy is published online yet. Please message Stacey on Facebook for current pricing on occasion makeup, bridal packages, trials, lash add-ons, and exact brow treatments (lamination, tint, wax, or HD brows).',
  },
  {
    q: 'Can Stacey accommodate tight or last-minute schedules?',
    a: 'Reviewers frequently highlight Stacey’s quick communication and helpfulness in accommodating tight or last-minute schedules wherever availability allows.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(prev => prev === i ? null : i);
  };

  return (
    <section className={`section ${styles.faq}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">FREQUENTLY ASKED</span>
          <h2 className="section-title">Questions &amp; <span className="gold-text">Answers</span></h2>
        </div>

        <div className={styles.list} data-aos="fade-up" data-aos-delay="100">
          {faqs.map((faq, i) => (
            <div className={`faq-item ${openIndex === i ? 'active' : ''}`} key={i}>
              <button
                className="faq-question"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span>{faq.q}</span>
                <svg
                  className="faq-chevron"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div
                className="faq-answer"
                id={`faq-answer-${i}`}
                role="region"
                style={{
                  maxHeight: openIndex === i ? '320px' : '0',
                }}
              >
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
