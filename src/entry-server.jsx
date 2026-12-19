import React from 'react';
import { renderToString } from 'react-dom/server';
import HomePage from './HomePage.jsx';
import BookingPage from './BookingPage.jsx';
import { siteData } from './data/index.js';

function jsonLd(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
}

function buildGraph() {
  const { business, services, barbers, faqs } = siteData;
  const domain = business.domain.replace(/\/$/, '');
  const orgId = `${domain}/#organization`;
  const websiteId = `${domain}/#website`;
  const imageBase = `${domain}/media/`;
  const dayMap = {
    Monday: 'Monday', Tuesday: 'Tuesday', Wednesday: 'Wednesday', Thursday: 'Thursday',
    Friday: 'Friday', Saturday: 'Saturday', Sunday: 'Sunday',
  };

  const salon = {
    '@type': 'HairSalon',
    '@id': orgId,
    name: business.name,
    alternateName: 'Celusa Grooming Atelier',
    description: 'Celusa is a grooming atelier in Marylebone, London, offering precision cuts, sculpted beards, hot-towel shaves, colour and full grooming rituals by appointment.',
    url: `${domain}/`,
    image: [`${imageBase}hero-poster-1344.webp`, `${imageBase}interior-detail-895.webp`, `${imageBase}craft-finish-895.webp`],
    logo: `${domain}/favicon.svg`,
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRange,
    currenciesAccepted: 'GBP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.addressLines.join(', '),
      addressLocality: business.city,
      addressRegion: 'Greater London',
      postalCode: business.postcode,
      addressCountry: business.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    areaServed: [{ '@type': 'City', name: business.city }],
    openingHoursSpecification: business.hours.filter((h) => !h.closed).map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${dayMap[h.day]}`,
      opens: h.open,
      closes: h.close,
    })),
    sameAs: business.socials.map((s) => s.href),
    employee: barbers.map((b) => ({
      '@type': 'Person',
      name: b.name,
      jobTitle: b.role,
      image: `${imageBase}${b.image}-864.webp`,
      worksFor: { '@id': orgId },
    })),
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.name,
        description: s.short,
        serviceType: s.category,
        provider: { '@id': orgId },
      },
      price: s.price,
      priceCurrency: business.currency,
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: s.price,
        priceCurrency: business.currency,
        ...(s.priceType === 'from' ? { valueAddedTaxIncluded: true } : {}),
      },
    })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${domain}/`,
    name: business.name,
    inLanguage: 'en',
    publisher: { '@id': orgId },
  };

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${domain}/#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    '@id': `${domain}/#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
      { '@type': 'ListItem', position: 2, name: 'The Service Ledger', item: `${domain}/#ledger` },
      { '@type': 'ListItem', position: 3, name: 'The Lookbook', item: `${domain}/#lookbook` },
      { '@type': 'ListItem', position: 4, name: 'Good to know', item: `${domain}/#faq` },
    ],
  };

  return { '@context': 'https://schema.org', '@graph': [salon, website, faqPage, breadcrumbs] };
}

function buildHomeHead() {
  return jsonLd(buildGraph());
}

function buildBookHead() {
  const { business } = siteData;
  const domain = business.domain.replace(/\/$/, '');
  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Book your chair', item: `${domain}/book/` },
        ],
      },
      {
        '@type': 'WebPage',
        name: 'Book Your Chair | Celusa',
        url: `${domain}/book/`,
        inLanguage: 'en',
        isPartOf: { '@id': `${domain}/#website` },
        about: { '@id': `${domain}/#organization` },
      },
    ],
  });
}

export function render(url) {
  const clean = (url || '/').split('?')[0];
  if (clean.startsWith('/book')) {
    return { html: renderToString(<BookingPage />), head: buildBookHead() };
  }
  return { html: renderToString(<HomePage />), head: buildHomeHead() };
}
