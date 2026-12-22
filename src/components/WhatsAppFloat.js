'use client';
import { useEffect, useState } from 'react';
import { SITE } from '@/config/site';

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    const hideTimer = setTimeout(() => setShowTooltip(false), 8500);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, []);

  return (
    <div className="floating-widgets">
      <a
        href={SITE.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="direction-float"
        aria-label="Find Stacey Jennifer Makeup on Google Maps"
        title="Get Directions"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </a>

      <a
        href={SITE.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        style={{ background: '#C9A46B', color: '#1A1A1A' }}
        aria-label="Message Stacey Jennifer MUA on Facebook to Book"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <span className={`whatsapp-tooltip ${showTooltip ? 'visible' : ''}`}>Message to Book</span>
      </a>
    </div>
  );
}
