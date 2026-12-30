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
    slug: 'what-affects-office-cleaning-cost-chesapeake',
    title: 'What Affects Office Cleaning Cost in Chesapeake, VA?',
    description:
      'What moves an office cleaning quote in Chesapeake: restrooms, layout, foot traffic, frequency and schedule, plus what to have ready for an exact price.',
    h1: 'What Affects the Cost of Office Cleaning in Chesapeake, VA?',
    short: 'Why two offices of the same size get different quotes, and what to have ready before you ask for one.',
    answer:
      'Office cleaning cost in Chesapeake depends mainly on how often you book, how many restrooms and kitchens you have, and how much foot traffic the space gets. Square footage matters too, but a small office with a busy public restroom can take longer than a larger one with ten quiet desks.',
    image: 'project-img2.jpg',
    imageAlt: 'Cleaner vacuuming the carpet between desks in an office',
    published: '2026-12-30',
    sections: [
      {
        h2: 'The six things that move an office cleaning quote',
        groups: [
          { h3: 'About the space', items: ['Restrooms: how many, and whether the public uses them', 'Kitchens and break rooms, which need more work than a row of desks', 'Layout: private offices take longer than one open room of the same size', 'Floors: carpet is vacuumed, while hard floors are vacuumed and mopped'] },
          { h3: 'About the schedule', items: ['Frequency: weekly, bi-weekly or a custom plan', 'Access: whether we clean during the day or need to agree on an after-hours visit'] },
        ],
      },
      {
        h2: 'Cost per visit and cost per month are different questions',
        paragraphs: [
          'More frequent visits raise the monthly total, but each visit usually takes less time because less dirt has built up. Fewer visits lower the monthly total, and each one has more to catch up on.',
          'If you are comparing two frequencies, ask for both prices, per visit and per month. It is the only way to see what you gain or lose with each one.',
        ],
      },
      {
        h2: 'Three Chesapeake offices, three different quotes',
        groups: [
          { h3: 'What takes the time in each one', items: ['A professional suite in Greenbrier: desks, a conference room and a shared kitchen, so dusting, floors and the break room lead the list', 'A storefront in Great Bridge: the entry and the front counter, where rain and pollen come in with every customer', 'A dental office in Western Branch: the waiting room, the front desk and the restrooms patients use all day'] },
        ],
        after: 'These are examples of how the work changes, not customer cases. Your quote is based on your own space.',
      },
      {
        h2: 'Compare quotes line by line',
        groups: [
          { h3: 'Ask each company', items: ['Which tasks are done on every visit, and which only from time to time?', 'Are supplies and equipment included?', 'Who restocks paper and soap, and who pays for it?', 'What happens if a visit falls on a holiday?', 'How do I report something that was missed?'] },
        ],
        after:
          'With Clean Solutions, supplies and equipment are included and the plan is built around your priorities. If something is not right, tell us within 24 hours and we will make it right. To see the tasks themselves, use our <a href="/blog/office-cleaning-checklist/">office cleaning checklist</a>.',
      },
      {
        h2: 'What to have ready for an exact price',
        groups: [
          { h3: 'Five details are enough', items: ['Address and approximate square footage', 'Number of restrooms and kitchens', 'How many people work there, and whether customers come in', 'Type of floors', 'The days and hours that suit you'] },
        ],
        after:
          'Send them through the <a href="/contact/#quote">quote form</a> or call <a href="tel:+17573058237" data-track="call_click">(757) 305-8237</a>. The full service is on our page for <a href="/services/commercial-cleaning/">commercial and office cleaning in Chesapeake</a>.',
      },
    ],
    faqs: [
      { q: 'Is office cleaning priced by the hour or by the square foot?', a: 'Companies use both. We quote your specific space, based on its size, restrooms, frequency and schedule.' },
      { q: 'How can I lower the cost without lowering the standard?', a: 'Keep restrooms, the kitchen and high-touch points on every visit, and move tasks such as detailed dusting to a less frequent rotation. Clear desks help too, because nobody has to work around papers.' },
      { q: 'Do you quote small offices?', a: 'Yes. Tell us the size of the office and how often you would like it cleaned, and we will send you a free quote.' },
    ],
    links: [
      { href: '/services/commercial-cleaning/', text: 'Commercial and office cleaning in Chesapeake, VA' },
      { href: '/service-areas/chesapeake/', text: 'All cleaning services in Chesapeake' },
    ],
    cta: 'Want the exact price for your office?',
  },
  {
    slug: 'what-does-post-construction-cleaning-include',
    title: 'What Does Post-Construction Cleaning Include? | Checklist',
    description:
      'What post-construction cleaning includes in each of its three phases, what stays with the contractor, and when to book it after a remodel or new build.',
    h1: 'What Does Post-Construction Cleaning Include?',
    short: 'The three phases, what the contractor should finish first, and how to check the result before you move furniture in.',
    answer:
      'Post-construction cleaning includes removing leftover debris, taking fine dust off every surface, cleaning cabinets, windows and fixtures, and a final pass before the walkthrough. It is done in up to three phases: rough clean, detail clean and final touch-up.',
    image: 'slider-img3.jpg',
    imageAlt: 'Kitchen with new cabinets and a ladder at the end of a renovation',
    published: '2026-12-30',
    sections: [
      {
        h2: 'What is included in each phase',
        groups: [
          { h3: 'Phase 1: rough clean', items: ['Debris and leftover materials removed', 'Floors swept and vacuumed', 'Large surfaces wiped so the trades can finish their work'] },
          { h3: 'Phase 2: detail clean', items: ['Dust removed from vents, door frames and light fixtures', 'Windows, sills and tracks', 'Cabinets and drawers, inside and out', 'Stickers and residue removed from glass, appliances and fixtures'] },
          { h3: 'Phase 3: final touch-up', items: ['Dust that settled after the detail clean', 'Floors mopped', 'Glass and fixtures polished for the walkthrough'] },
        ],
      },
      {
        h2: 'Why the dust comes back the next day',
        paragraphs: [
          'Drywall dust is fine enough to stay in the air and land hours later. That is why a room that looked clean in the afternoon can have a white film the next morning, and why the last pass is a separate step.',
          'Two things help before the cleaning starts: ask your contractor to finish all sanding first, and check whether the HVAC filter needs changing, because a loaded filter keeps moving dust around the house.',
        ],
      },
      {
        h2: 'What should be finished before cleaning day',
        groups: [
          { h3: 'This part belongs to the contractor', items: ['Sanding, painting and caulking done and dry', 'Tools and unused materials out of the rooms', 'Water and power working', 'Paint, solvents and other hazardous waste taken away'] },
        ],
        after:
          'If your home was built before 1978, ask about lead paint as well. The EPA requires anyone paid to disturb painted surfaces in those homes to be certified and to use lead-safe practices; you can read it on the <a href="https://www.epa.gov/lead/lead-renovation-repair-and-painting-program" rel="noopener" target="_blank">EPA page about the renovation rule</a>. That cleanup is part of the contractor’s job and comes before a regular post-construction cleaning.',
      },
      {
        h2: 'One visit or three?',
        paragraphs: [
          'A bathroom or kitchen remodel often needs only the detail clean. A new build, or a renovation that touched several rooms, usually benefits from all three phases, because different trades keep working in between.',
          'In Suffolk, where many homes are new, the work is mostly dust and stickers in an empty house. In Norfolk, a remodel often happens in an older home with people living in it, so keeping dust out of the other rooms matters just as much. See how we work in each city: <a href="/service-areas/norfolk/post-construction-cleaning/">post-construction cleaning in Norfolk</a> and <a href="/service-areas/suffolk/post-construction-cleaning/">new construction cleaning in Suffolk</a>.',
        ],
      },
      {
        h2: 'How to check the result in five minutes',
        groups: [
          { h3: 'Look where dust hides', items: ['Run a dark cloth along the top of a door frame', 'Open two drawers and look in the back corners', 'Slide a window and check the track', 'Look across the counter from the side, against the light', 'Open the cabinet under the sink'] },
        ],
      },
    ],
    faqs: [
      { q: 'How soon after construction can you clean?', a: 'Once sanding, painting and installation are finished. If work continues in part of the home, we can plan the cleaning in phases around it.' },
      { q: 'Does the builder’s "broom clean" count as post-construction cleaning?', a: 'No. Broom clean normally means the floors were swept and the debris was removed. Dust inside cabinets, vents, tracks and fixtures is still there.' },
      { q: 'Does it include windows?', a: 'Interior glass, sills and tracks are part of the detail clean. Ask us about anything else on your windows when you request the quote.' },
    ],
    links: [
      { href: '/services/post-construction-cleaning/', text: 'Post-construction cleaning in Chesapeake, VA' },
      { href: '/service-areas/norfolk/post-construction-cleaning/', text: 'Post-construction cleaning in Norfolk, VA' },
      { href: '/service-areas/suffolk/post-construction-cleaning/', text: 'New construction cleaning in Suffolk, VA' },
    ],
    cta: 'Is your project almost finished?',
  },
  {
    slug: 'kitchen-bathroom-deep-cleaning-whats-included',
    title: 'Kitchen & Bathroom Deep Cleaning: What Is Included',
    description:
      'What a kitchen and bathroom deep cleaning includes, task by task, what counts as an extra, and how to keep grease and soap scum from coming back.',
    h1: 'Kitchen and Bathroom Deep Cleaning: What Is Included',
    short: 'Every task in the two hardest rooms of the house, what is an extra, and how to make the result last.',
    answer:
      'A kitchen deep cleaning includes degreasing the stovetop and backsplash, hand-wiping cabinet fronts, and cleaning the microwave and the areas behind movable items. A bathroom deep cleaning adds soap scum and hard-water buildup, grout lines, shower doors and tracks, and the space behind the toilet.',
    image: 'cms-slider-img5-20260220225930.jpg',
    imageAlt: 'Gloved hand wiping a bathroom counter next to the sink',
    published: '2026-12-30',
    sections: [
      {
        h2: 'Kitchen deep cleaning checklist',
        groups: [
          { h3: 'Grease', items: ['Stovetop and backsplash degreased', 'Cabinet fronts wiped by hand, with extra attention around the handles', 'Microwave cleaned inside and out'] },
          { h3: 'Places a regular visit does not reach', items: ['Behind and under items that can be moved', 'Baseboards, door frames and light switches', 'Window sills and interior tracks', 'Vents and ceiling fan'] },
          { h3: 'Usually an extra: ask for it in your quote', items: ['Inside the oven', 'Inside the refrigerator'] },
        ],
      },
      {
        h2: 'Bathroom deep cleaning checklist',
        groups: [
          { h3: 'Buildup', items: ['Soap scum on tub, tile and glass', 'Hard-water marks on faucets and shower heads', 'Grout lines scrubbed', 'Shower doors and their tracks'] },
          { h3: 'Details', items: ['Behind and around the base of the toilet', 'Behind the fixtures', 'Exhaust fan cover, switches and door handles', 'Baseboards and the back of the door'] },
        ],
      },
      {
        h2: 'What a deep cleaning can and cannot fix',
        paragraphs: [
          'It removes what is sitting on the surface: grease, soap, minerals and dust. It does not repair what has changed underneath. Etched glass, worn grout, cracked caulk and stains that have gone into the stone will look cleaner, but they need a repair, not more scrubbing.',
          'If you see dark spots that return a few days after cleaning, look for the moisture behind them first: a leak, old caulk or a fan that does not pull air.',
        ],
      },
      {
        h2: 'How to keep the result longer',
        groups: [
          { h3: 'Small habits that do most of the work', items: ['Run the exhaust fan during the shower and for a while after it', 'Pull a squeegee over the glass and tile before you step out', 'Wipe the stovetop while it is still slightly warm, not days later', 'Leave the shower door or curtain open so it can dry'] },
        ],
        after:
          'Hampton Roads summers are humid, so bathrooms here dry slowly. Air matters as much as product.',
      },
      {
        h2: 'Only these two rooms, or the whole home?',
        paragraphs: [
          'Kitchens and bathrooms take most of the time in any deep cleaning. If the rest of your home is in good shape, tell us, and we will quote the scope you actually need.',
          'For a first visit we usually suggest the whole home, and then a regular schedule. The full list is on our page for <a href="/services/deep-cleaning/">deep cleaning in Chesapeake</a>, and we also clean in <a href="/service-areas/virginia-beach/">Virginia Beach</a>, <a href="/service-areas/norfolk/">Norfolk</a>, Portsmouth and Suffolk.',
        ],
      },
    ],
    faqs: [
      { q: 'How often should a kitchen and bathroom be deep cleaned?', a: 'It depends on use. With regular cleaning in between, many homes only need it once or twice a year. Without it, buildup in the shower and around the stove shows much sooner.' },
      { q: 'Is the inside of the oven included?', a: 'Not by default in a deep cleaning. It is an add-on, like the inside of the refrigerator. Mention it when you request your quote.' },
      { q: 'What should I do before you arrive?', a: 'Clear the counters, the shower and the sink if you can. It leaves more of the visit for grout, grease and buildup.' },
    ],
    links: [
      { href: '/services/deep-cleaning/', text: 'Deep cleaning services in Chesapeake, VA' },
      { href: '/services/house-cleaning/', text: 'Regular house cleaning: what each visit covers' },
      { href: '/service-areas/chesapeake/', text: 'All cleaning services in Chesapeake' },
    ],
    cta: 'Ready for a kitchen and bathroom reset?',
  },
  {
    slug: 'office-cleaning-checklist',
    title: 'Office Cleaning Checklist: Every Visit, Weekly, Monthly',
    description:
      'A practical office cleaning checklist by frequency: what to clean at every visit, weekly and monthly, what your team can do, and what to check after.',
    h1: 'Office Cleaning Checklist: Every Visit, Weekly and Monthly',
    short: 'Tasks by frequency, what your own team can handle between visits, and a two-minute check after each cleaning.',
    answer:
      'A good office cleaning checklist splits tasks by frequency: restrooms, kitchen, trash and high-touch points at every visit; floors and desks weekly; vents, baseboards and corners monthly. The more people who walk in, the more tasks move up to the first list.',
    image: 'slider-img7.jpg',
    imageAlt: 'Carpet tool leaving a clean stripe on an office carpet',
    published: '2026-12-30',
    sections: [
      {
        h2: 'At every visit',
        groups: [
          { h3: 'Restrooms and kitchen', items: ['Toilets, sinks and mirrors', 'Break room counters, sink and table', 'Trash and recycling emptied', 'Floors mopped'] },
          { h3: 'High-touch points', items: ['Door handles and light switches', 'Reception counter', 'Shared equipment, such as the copier and the coffee maker', 'Handrails and elevator or entry buttons'] },
        ],
        after:
          'The CDC advises cleaning high-touch surfaces regularly and other surfaces when they are visibly dirty, and says regular cleaning is enough in most situations. If you do need to disinfect, clean first, because dirt makes disinfectants work less well. See the <a href="https://www.cdc.gov/hygiene/about/when-and-how-to-clean-and-disinfect-a-facility.html" rel="noopener" target="_blank">CDC guidance for facilities</a>.',
      },
      {
        h2: 'Weekly',
        groups: [
          { h3: 'Work areas', items: ['Desks and workstations dusted', 'Carpets vacuumed, including under the desks', 'Hard floors vacuumed and mopped', 'Conference table, chairs and glass doors wiped'] },
        ],
      },
      {
        h2: 'Monthly',
        groups: [
          { h3: 'What builds up slowly', items: ['Baseboards, corners and door frames', 'Vents and the tops of cabinets', 'Window sills and blinds', 'Chair legs and the space behind equipment'] },
        ],
        after: 'In spring, move sills and entry mats to the weekly list. Pollen in Hampton Roads comes in with every open door.',
      },
      {
        h2: 'What your team can do between visits',
        groups: [
          { h3: 'Five minutes at the end of the day', items: ['Clear papers from the desks that will be cleaned', 'Load or wash the dishes', 'Empty old food from the refrigerator every Friday', 'Report spills on carpet the same day, before they set'] },
        ],
        after: 'Decide who does each task. Most complaints about office cleaning come from jobs that each side thought belonged to the other.',
      },
      {
        h2: 'A two-minute check after each cleaning',
        groups: [
          { h3: 'Look at these first', items: ['The base of the toilet and the corners of the restroom floor', 'The inside of the break room sink', 'The floor under two desks', 'The front door glass from outside, as a customer sees it'] },
        ],
        after:
          'Our <a href="/services/commercial-cleaning/">commercial and office cleaning</a> covers work areas, restrooms and high-touch points, on a plan adapted to your space. In Norfolk, see <a href="/service-areas/norfolk/commercial-cleaning/">office cleaning in Norfolk</a>.',
      },
    ],
    faqs: [
      { q: 'How often should a small office be cleaned?', a: 'Weekly or bi-weekly works for many small offices. If customers use your restroom, or your team shares a kitchen every day, you will probably want more frequent visits.' },
      { q: 'Should desks be cleared before the cleaning?', a: 'It helps. Cleaners normally avoid moving papers and personal items, so a covered desk gets cleaned around, not on.' },
      { q: 'Can I give you my own checklist?', a: 'Yes. We build the plan around your priorities and high-traffic areas, and quote it based on your space.' },
    ],
    links: [
      { href: '/services/commercial-cleaning/', text: 'Commercial and office cleaning in Chesapeake, VA' },
      { href: '/service-areas/norfolk/commercial-cleaning/', text: 'Office cleaning in Norfolk, VA' },
    ],
    cta: 'Want this checklist done for you?',
  },
  {
    slug: 'deep-cleaning-vs-move-in-cleaning',
    title: 'Deep Cleaning vs. Move-In Cleaning: Which Do You Need?',
    description:
      'The difference between a deep cleaning and a move-in cleaning: what each one includes, side by side, and which to book for a new home, a lease or a remodel.',
    h1: 'Deep Cleaning vs. Move-In Cleaning: Which One Do You Need?',
    short: 'The real difference is whether the home is empty. What each one includes and which to book in five common cases.',
    answer:
      'Book a move-in cleaning when the home is empty, and a deep cleaning when you already live there. A move-in cleaning includes the inside of cabinets, closets, the refrigerator and the oven; a deep cleaning focuses on buildup, grout, baseboards and details around your furniture.',
    image: 'project-img4.jpg',
    imageAlt: 'Cleaner wiping a kitchen counter beside the sink',
    published: '2026-12-30',
    sections: [
      {
        h2: 'What each one includes',
        groups: [
          { h3: 'Only in a move-in cleaning', items: ['Inside cabinets and drawers', 'Inside the refrigerator and oven', 'Inside closets and shelves', 'Inside vanities and medicine cabinets'] },
          { h3: 'The focus of a deep cleaning', items: ['Grease on the stovetop, backsplash and cabinet fronts', 'Soap scum, hard-water marks and grout', 'Ceiling fans and vents', 'Behind and under items that can be moved'] },
          { h3: 'In both', items: ['Baseboards, doors and frames', 'Window sills and tracks', 'Light switches', 'Kitchen, bathrooms and floors'] },
        ],
        after: 'In a deep cleaning, the inside of the oven and refrigerator can be added. Ask for it in your quote.',
      },
      {
        h2: 'Which one to book in five common cases',
        groups: [
          { h3: 'You just got the keys', items: ['Empty home, nothing delivered yet: move-in cleaning', 'You moved in last month and it never felt clean: deep cleaning'] },
          { h3: 'You are staying where you are', items: ['It has been months since the last detailed cleaning: deep cleaning, then a regular schedule'] },
          { h3: 'Something else happened first', items: ['The home was just built or remodeled: post-construction cleaning, because fine dust needs its own process', 'You are leaving a rental: move-out cleaning, with the same checklist as a move-in'] },
        ],
      },
      {
        h2: 'Why the empty home matters so much',
        paragraphs: [
          'Once your dishes are in the cabinets, cleaning inside them means taking everything out again. The same goes for closets and for the floor under the beds. If you can choose, clean first and unpack second, even if it is only one day of difference.',
          'Families who arrive in Hampton Roads on military orders often get the keys and the moving truck in the same week. In that case, book the cleaning for the day you get the keys and ask the movers for the next one.',
        ],
      },
      {
        h2: 'Does the price change?',
        paragraphs: [
          'Yes, because the work is different. A move-in cleaning depends on the size of the home, how many appliances are cleaned inside and the condition the last person left. A deep cleaning depends more on buildup and on the number of bathrooms.',
          'Read more on each service: <a href="/services/deep-cleaning/">deep cleaning</a> and <a href="/services/move-in-move-out-cleaning/">move-in and move-out cleaning</a>. If you chose the second one, here is <a href="/blog/how-to-prepare-apartment-for-move-in-cleaning/">how to prepare an apartment for a move-in cleaning</a>.',
        ],
      },
    ],
    faqs: [
      { q: 'Is a move-in cleaning the same as a move-out cleaning?', a: 'The checklist is the same: an empty home, inside and out. What changes is the goal. Move-out prepares the home for the walkthrough, and move-in prepares it for you.' },
      { q: 'The landlord says the apartment was already cleaned. Do I still need one?', a: 'Check before you decide: open the oven, the refrigerator, two cabinets and the bathroom drawers. If those are clean, a regular cleaning may be enough.' },
      { q: 'Can I book a deep cleaning in a home with furniture?', a: 'Yes. That is the usual case. We clean around large furniture and behind the items that can be moved.' },
    ],
    links: [
      { href: '/services/deep-cleaning/', text: 'Deep cleaning services in Chesapeake, VA' },
      { href: '/services/move-in-move-out-cleaning/', text: 'Move-out and move-in cleaning: full checklist' },
      { href: '/service-areas/norfolk/move-in-move-out-cleaning/', text: 'Move-in and move-out cleaning in Norfolk, VA' },
    ],
    cta: 'Not sure which one fits your home?',
  },
  {
    slug: 'how-to-prepare-apartment-for-move-in-cleaning',
    title: 'How to Prepare an Apartment for a Move-In Cleaning',
    description:
      'How to prepare an apartment for a move-in cleaning: keys, power, parking, photos and timing with the movers, plus a simple plan for the days before.',
    h1: 'How to Prepare an Apartment for a Move-In Cleaning',
    short: 'Utilities, access, photos and movers: what to settle before cleaning day so the apartment is ready when your things arrive.',
    answer:
      'To prepare an apartment for a move-in cleaning, have the water and power on, keep it empty, take photos of its condition, and settle access and parking with the building. Schedule the cleaning after you get the keys and before the movers arrive.',
    image: 'frame-floor.jpg',
    imageAlt: 'Cleaner working on the wood floor of an empty room',
    published: '2026-12-30',
    sections: [
      {
        h2: 'The week before',
        groups: [
          { h3: 'Four calls that avoid most problems', items: ['Utilities: confirm the water and power will be on that day. Without them, nobody can vacuum, mop or see the corners', 'Building office: ask about parking, elevator hours and whether vendors must sign in', 'Movers: ask for a time after the cleaning, ideally the next day', 'Landlord: ask if painting or repairs are still pending, because they should come first'] },
        ],
      },
      {
        h2: 'The day you get the keys',
        paragraphs: [
          'Take photos before anything is cleaned or moved. Photograph each room, the inside of the appliances, the floors and any damage, with the date. They show how you received the apartment.',
          'Virginia law sets the dates. The landlord has to give you a written report of existing damage within five days after you move in, and you have five days after receiving it to object in writing. Some landlords let you prepare the report yourself, so ask. The text is in <a href="https://law.lis.virginia.gov/vacode/title55.1/chapter12/section55.1-1214/" rel="noopener" target="_blank">§ 55.1-1214 of the Code of Virginia</a>; this is a summary, not legal advice.',
        ],
      },
      {
        h2: 'What to leave ready, and what not to bring yet',
        groups: [
          { h3: 'Leave ready', items: ['A way in: key, code or someone at the door', 'Light bulbs that work, mainly in the bathroom and closets', 'The refrigerator plugged in and empty', 'A note with what worries you most, such as a smell or a stained tub'] },
          { h3: 'Wait until after the cleaning', items: ['Boxes, even the ones that "fit in the closet"', 'Shelf liners and shower curtains', 'Rugs and mattresses', 'Food in the refrigerator'] },
        ],
      },
      {
        h2: 'Details that apartments in Hampton Roads share',
        groups: [
          { h3: 'Worth mentioning in your quote', items: ['Older buildings in Ghent: radiators, original floors and detailed trim that hold dust', 'Buildings downtown: parking garages and front desks, so allow time to get in', 'Apartments near the water in Ocean View or Virginia Beach: sand in sliding door tracks and on the balcony'] },
        ],
      },
      {
        h2: 'When the cleaning is done',
        paragraphs: [
          'Walk through with the lights on. Open the oven, the refrigerator, two cabinets and the closets. If something is not right, tell us within 24 hours and we will make it right, which is much easier before your furniture is in place.',
          'We clean empty apartments across the area. See <a href="/service-areas/norfolk/move-in-move-out-cleaning/">move-in cleaning in Norfolk</a> or our <a href="/services/move-in-move-out-cleaning/">full move-in and move-out checklist</a>. Leaving another rental at the same time? Use the <a href="/blog/move-out-cleaning-checklist-virginia-renters/">move-out checklist for Virginia renters</a>.',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need to be there during the cleaning?', a: 'Not necessarily. Tell us how to get in and how you would like the key or code handled, and leave a phone number for questions.' },
      { q: 'Do I need to buy cleaning products?', a: 'No. We bring all supplies and equipment. If you prefer a specific product, leave it on the counter with a note.' },
      { q: 'How far ahead should I book?', a: 'As soon as you have a date for the keys. The end of the month is the busiest time, because many leases start and end on the same days.' },
    ],
    links: [
      { href: '/services/move-in-move-out-cleaning/', text: 'Move-out and move-in cleaning: full checklist' },
      { href: '/service-areas/norfolk/move-in-move-out-cleaning/', text: 'Move-in and move-out cleaning in Norfolk, VA' },
    ],
    cta: 'Do you have a date for the keys?',
  },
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
    published: '2026-12-29',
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
    published: '2026-12-29',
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
  {
    slug: 'what-affects-house-cleaning-cost-chesapeake',
    title: 'What Affects House Cleaning Cost in Chesapeake, VA?',
    description:
      'What makes a house cleaning quote go up or down in Chesapeake: size, condition, frequency, pets and extras, plus what to send to get an exact price.',
    h1: 'What Affects the Cost of House Cleaning in Chesapeake, VA?',
    short: 'What moves a quote up or down, how to compare two quotes, and what to send to get an exact price.',
    answer:
      'The cost of a house cleaning in Chesapeake depends mainly on the size of the home, its current condition, the type of cleaning and how often you book. Recurring visits cost less per visit than a one-time cleaning, because the home never has time to build up grime.',
    image: 'bright-kitchen.jpg',
    imageAlt: 'Bright, clean kitchen',
    published: '2026-12-29',
    sections: [
      {
        h2: 'What makes the price go up or down',
        groups: [
          { h3: 'It usually costs more when', items: ['The home has more bedrooms and, above all, more bathrooms', 'It has been a long time since the last detailed cleaning', 'There is heavy buildup in the kitchen, showers or grout', 'Pets leave hair on floors, stairs and furniture', 'You add extras, such as inside the oven, inside the refrigerator or interior windows'] },
          { h3: 'It usually costs less when', items: ['You book weekly, bi-weekly or monthly instead of once', 'Counters and floors are picked up before we arrive', 'You tell us which rooms to skip'] },
        ],
      },
      {
        h2: 'The type of cleaning matters as much as the size',
        paragraphs: [
          'Two homes with the same square footage can get very different quotes if they need different work.',
        ],
        groups: [
          { h3: 'From less to more detail', items: ['Regular house cleaning keeps up a home that is already in good shape', 'Deep cleaning adds baseboards, door frames, vents, grout and buildup, so it takes longer', 'Move-out cleaning covers the empty home, including inside cabinets, closets, the refrigerator and the oven', 'Post-construction cleaning removes fine dust in phases'] },
        ],
        after:
          'If your home has gone a while without a professional cleaning, the first visit is usually a <a href="/services/deep-cleaning/">deep cleaning</a>, followed by a regular schedule.',
      },
      {
        h2: 'What this looks like in Chesapeake homes',
        paragraphs: [
          'Many Chesapeake homes are single-family houses with large kitchens and several bathrooms, and those are the rooms that take the most time. Spring adds pollen on sills, fans and floors, so a visit in April or May can need more work than the same visit in winter.',
          'For homes with three or more bathrooms, a bi-weekly schedule keeps the time and cost per visit lower than occasional deep cleanings.',
        ],
      },
      {
        h2: 'How to compare two quotes',
        groups: [
          { h3: 'Ask every company the same questions', items: ['Which rooms and tasks are on the checklist, in writing?', 'Are supplies and equipment included?', 'Is the price for one visit or for a recurring plan?', 'What counts as an extra?', 'What happens if something is not right?'] },
        ],
        after:
          'With Clean Solutions, supplies and equipment are included, every visit follows a checklist, and if something is not right you tell us within 24 hours and we make it right.',
      },
      {
        h2: 'What to send to get an exact price',
        groups: [
          { h3: 'Have this ready', items: ['Your address or neighborhood', 'Bedrooms, bathrooms and approximate square footage', 'When the home was last professionally cleaned', 'Pets, and any extras you want', 'How often you would like us to come'] },
        ],
        after:
          'Send it through the <a href="/contact/#quote">quote form</a> or call <a href="tel:+17573058237" data-track="call_click">(757) 305-8237</a>. You can also see everything we do on our page for <a href="/service-areas/chesapeake/">cleaning services in Chesapeake</a>.',
      },
    ],
    faqs: [
      { q: 'Why do you not publish a fixed price?', a: 'Because two homes of the same size can need very different work. A short description of your home gets you a price for your actual space instead of a range.' },
      { q: 'Is it cheaper to book recurring cleaning?', a: 'Per visit, yes. Weekly, bi-weekly and monthly visits cost less per visit than one-time cleanings because there is less buildup each time.' },
      { q: 'Do I have to buy the cleaning supplies?', a: 'No. We bring all supplies and equipment. If you prefer a specific product, leave it out with a note and we will use it.' },
    ],
    links: [
      { href: '/service-areas/chesapeake/', text: 'Cleaning services in Chesapeake, VA' },
      { href: '/services/house-cleaning/', text: 'House cleaning: full checklist' },
      { href: '/services/deep-cleaning/', text: 'Deep cleaning: what it adds' },
    ],
    cta: 'Want the exact price for your home?',
  },
];

export const postHref = (slug: string) => `/blog/${slug}/`;
/** Articles that support a given page (they link to it, so the page links back). */
export const postsFor = (href: string) => posts.filter((p) => p.links.some((l) => l.href === href));
/** Up to three articles to read next: shared service or city pages first. */
export const relatedPosts = (p: Post, max = 3) => {
  const shared = (x: Post) => x.links.filter((l) => p.links.some((k) => k.href === l.href)).length;
  return posts
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, max);
};
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
