import { company } from "@/data/company";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  description:
    "Licensed and insured event cleaning specialists serving San Diego and surrounding areas. Post-event cleanup, pressure washing, and set-up/tear-down services.",
  telephone: company.phone,
  email: company.email,
  areaServed: [
    { "@type": "City", name: "San Diego" },
    { "@type": "City", name: "Oceanside" },
    { "@type": "City", name: "Carlsbad" },
    { "@type": "City", name: "Escondido" },
    { "@type": "City", name: "Temecula" },
    { "@type": "City", name: "Chula Vista" },
    { "@type": "City", name: "El Cajon" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Diego",
    addressRegion: "CA",
    addressCountry: "US",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Event Cleaning Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Post-Event Cleanup",
          description:
            "Complete trash collection, surface wipe-down, and haul-away after events.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pressure Washing",
          description:
            "Concrete, walkway, and surface pressure washing for event venues.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Event Set-Up & Tear-Down",
          description:
            "Tables, chairs, barriers, and signage set-up and tear-down for events.",
        },
      },
    ],
  },
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}
