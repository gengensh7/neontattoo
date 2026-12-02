import { coursePrograms, portfolioImages, servicePackages } from "@/entities/studio-catalog";
import {
  DOMAIN_URL,
  STUDIO_COORDINATES,
  STUDIO_INSTAGRAM_URL,
  STUDIO_MAP_URL,
  STUDIO_PHONE,
  STUDIO_STREET,
} from "@/lib/config";

export const NeonTattooJsonLd = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  "@id": `${DOMAIN_URL}/#neon-tattoo`,
  url: `${DOMAIN_URL}/`,
  name: "Neon Tattoo",
  description:
    "Neon Tattoo профессиональная тату-студия в Кишинёве. Индивидуальные эскизы, татуировки, пирсинг и перманентный макияж. Работаем по предварительной записи.",
  image: `${DOMAIN_URL}${portfolioImages[0].url}`,
  logo: `${DOMAIN_URL}/images/logo.webp`,
  telephone: STUDIO_PHONE,
  hasMap: STUDIO_MAP_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: STUDIO_STREET,
    addressLocality: "Chișinău",
    postalCode: "MD-2001",
    addressCountry: "MD",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: STUDIO_COORDINATES[0],
    longitude: STUDIO_COORDINATES[1],
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  sameAs: [STUDIO_INSTAGRAM_URL],
  areaServed: {
    "@type": "City",
    name: "Chișinău",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Услуги студии и обучение",
    itemListElement: [
      ...servicePackages.map(({ title, price }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: price,
          priceCurrency: "MDL",
        },
      })),
      ...coursePrograms.map(({ title, priceEur, days, schedule }) => ({
        "@type": "Offer",
        name: `${title} татуировки`,
        description: `Индивидуальное обучение татуировке в Кишинёве, ${days} дней. ${schedule}.`,
        price: priceEur,
        priceCurrency: "EUR",
        url: `${DOMAIN_URL}/#course`,
      })),
    ],
  },
};
