/**
 * Blog articles at /blog/<slug>/.
 * Rules: answer first, local details that can be verified, no invented prices or claims,
 * and a link to the service and city page each article supports.
 * `html` strings may contain links; they are written here, never user input.
 */
import type { Faq } from './services';

export interface PostSection {
  h2: string;
  paragraphs?: string[];
  groups?: { h3: string; items: string[] }[];
  after?: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Card text on the blog index. */
  short: string;
  /** Direct answer in the first two sentences. */
  answer: string;
  image: string;
  imageAlt: string;
  /** ISO date. Set to the real publishing day. */
  published: string;
  sections: PostSection[];
  faqs: Faq[];
  links: { href: string; text: string }[];
  cta: string;
}

export const posts: Post[] = [
  {
    slug: 'airbnb-turnover-cleaning-checklist-virginia-beach',
    title: 'Airbnb Turnover Cleaning Checklist for Virginia Beach Hosts',
    description:
      'Room-by-room turnover checklist for Virginia Beach short-term rentals: where sand hides, what to do with linens, and how to plan summer Saturdays.',
    h1: 'Airbnb Turnover Cleaning Checklist for Virginia Beach Hosts',
    short: 'Room by room: where sand hides, what to check in linens and bathrooms, and how to plan a tight Saturday window.',
    answer:
      'A good turnover in a Virginia Beach rental follows the same order every time: strip the beds, start the laundry, clean bathrooms and kitchen, remove sand from entry to bedrooms, then stage and photograph. Near the beach, sand and damp towels need their own step, because a normal vacuum pass leaves both behind.',
    image: 'cms-slider-img2-20260220230257.jpg',
    imageAlt: 'Host handing over the keys to a rental home',
    published: '2026-12-28',
    sections: [
      {
        h2: 'Start with the clock: check-out, laundry, check-in',
        paragraphs: [
          'Write down the real window between check-out and check-in before you plan anything else. Laundry usually decides how long a turnover takes, so it goes first. A second set of sheets and towels for each bed means the cleaning does not have to wait for the dryer.',
          'In summer, many beach rentals change guests on Saturday. If you host near the Oceanfront or in Sandbridge, share your booking calendar with your cleaner as early as you can, because everyone needs the same few hours.',
        ],
      },
      {
        h2: 'Turnover checklist, room by room',
        groups: [
          { h3: 'Entry and floors', items: ['Shake out mats outside, not over the porch you just swept', 'Vacuum before you mop: wet sand scratches floors and clogs mops', 'Go along baseboards, sliding door tracks and under the sofa', 'Wipe the door handle, keypad and light switches'] },
          { h3: 'Bathrooms', items: ['Rinse sand from the tub and shower floor before using any cleaner', 'Check the drain, the corners and the back of the door for hair', 'Clean the toilet, mirror, fixtures and vanity', 'Set out dry towels and check the paper supply'] },
          { h3: 'Kitchen', items: ['Empty the fridge, dishwasher and trash', 'Look inside the microwave and oven', 'Check that glasses and pans are clean, not only put away', 'Wipe counters, handles and the coffee maker'] },
          { h3: 'Bedrooms', items: ['Change every bed that could have been used, including the sofa bed', 'Look under the beds and inside drawers for forgotten items', 'Check mattress protectors for stains', 'Dust nightstands, lamps and fan blades'] },
          { h3: 'Balcony, deck and outdoor shower', items: ['Sweep sand away from the door so it does not come back in', 'Wipe chairs, tables and railings', 'Check that beach gear is rinsed and dry before storing it'] },
        ],
      },
      {
        h2: 'Three things guests notice first near the beach',
        groups: [
          { h3: 'Check these before you leave', items: ['Sand under bare feet, especially next to the bed and in the shower', 'A damp smell from towels, rugs or a closed-up room', 'Hair in the bathroom or on clean bedding'] },
        ],
        after: 'Walk the home barefoot or in clean socks at the end. It is the fastest way to find the sand the vacuum missed.',
      },
      {
        h2: 'What to leave ready for your cleaner',
        groups: [
          { h3: 'It saves time on every turnover', items: ['Photos of how each room should look', 'Your own checklist, if you have one', 'A closet with spare linens, paper goods and soap', 'Access instructions and a number to report damage or missing items'] },
        ],
        after:
          'Clean Solutions follows your checklist and staging photos, restocks the supplies you provide and tells you if we see damage. See what is included in our <a href="/service-areas/virginia-beach/airbnb-cleaning/">Airbnb and vacation rental cleaning in Virginia Beach</a>.',
      },
      {
        h2: 'When a turnover is not enough',
        paragraphs: [
          'A turnover resets the home; it does not remove buildup. Plan a <a href="/services/deep-cleaning/">deep cleaning</a> before the season starts and another when it ends, to take care of grout, vents, baseboards and the tracks where sand and humidity settle.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does an Airbnb turnover cleaning take?', a: 'It depends on the size of the home, the number of beds and whether laundry is done on site. Send us the bedrooms, bathrooms and your check-out and check-in times and we will tell you whether the window works.' },
      { q: 'Can you clean on the same day guests leave and arrive?', a: 'Yes, depending on availability. Share your booking calendar early, especially for summer Saturdays.' },
      { q: 'Do you clean short-term rentals outside Virginia Beach?', a: 'Yes. We are based in Chesapeake and also clean vacation rentals in Norfolk and nearby cities. Call (757) 305-8237 to confirm your address.' },
    ],
    links: [
      { href: '/service-areas/virginia-beach/airbnb-cleaning/', text: 'Airbnb cleaning in Virginia Beach, VA' },
      { href: '/services/airbnb-cleaning/', text: 'Airbnb and vacation rental cleaning: full details' },
      { href: '/service-areas/virginia-beach/', text: 'All cleaning services in Virginia Beach' },
    ],
    cta: 'Need a cleaner for your next turnover?',
  },
  {
    slug: 'move-out-cleaning-checklist-virginia-renters',
    title: 'Move-Out Cleaning Checklist for Norfolk & Virginia Renters',
    description:
      'What to clean before the final walkthrough, in what order, and what Virginia law says about the move-out inspection and the 45-day deposit deadline.',
    h1: 'Move-Out Cleaning Checklist for Renters in Norfolk and Hampton Roads',
    short: 'What to clean before the walkthrough, in what order, and the Virginia deposit dates every renter should know.',
    answer:
      'Clean the home after your furniture is out and before you return the keys, working from the top down: cabinets and appliances first, floors last. In Virginia, your landlord has 45 days to send you an itemized statement and any deposit due, and you have the right to be present at the move-out inspection if you ask in writing.',
    image: 'cms-slider-img1-20260220230141.jpg',
    imageAlt: 'Moving boxes in an empty living room',
    published: '2026-12-28',
    sections: [
      {
        h2: 'Your timeline before you return the keys',
        groups: [
          { h3: 'Two weeks before', items: ['Read the cleaning section of your lease: some ask for specific things, such as carpet cleaning', 'Tell your landlord in writing that you want to be at the move-out inspection', 'Book movers and cleaning. End-of-month dates fill first in Norfolk and across Hampton Roads'] },
          { h3: 'The last days', items: ['Take everything out, including closets, storage and the balcony', 'Clean the empty home, or have it cleaned', 'Take dated photos of every room, inside the oven and inside the refrigerator', 'Give your landlord your new address in writing so the deposit can reach you'] },
        ],
      },
      {
        h2: 'Move-out cleaning checklist',
        groups: [
          { h3: 'Kitchen', items: ['Inside and outside of cabinets and drawers', 'Refrigerator, freezer and the seal around the door', 'Oven, stovetop, drip pans and hood', 'Sink, faucet, counters and backsplash'] },
          { h3: 'Bathrooms', items: ['Soap scum on the tub, tile and shower door', 'Toilet, including the base and behind it', 'Inside the vanity and medicine cabinet', 'Mirror, fixtures and exhaust fan cover'] },
          { h3: 'Bedrooms and living areas', items: ['Closet shelves and rods', 'Baseboards, doors, frames and switch plates', 'Window sills and tracks', 'Ceiling fans, vents and light fixtures', 'Floors last, on your way to the door'] },
        ],
        after: 'In older Norfolk homes and apartments, check the radiators and the detailed trim too. They hold dust that shows as soon as the rooms are empty.',
      },
      {
        h2: 'What Virginia law says about your deposit',
        paragraphs: [
          'The Virginia Residential Landlord and Tenant Act sets the main dates. This is a plain-language summary, not legal advice; you can read the full text in <a href="https://law.lis.virginia.gov/vacode/title55.1/chapter12/section55.1-1226/" rel="noopener" target="_blank">§ 55.1-1226 of the Code of Virginia</a>.',
        ],
        groups: [
          { h3: 'The points renters ask about', items: ['45 days: the landlord has to send an itemized written notice of deductions, with any money due, within 45 days after the tenancy ends or you move out, whichever is later', 'Wear and tear: deductions for damage are calculated less reasonable wear and tear', 'Inspection: if you ask in writing to be present, the landlord has to tell you the date and time, and the inspection has to happen within 72 hours after you hand over the home', 'Forwarding address: without one, the landlord can keep holding the deposit in escrow'] },
        ],
        after: 'Your lease may add its own cleaning requirements, so check it before you decide what to do yourself.',
      },
      {
        h2: 'Clean it yourself or book it?',
        paragraphs: [
          'Doing it yourself works if you have a full day after the furniture is out. Booking makes sense when the lease ends the same day you move, when you are leaving on PCS orders, or when the oven, refrigerator and bathrooms need detailed work.',
          'Our <a href="/service-areas/norfolk/move-in-move-out-cleaning/">move-in and move-out cleaning in Norfolk</a> includes inside cabinets, refrigerator, oven and closets. The deposit decision always belongs to your landlord, but if something we cleaned is not right, tell us within 24 hours and we will make it right.',
        ],
      },
    ],
    faqs: [
      { q: 'Should I clean before or after the movers come?', a: 'After. With the home empty, you can reach behind appliances, inside closets and along every baseboard, and nobody walks over clean floors.' },
      { q: 'Does a professional cleaning guarantee my deposit back?', a: 'No. The landlord decides, based on the condition of the home, your lease and Virginia law. A detailed cleaning and dated photos help you show how you left it.' },
      { q: 'How early should I book a move-out cleaning in Norfolk?', a: 'As soon as you know your walkthrough date. A week or two ahead gives you a better chance at the end of the month, when many leases end.' },
    ],
    links: [
      { href: '/service-areas/norfolk/move-in-move-out-cleaning/', text: 'Move-out cleaning in Norfolk, VA' },
      { href: '/services/move-in-move-out-cleaning/', text: 'Move-out and move-in cleaning: full checklist' },
      { href: '/service-areas/norfolk/', text: 'All cleaning services in Norfolk' },
    ],
    cta: 'Have a walkthrough date?',
  },
];

export const postHref = (slug: string) => `/blog/${slug}/`;
/** Articles that support a given page (they link to it, so the page links back). */
export const postsFor = (href: string) => posts.filter((p) => p.links.some((l) => l.href === href));
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
