// Структуровані дані (JSON-LD) для Google: https://schema.org
import { site, locations } from '../data/site.js';

const abs = (path) => `${site.url}${path}`;

const openingHours = site.workingHours.map((item) => item.schema);

/** Кожна філія — окремий HairSalon */
export function salonsSchema() {
  return locations.map((location) => ({
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': abs(`/#${location.id}`),
    name: location.name,
    url: site.url,
    image: abs(site.images.interior),
    logo: abs(site.logo),
    telephone: location.phoneHref.replace('tel:', ''),
    priceRange: '₴₴',
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.street,
      addressLocality: location.city,
      ...(location.postalCode ? { postalCode: location.postalCode } : {}),
      addressCountry: 'UA',
    },
    ...(location.geo
      ? { geo: { '@type': 'GeoCoordinates', latitude: location.geo.lat, longitude: location.geo.lng } }
      : {}),
    openingHours,
    sameAs: site.socials.map((social) => social.url),
  }));
}

export function breadcrumbsSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function serviceSchema(service, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    url: abs(path),
    areaServed: site.city,
    provider: { '@id': abs(`/#${locations[0].id}`) },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'UAH',
      price: service.priceFrom,
      url: site.bookingUrl,
    },
  };
}

export function faqSchema(faq) {
  if (!faq?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
