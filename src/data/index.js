import business from './business.json';
import servicesData from './services.json';
import addons from './addons.json';
import barbers from './barbers.json';
import looks from './looks.json';
import testimonials from './testimonials.json';
import faqs from './faqs.json';
import notes from './notes.json';

export const siteData = {
  business,
  categories: servicesData.categories,
  services: servicesData.services,
  addons,
  barbers,
  looks,
  testimonials,
  faqs,
  notes,
};

export { business, servicesData };
