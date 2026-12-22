'use client';
import { useState } from 'react';
import styles from './Gallery.module.css';
import { SITE } from '@/config/site';

const images = [
  {
    src: '/stacey/champagne-glam-ba.png',
    alt: 'Before and after champagne shimmer soft-glam makeup by Stacey Jennifer Makeup',
    cat: 'Before & After',
    caption: 'Champagne Shimmer Soft Glam — Before & After',
  },
  {
    src: '/stacey/smokey-glam-ba.png',
    alt: 'Before and after smokey shimmer cut-crease evening glam by Stacey Jennifer Makeup',
    cat: 'Before & After',
    caption: 'Smokey Evening Glam — Before & After',
  },
  {
    src: '/stacey/mature-glam-ba.png',
    alt: 'Before and after radiant mature skin makeup and brightening by Stacey Jennifer Makeup',
    cat: 'Before & After',
    caption: 'Radiant Mature Skin Transformation — Before & After',
  },
  {
    src: '/stacey/bronze-glam-ba.png',
    alt: 'Before and after warm bronze soft-glam complexion transformation by Stacey Jennifer Makeup',
    cat: 'Before & After',
    caption: 'Warm Bronze Full-Face Glam — Before & After',
  },
  {
    src: '/stacey/blue-glam-ba.png',
    alt: 'Before and after icy blue accent eye glam with sculpted brows by Stacey Jennifer Makeup',
    cat: 'Colour & Bold',
    caption: 'Blue Accent Occasion Glam — Before & After',
  },
  {
    src: '/stacey/yellow-blue-ba.png',
    alt: 'Before and after bold yellow and cobalt blue eyeshadow look by Stacey Jennifer Makeup',
    cat: 'Colour & Bold',
    caption: 'Bold Yellow & Blue Colour Glam — Before & After',
  },
  {
    src: '/stacey/pink-skull-sfx.png',
    alt: 'Pink and black glam skull Halloween makeup by Stacey Jennifer Makeup',
    cat: 'SFX & Creative',
    caption: 'Pink & Black Glam Skull',
  },
  {
    src: '/stacey/corpse-bride-sfx.png',
    alt: 'Corpse Bride character Halloween makeup by Stacey Jennifer Makeup',
    cat: 'SFX & Creative',
    caption: 'Corpse Bride Character Makeup',
  },
  {
    src: '/stacey/zombie-sfx.png',
    alt: 'Half-face glam and zombie SFX prosthetic makeup by Stacey Jennifer Makeup',
    cat: 'SFX & Creative',
    caption: 'Half-Face Glam & Zombie SFX',
  },
  {
    src: '/stacey/candy-editorial.jpg',
    alt: 'Pastel candy editorial fantasy makeup by Stacey Jennifer Makeup',
    cat: 'SFX & Creative',
    caption: 'Pastel Candy Editorial Look',
  },
];

const tabs = ['All', 'Before & After', 'Colour & Bold', 'SFX & Creative'];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const filtered = activeTab === 'All' ? images : images.filter(img => img.cat === activeTab);

  const openLightbox = (i) => setLightbox({ open: true, index: i });
  const closeLightbox = () => setLightbox({ open: false, index: 0 });

  const navigate = (dir) => {
    setLightbox(prev => ({
      open: true,
      index: (prev.index + dir + filtered.length) % filtered.length,
    }));
  };

  return (
    <section id="gallery" className={`section ${styles.gallery}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">REAL PORTFOLIO</span>
          <h2 className="section-title">Work by <span className="gold-text">Stacey Jennifer</span></h2>
          <p className="section-subtitle">
            Real before-and-after transformations, bold colour glam, and creative SFX artistry by{' '}
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}
            >
              {SITE.socialAlias}
            </a>
            .
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs} data-aos="fade-up" data-aos-delay="100">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'var(--space-6)',
            maxWidth: '1180px',
            margin: '0 auto',
          }}
        >
          {filtered.map((img, i) => (
            <div
              className={styles.item}
              key={img.src}
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 50, 300)}
              onClick={() => openLightbox(i)}
              role="button"
              tabIndex={0}
              aria-label={`View ${img.alt}`}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: 'center' }}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.overlay}>
                <span className={styles.catLabel}>{img.cat}</span>
                {img.caption && <span className={styles.captionLabel}>{img.caption}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox with caption */}
      {lightbox.open && (
        <div
          className="lightbox-overlay active"
          onClick={closeLightbox}
          role="dialog"
          aria-label="Image lightbox"
        >
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">×</button>
          {filtered.length > 1 && (
            <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); navigate(-1); }} aria-label="Previous image">‹</button>
          )}
          <img
            src={filtered[lightbox.index]?.src}
            alt={filtered[lightbox.index]?.alt}
            onClick={(e) => e.stopPropagation()}
          />
          {filtered[lightbox.index]?.caption && (
            <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
              {filtered[lightbox.index].caption}
            </p>
          )}
          {filtered.length > 1 && (
            <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); navigate(1); }} aria-label="Next image">›</button>
          )}
        </div>
      )}
    </section>
  );
}
