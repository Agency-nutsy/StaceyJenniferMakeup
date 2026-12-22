import './globals.css';
import Script from 'next/script';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import LoadingScreen from '@/components/LoadingScreen';
import { SITE } from '@/config/site';

export const metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.fullName} | Bridal & Occasion MUA in ${SITE.town}`,
    template: `%s | ${SITE.fullName}`,
  },
  description: `${SITE.fullName} (${SITE.socialAlias}) in ${SITE.town}, ${SITE.region}. 2026 Scottish Makeup & Beauty Awards Finalist for Bridal & Occasion Makeup. Rated ${SITE.rating}★ across ${SITE.reviewCount} Google reviews. Appointment required.`,
  keywords: `stacey jennifer makeup, stacey jennifer mua, makeup artist ${SITE.town.toLowerCase()}, bridal makeup ${SITE.region.toLowerCase()}, occasion makeup ${SITE.town.toLowerCase()}, soft glam ayrshire, brow treatments ${SITE.town.toLowerCase()}, ${SITE.postcode.toLowerCase()}`,
  authors: [{ name: SITE.fullName }],
  openGraph: {
    title: `${SITE.fullName} | Bridal & Occasion Makeup Artist`,
    description: `2026 Finalist — Bridal & Occasion Makeup. Warm, long-wearing makeup artistry & brows in ${SITE.town}, ${SITE.region}. ${SITE.rating}★ rated across ${SITE.reviewCount} Google reviews.`,
    type: 'website',
    url: `${SITE.domain}/`,
    siteName: SITE.fullName,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE.domain}/`,
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: SITE.fullName,
    alternateName: SITE.socialAlias,
    sameAs: [SITE.facebookUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.town,
      addressRegion: SITE.region,
      postalCode: SITE.postcode,
      addressCountry: SITE.countryCode,
    },
    openingHours: SITE.hoursSchema,
    priceRange: '££',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE.rating,
      reviewCount: SITE.reviewCount,
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LoadingScreen />
        <a href="#main" className="skip-link sr-only">Skip to content</a>
        <ScrollProgress />
        <Navbar />
        <main id="main">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />

        {/* AOS Library */}
        <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css" />
        <Script src="https://unpkg.com/aos@2.3.4/dist/aos.js" strategy="afterInteractive" />
        <Script id="aos-init" strategy="afterInteractive">
          {`
            document.addEventListener('DOMContentLoaded', function() {
              if (typeof AOS !== 'undefined') {
                AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
              }
            });
            setTimeout(function() {
              if (typeof AOS !== 'undefined') {
                AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
              }
            }, 500);
          `}
        </Script>
      </body>
    </html>
  );
}
