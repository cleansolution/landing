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
  /** Local details that only apply to this service in this city. */
  details?: { title: string; items: { title: string; text: string }[] };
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
    city: 'norfolk',
    service: 'commercial-cleaning',
    title: 'Office Cleaning in Norfolk, VA | Clean Solutions',
    description:
      'Office and commercial cleaning in Norfolk, VA: Downtown, Ghent, Wards Corner and Ocean View. Restrooms, desks, floors and high-touch points. Free quote.',
    h1: 'Office & Commercial Cleaning in Norfolk, VA',
    answer:
      'Clean Solutions cleans offices, professional suites and small businesses in Norfolk, VA, on a weekly, bi-weekly or custom schedule. Every plan covers restrooms, work areas, high-touch points, floors and trash, and we bring all supplies and equipment.',
    intro: [
      'Norfolk offices are not all alike. Downtown you find suites in multi-story buildings with front desks and parking garages; in Ghent, practices and shops that work out of older buildings with wood floors and narrow stairs.',
      'We ask about both things before we quote: what needs cleaning and how we get in. That way the plan fits your building, not only your square footage.',
    ],
    details: {
      title: 'What changes from one Norfolk office to another',
      items: [
        { title: 'Downtown suites', text: 'Tell us about vendor sign-in, elevator access, parking and where trash goes. In a shared building, those details decide which hours work.' },
        { title: 'Ghent storefronts and practices', text: 'Entry floors and front glass get the most use on streets with foot traffic. Older wood floors need less water than tile, so let us know what you have.' },
        { title: 'Wards Corner and Ocean View', text: 'If your staff and your visitors share one restroom, say so in the request. We put it, and the entry, at the top of the list.' },
      ],
    },
    faqs: [
      { q: 'Which parts of Norfolk do you cover for office cleaning?', a: 'Downtown, Ghent, Larchmont, Colonial Place, Park Place, Wards Corner and Ocean View. If your office is somewhere else in Norfolk, call (757) 305-8237 to confirm the address.' },
      { q: 'Can you clean our Norfolk office after hours?', a: 'Tell us the hours you prefer and how your building handles access after closing, and we will confirm availability with your quote.' },
      { q: 'Do you clean medical or dental offices in Norfolk?', a: 'We clean the front desk, waiting room, break room and restrooms of dental and professional offices. Clinical areas and instruments follow their own rules and stay with your staff.' },
      { q: 'What do you need to quote an office in Norfolk?', a: 'The address, approximate square footage, number of restrooms, type of floors and how often you would like us to come. Photos help if the space is hard to describe.' },
    ],
  },
  {
    city: 'norfolk',
    service: 'post-construction-cleaning',
    title: 'Post-Construction Cleaning in Norfolk, VA | Clean Solutions',
    description:
      'Post-construction and remodel cleaning in Norfolk, VA: Ghent, Larchmont, Colonial Place, Downtown. Plaster and drywall dust removed. Free quote.',
    h1: 'Post-Construction & Remodel Cleaning in Norfolk, VA',
    answer:
      'Clean Solutions cleans homes and commercial spaces in Norfolk, VA after remodels, repairs and new construction. We remove plaster and drywall dust, stickers and residue in up to three phases, so the space is ready for the walkthrough or for your furniture.',
    intro: [
      'In Norfolk, much of this work happens in homes that already have a history. A new kitchen in Larchmont or a bathroom in Colonial Place leaves dust in the new room and also in the old trim, the radiators and the stairs next to it.',
      'So we start by asking what was done, which rooms stayed open during the work and whether anyone is living there. The answer decides if you need one detail clean or several visits.',
    ],
    details: {
      title: 'Before we clean a remodel in an older Norfolk home',
      items: [
        { title: 'Homes built before 1978', text: 'They may have lead paint. Federal rules require certified contractors and lead-safe practices when paid work disturbs that paint. Ask your contractor to finish that cleanup first and to show you the paperwork.' },
        { title: 'Plaster, not only drywall', text: 'Opening an old plaster wall leaves heavier grit together with the fine dust. It has to be vacuumed before anything is wiped, so it does not scratch floors and new counters.' },
        { title: 'Living there during the work', text: 'Close the doors and cover the vents of the rooms you use, and tell us which ones they are. Dust travels further than the project does.' },
      ],
    },
    faqs: [
      { q: 'Do you clean after small remodels in Norfolk?', a: 'Yes. A single bathroom or kitchen usually needs one detail clean. Tell us what was done and which other rooms got dusty.' },
      { q: 'Do you work with contractors and landlords in Norfolk?', a: 'Yes. Send us the address, the size of the project and the date it has to be ready, and we will plan the phases around your final work.' },
      { q: 'Do you remove lead paint or asbestos?', a: 'No. That work belongs to certified specialists. We come in after they have finished and the space is cleared for regular cleaning.' },
      { q: 'Do you clean offices and shops after a build-out?', a: 'Yes. We clean commercial spaces in Norfolk before they open, and we can set up a regular schedule afterward.' },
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
