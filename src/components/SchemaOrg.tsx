export default function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "name": "ÉLAN Private Beauty Atelier & Luxury Parlor",
    "image": "https://elan-beautyparlor.com/og-image.jpg",
    "description": "An appointment-only private beauty sanctuary dedicated to bespoke aesthetic rituals, cellular facial sculpting, Japanese cranial head spa, and haute bridal coiffure.",
    "priceRange": "$$$$",
    "telephone": "+1 (555) 849-3526",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "448 Heritage Lane, Sanctuary Pavilion No. 4",
      "addressLocality": "Beverly Hills",
      "addressRegion": "CA",
      "postalCode": "90210",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.0736,
      "longitude": -118.4004
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "19:00"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Bespoke Beauty Rituals",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Le Lift Cellulaire & 24K Collagen Infusion",
            "description": "Cellular facial contour sculpting and deep micro-current rejuvenation."
          },
          "price": "340.00",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Imperial Japanese Head Spa & Scalp Detox",
            "description": "Holistic cranial pressure therapy with warm herbal waterfall cascade."
          },
          "price": "280.00",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "The Grand Bridal Trial & Skinveil Curation",
            "description": "Exclusive private suite bridal styling, hair architecture, and veil placement."
          },
          "price": "650.00",
          "priceCurrency": "USD"
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

