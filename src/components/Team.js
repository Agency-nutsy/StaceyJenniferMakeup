'use client';
import Link from 'next/link';
import styles from './Team.module.css';
import { SITE } from '@/config/site';

const highlights = [
  {
    name: 'Stacey Jennifer',
    role: 'Bridal & Occasion Makeup Artist',
    photo: '/stacey/champagne-glam-ba.png',
    bio: 'Warm, bubbly, and approachable makeup artistry built around repeat-client trust in Kilwinning and North Ayrshire. Known for friendly, patient appointments and flawless, long-wearing finishes tailored to your outfit.',
    tags: ['💍 Bridal Specialist', '✨ Occasion Glam'],
    experience: '2× 2026 Awards Finalist',
    certifications: [
      '2026 Finalist — Scottish Makeup Awards',
      '2026 Finalist — Scottish Beauty Industry Awards',
    ],
  },
  {
    name: 'Creative & SFX Artistry',
    role: 'Editorial, Halloween & In-Studio / Mobile',
    photo: '/stacey/candy-editorial.jpg',
    bio: 'Alongside soft glam and bridal work, Stacey brings editorial imagination to creative shoots, character looks, and Halloween SFX — all delivered with quick communication and flexible morning scheduling.',
    tags: ['🪶 Brows & Makeup', '🚗 Mobile Available'],
    experience: '5.0★ · 46 Google Reviews',
    certifications: [
      'Appointment Required',
      'Early 6am Fri & Sat Starts',
    ],
  },
];

export default function Team() {
  return (
    <section id="team" className={`section ${styles.team}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">ABOUT STACEY</span>
          <h2 className="section-title">Award-Nominated <span className="gold-text">Artistry</span> With Heart</h2>
          <p className="section-subtitle">
            Also known online as <strong>{SITE.socialAlias}</strong> — showcasing real client transformations, bridal &amp; occasion glam, and creative artistry.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-6)',
            maxWidth: '880px',
            margin: '0 auto',
          }}
        >
          {highlights.map((member, i) => (
            <div className={styles.card} key={i} data-aos="fade-up" data-aos-delay={i * 150}>
              <div className={styles.imageWrap}>
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role}`}
                  style={{ width: '100%', height: '380px', objectFit: 'cover', objectPosition: 'center top' }}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.imageOverlay}>
                  <h3 className={styles.cardName}>{member.name}</h3>
                </div>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.cardRole}>{member.role}</span>
                <span className="team-experience">🏆 {member.experience}</span>
                <p className={styles.cardBio}>{member.bio}</p>

                {member.certifications && member.certifications.length > 0 && (
                  <div className="team-certs">
                    {member.certifications.map((cert, j) => (
                      <span className="team-cert-badge" key={j}>✦ {cert}</span>
                    ))}
                  </div>
                )}

                <div className={styles.stars}>
                  {'★★★★★'.split('').map((s, j) => <span key={j} className={styles.star}>{s}</span>)}
                  <span className={styles.recommended}>5.0★ Rated ({SITE.reviewCount} reviews)</span>
                </div>
                <div className={styles.tags}>
                  {member.tags.map((tag, j) => (
                    <span className={styles.tag} key={j}>{tag}</span>
                  ))}
                </div>

                <Link href="/contact" className={styles.bookStylistBtn}>
                  Enquire &amp; Check Availability
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
