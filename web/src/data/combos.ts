/**
 * Service + city pages at /service-areas/<city>/<service>/.
 * Only combinations that are a city's main need (see areas.ts "focus").
 * No Chesapeake combos: the /services/ pages already target Chesapeake (avoid two pages per query).
 * Each one has its own answer, intro and FAQ (no copy-paste between cities).
 */
import type { Faq } from './services';

export interface Combo {
  city: string;
  service: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  intro: string[];
  faqs: Faq[];
}

export const combos: Combo[] = [
  {
    city: 'virginia-beach',
    service: 'airbnb-cleaning',
    title: 'Airbnb Cleaning in Virginia Beach, VA | Clean Solutions',
    description:
      'Airbnb and vacation rental turnover cleaning in Virginia Beach: Oceanfront, Sandbridge, Lynnhaven. Same checklist every turnover. Free quote.',
    h1: 'Airbnb & Vacation Rental Cleaning in Virginia Beach, VA',
    answer:
      'Clean Solutions provides turnover cleaning for Airbnb and vacation rentals in Virginia Beach, including the Oceanfront, Sandbridge and Lynnhaven. We reset the property between guests with the same checklist every time, depending on availability.',
    intro: [
      'Virginia Beach has one of the busiest short-term rental markets in Virginia, and guests notice sand, hair and towels before anything else. A turnover cleaning has to be fast and consistent, every single time.',
      'We focus on what affects your reviews: bathrooms, kitchens, floors and entryways where sand collects, fresh beds and a property that looks like the listing photos. Share your booking calendar early, especially for summer Saturdays.',
    ],
    faqs: [
      { q: 'Do you clean Airbnbs at the Oceanfront and Sandbridge?', a: 'Yes. We clean short-term rentals across Virginia Beach, including the Oceanfront, Sandbridge and Lynnhaven, depending on availability.' },
      { q: 'Can you clean on same-day turnovers?', a: 'Tell us your check-out and check-in times when you request a quote and we will confirm whether we can cover that window.' },
      { q: 'When should I book summer turnovers?', a: 'As early as possible. From Memorial Day to Labor Day, Saturday turnovers in Virginia Beach book quickly.' },
      { q: 'Do you clean VRBO homes and other short-term rentals?', a: 'Yes. The service is the same for Airbnb, VRBO and direct bookings: one checklist, followed at every turnover, plus your own notes and staging photos.' },
      { q: 'Do you change the linens?', a: 'We make the beds with fresh linens. Tell us how many sets you keep at the property and whether laundry is done on site, because it changes the time and the quote.' },
    ],
  },
  {
    city: 'norfolk',
    service: 'move-in-move-out-cleaning',
    title: 'Move Out Cleaning in Norfolk, VA | Clean Solutions',
    description:
      'Move-in and move-out cleaning for apartments and homes in Norfolk, VA: Ghent, Larchmont, Ocean View, Downtown. Renters, landlords, military. Free quote.',
    h1: 'Move In & Move Out Cleaning in Norfolk, VA',
    answer:
      'Clean Solutions cleans apartments, condos and houses in Norfolk before move-in and after move-out, in Ghent, Larchmont, Colonial Place, Ocean View and Downtown. We serve renters, landlords and military families.',
    intro: [
      'Many Norfolk leases end on the last day of the month, so move-out cleaning dates go fast. Booking a week or two ahead gives you a better chance at the date you need.',
      'Apartments and older homes in Norfolk have their own details: radiators, original floors and trim in historic houses, and tight kitchens and bathrooms in apartments. We clean the empty unit top to bottom so it is ready for the walkthrough or for the next tenant.',
    ],
    faqs: [
      { q: 'Do you clean apartments in Ghent and Downtown Norfolk?', a: 'Yes. We clean apartments, condos and houses across Norfolk, including Ghent, Larchmont, Colonial Place, Ocean View and Downtown.' },
      { q: 'Can you clean before my move-in?', a: 'Yes. A move-in cleaning before your furniture arrives is the easiest time to clean inside cabinets, closets and appliances.' },
      { q: 'Do you clean rentals for Norfolk landlords?', a: 'Yes. We clean units between tenants. Share access instructions and the date the unit needs to be ready.' },
    ],
  },
  {
    city: 'suffolk',
    service: 'post-construction-cleaning',
    title: 'New Construction Cleaning in Suffolk, VA | Clean Solutions',
    description:
      'Post-construction and new home cleaning in Suffolk, VA: Harbour View, North Suffolk, Driver. Construction dust removed before move-in. Free quote.',
    h1: 'New Construction & Post-Construction Cleaning in Suffolk, VA',
    answer:
      'Clean Solutions cleans new construction and recently renovated homes in Suffolk, VA, focused on Harbour View, North Suffolk, Downtown and Driver. We remove the fine dust and residue builders leave behind so the home is ready for move-in.',
    intro: [
      'Suffolk is one of the fastest-growing cities in Hampton Roads, with new subdivisions going up every year. Builders hand over homes "broom clean", which is not the same as move-in clean.',
      'Construction dust settles in vents, cabinets, window tracks, light fixtures and on every flat surface. We clean it before your furniture arrives, and then many new homeowners keep the house on a recurring schedule.',
    ],
    faqs: [
      { q: 'What does a new construction cleaning include?', a: 'Removal of construction dust and residue from surfaces, cabinets inside and out, window tracks, fixtures, floors, bathrooms and the kitchen, so the home is ready to live in.' },
      { q: 'Do you work with builders and contractors in Suffolk?', a: 'Yes. Homeowners, builders and contractors can request a quote. Tell us the size of the home and when the work will be finished.' },
      { q: 'Which parts of Suffolk do you cover?', a: 'Mainly North Suffolk, Harbour View, Downtown Suffolk and Driver. Call to confirm coverage at your address.' },
    ],
  },
];

export const comboHref = (city: string, service: string) => `/service-areas/${city}/${service}/`;
export const combosForCity = (city: string) => combos.filter((c) => c.city === city);
export const combosForService = (service: string) => combos.filter((c) => c.service === service);
