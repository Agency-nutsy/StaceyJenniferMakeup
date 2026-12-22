'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './Services.module.css';

const categories = ['All', 'Occasion Makeup', 'Bridal Makeup', 'Brows & Add-ons'];

const services = [
  // OCCASION & EVENT MAKEUP
  {
    cat: 'Occasion Makeup',
    icon: '✨',
    name: 'Soft Glam Makeup',
    desc: 'Luminous, long-wearing soft glam tailored to your outfit, features, and personal style — ideal for weddings, dinners, and daytime events.',
    price: 'Price TBC',
    duration: 'Duration TBC',
  },
  {
    cat: 'Occasion Makeup',
    icon: '💄',
    name: 'Full-Face Occasion Glam',
    desc: 'Elevated, camera-ready occasion makeup crafted for flawless all-day and evening wear. 2026 Scottish Makeup Awards Finalist category.',
    price: 'Price TBC',
    duration: 'Duration TBC',
  },
  {
    cat: 'Occasion Makeup',
    icon: '🥂',
    name: 'Wedding Guest & Party Makeup',
    desc: 'Relaxed, tailored makeup for wedding guests, christenings, nights out, and special celebrations — early Fri & Sat morning slots available.',
    price: 'Price TBC',
    duration: 'Duration TBC',
  },
  {
    cat: 'Occasion Makeup',
    icon: '🌟',
    name: 'Prom & Graduation Makeup',
    desc: 'Fresh, glowing, age-appropriate glam designed to last through photos, dinner, and dancing.',
    price: 'Price TBC',
    duration: 'Duration TBC',
  },

  // BRIDAL MAKEUP
  {
    cat: 'Bridal Makeup',
    icon: '💍',
    name: 'Bridal Makeup',
    desc: 'Bespoke, long-wearing wedding morning makeup created to make you feel radiant and comfortable. 2026 Scottish Beauty Industry Awards Finalist.',
    price: 'Price TBC',
    duration: 'Enquire for timings',
  },
  {
    cat: 'Bridal Makeup',
    icon: '👰',
    name: 'Bridal Trial',
    desc: 'Dedicated consultation and full makeup run-through ahead of your wedding day to perfect every shade and detail with Stacey.',
    price: 'Price TBC',
    duration: 'Duration TBC',
  },
  {
    cat: 'Bridal Makeup',
    icon: '🚗',
    name: 'Bridal Party & On-Location Call-Outs',
    desc: 'Mobile and venue morning bookings for brides, bridesmaids, and mothers of the bride/groom. Travel radius & fees confirmed on enquiry.',
    price: 'Quote on enquiry',
    duration: 'Custom morning schedule',
  },

  // BROWS & BEAUTY ADD-ONS
  {
    cat: 'Brows & Add-ons',
    icon: '🪶',
    name: 'Brow Treatments',
    desc: 'Tailored brow services praised alongside makeup by repeat clients. Exact menu (lamination, tint, wax, or HD brows) to be confirmed with Stacey.',
    price: 'Price TBC',
    duration: 'Duration TBC',
  },
  {
    cat: 'Brows & Add-ons',
    icon: '👁️',
    name: 'Lashes & Beauty Add-Ons',
    desc: 'Optional lash enhancements and tailored prep add-ons — please confirm whether lashes are included in makeup appointments or priced separately.',
    price: 'Confirm with Stacey',
    duration: 'Add-on',
  },
];

export default function Services() {
  const [activeCat, setActiveCat] = useState('All');

  const filtered = activeCat === 'All' ? services : services.filter(s => s.cat === activeCat);

  return (
    <section id="services" className={`section ribbed-bg ${styles.services}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">SERVICES &amp; MENU</span>
          <h2 className="section-title">Bridal, Occasion &amp; <span className="gold-text">Brow</span> Services</h2>
          <p className="section-subtitle">
            An itemized price list is not yet published online. Core services below reflect Stacey&apos;s 2026 award categories and client reviews — prices, deposit terms, and exact brow/lash details are TBC with Stacey.
          </p>
        </div>

        {/* Category Tabs */}
        <div className={styles.tabs} data-aos="fade-up" data-aos-delay="100">
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.tab} ${activeCat === cat ? styles.tabActive : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className={styles.grid}>
          {filtered.map((service, i) => (
            <div
              className={styles.card}
              key={`${service.name}-${i}`}
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 50, 300)}
            >
              <div className={styles.cardIcon}>{service.icon}</div>
              <h3 className={styles.cardName}>{service.name}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
              <div className={styles.cardMeta}>
                <p className={styles.cardPrice}>{service.price}</p>
                <span className="service-duration">🕐 {service.duration}</span>
              </div>
              <Link href="/contact" className="service-book-btn">
                Enquire · Appointment Required
              </Link>
              <div className={styles.cardLine}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
