/* All site copy, in one place. English (product language).
   The home, the navigation and the footer follow the briefing "Website novo:
   a home, a navegação e o rodapé" (2026-12): every string below is final copy,
   word for word. Don't change a word without asking. The site says
   "booking agents" and "agents" (the old "never agency" rule was lifted for the
   site on that briefing); the app's own strings in the pictures are the app's. */

export const LINKS = {
  app: 'https://app.beckstage.music',
  /** Sign-up, on its first question (Where do you want to start?). */
  signup: 'https://app.beckstage.music/signup',
  /** Sign-up with the question answered: the account step of each path. */
  signupArtist: 'https://app.beckstage.music/signup?start=artist',
  signupRepresentation: 'https://app.beckstage.music/signup?start=representation',
  login: 'https://app.beckstage.music/login',
  email: 'hello@beckstage.music',
  instagram: 'https://www.instagram.com/beckstage.music/',
  /* The store pages. A store with no link yet: its badge opens /app in the
     app band, and is left out on /app itself. */
  appStore: null as string | null,
  googlePlay: 'https://play.google.com/store/apps/details?id=music.beckstage.app' as string | null,
  /* Pages of this site. */
  howItWorks: '/how-it-works',
  managers: '/managers-and-agents',
  artists: '/artists',
  crew: '/crew',
  pricing: '/pricing',
  /* /pricing opens on a tab by its address. */
  pricingArtists: '/pricing#artists',
  pricingManagers: '/pricing#managers',
  pricingCrew: '/pricing#crew',
  privacy: '/privacy',
  /* The files the build makes from the example show (the app's own exporters). */
  daySheetFile: '/files/the-sundowners-aurora-hall-day-sheet.pdf',
  accountsPdf: '/files/the-sundowners-aurora-hall-accounts.pdf',
  accountsXlsx: '/files/the-sundowners-aurora-hall-accounts.xlsx',
  /* Not linked from any page: the Instagram post on a show's accounts (How a
     Show Runs 02) sends these by DM. A smaller show of the same band, so the
     post doesn't speak only to bands on €6,000: Lantern Room, Dresden (venue
     and street invented), Fri 15 May 2026. €2,000 − €350 crew fees − €150 on
     the road = €1,500; − 15% of net = €225; = €1,275 ÷ 3 = €425 each, and Ada
     and Jonah get back €90 and €60. Made with the app's own exporter. */
  lanternAccountsPdf: '/files/the-sundowners-lantern-room-accounts.pdf',
  lanternAccountsXlsx: '/files/the-sundowners-lantern-room-accounts.xlsx',
  whoSeesWhat: '/who-sees-what',
  appPage: '/app',
  contact: '/contact',
  deleteAccount: '/delete-account',
};

export const mailto = (subject?: string) =>
  `mailto:${LINKS.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

/* ---- Navigation ---------------------------------------------------------- */

export const AUDIENCES = [
  { id: 'managers', label: 'Managers and booking agents', href: LINKS.managers },
  { id: 'artists', label: 'Artists and bands', href: LINKS.artists },
  { id: 'crew', label: 'Crew and tour managers', href: LINKS.crew },
] as const;

export const NAV = {
  howItWorks: { label: 'How it works', href: LINKS.howItWorks },
  whoFor: { label: 'Who it’s for' },
  pricing: { label: 'Pricing', href: LINKS.pricing },
  invite: { label: 'Got an invite?', href: LINKS.crew },
  login: { label: 'Log in', href: LINKS.login },
  signup: { label: 'Create free account', href: LINKS.signup },
};

/* ---- Meta ---------------------------------------------------------------- */

export const META = {
  title: 'Beckstage · Tour production and accounting',
  description: 'The day sheet, the crew and the money for every show, shared by artists, managers, agents and crew. Free to start. Being invited is always free.',
};

/* ---- 1 · Hero ------------------------------------------------------------ */

/* The question and the two doors are the sign-up's own step 1, in its order:
   neither door leads. Each opens the account step of its path. */
export const START = {
  question: 'Where do you want to start?',
  doors: [
    { id: 'artist', name: 'Artist / Touring Crew', desc: 'Artists, tour managers & other crew members', href: LINKS.signupArtist },
    { id: 'representation', name: 'Artist Representation', desc: 'Booking agents and managers', href: LINKS.signupRepresentation },
  ],
  free: 'Your account is free. No card.',
} as const;

export const HERO = {
  /* The title in two halves: the second is in the hero's orange. */
  h1: ['Every show,', 'from booked to books closed.'],
  sub: 'Tour production and accounting, with artists, managers, agents and crew on the same page.',
  /* One show, three views: the label over each. A phone shows the middle one alone. */
  views: { manager: 'Manager', tourManager: 'Tour manager', musician: 'Musician' },
  link: { label: 'See a show, start to finish', href: LINKS.howItWorks },
};

/* ---- 2 · One show -------------------------------------------------------- */

/* Four moments of one show. `loop` is how long the moment's fragment plays,
   in ms, which is also how long its bar takes to fill. `intro` is one
   sentence in three parts: the middle one is in the hero's orange. */
export const ONE_SHOW = {
  label: 'One show',
  intro: ['Beckstage is where artists, managers, agents and crew come together, making show and tour production', 'as easy for everyone involved', 'as it always should have been.'],
  moments: [
    { id: 'invites', label: 'When the show is booked', line: 'The artist and crew said yes, knowing their role and their fee.', loop: 9900 },
    { id: 'day', label: 'Before the show', line: 'The day sheet lands on everyone’s phone. Nobody sent it.', loop: 7400 },
    { id: 'venue', label: 'Show day', line: 'Which door, where to park, who to ask for. Nobody calls the agent from the van.', loop: 6300 },
    { id: 'books', label: 'After the show', line: 'Books closed. On to the next one.', loop: 6300 },
  ],
  link: { label: 'See a show, start to finish', href: LINKS.howItWorks },
} as const;

export type MomentId = (typeof ONE_SHOW.moments)[number]['id'];

/* ---- The example show ------------------------------------------------------
   Every picture on the home shows this one show, invented, with these figures
   (briefing, "O concerto de exemplo"; the date moved to Sat 12 Sep 2026, a
   Saturday, on Filipe's call). The names nobody gave are ours, the same in
   every picture: listed in the handoff. The address is invented too: there
   is no Auroraufer in Berlin. It is also in the day sheet and the accounts
   PDF (public/files) and in public/img/day-sheet-p1.jpg, so changing it means
   making those again. So is the hotel on the itinerary (Parkside Hotel,
   src/components/app/show.ts), and so are the venue's two contacts: Mia
   Schulz, who advanced the show, and Jonas Becker, at the stage door on the
   day (Filipe, 2026-12-09: a plain hotel name, no street or bridge names
   that mean nothing outside Berlin, two contacts at the venue). The hotel and the dinner are the promoter's:
   neither is an expense. Six expenses (Filipe, 2026-12-09: never crew fees
   alone): the three crew fees, 300 + 200 + 250, and what three people bought
   on the road, diesel 115 (Ada), backline rental 65 (Jonah;
   Filipe, 2026-12-14: was drumheads), gaffer tape 30 (Sam).
   Amounts add up: 6,000 − 960 = 5,040; − 900 commission = 4,140;
   ÷ 3 members = 1,380. The Instagram posts use the same figures. */
export const SHOW = {
  artist: 'The Sundowners',
  venue: 'Aurora Hall',
  city: 'Berlin',
  address: 'Auroraufer 12, 10179 Berlin, Germany',
  representation: 'Halden Artists',
  manager: 'Clara Weiss',
  tourManager: 'Sam Ortega',
  band: ['Ada Moreau', 'Felix Brandt', 'Jonah Reyes'],
  crew: {
    sound: { name: 'Lena Hoffmann', role: 'Sound Engineer', fee: '€300' },
    driver: { name: 'Piotr Nowak', role: 'Driver', fee: '€200' },
    musician: { name: 'Ruben Silva', role: 'Musician', fee: '€250' },
  },
  contact: { name: 'Jonas Becker', role: 'Stage Manager' },
  production: { name: 'Mia Schulz', role: 'Production Manager' },
  /* Halden Artists' other artists and their dates (the audience pages): today
     is Mon 31 Aug 2026, so the example show is in 12 days. Venues invented. */
  roster: ['Glass Harbour', 'Nadia Moreno', 'The Sundowners'],
  bookings: [
    { date: '2026-09-04', artist: 'Glass Harbour', venue: 'De Kade', city: 'Amsterdam', hold: false },
    { date: '2026-09-11', artist: 'Nadia Moreno', venue: 'Teatro Lumen', city: 'Madrid', hold: true },
    { date: '2026-09-12', artist: 'The Sundowners', venue: 'Aurora Hall', city: 'Berlin', hold: false },
    { date: '2026-09-18', artist: 'Glass Harbour', venue: 'Salle Rivière', city: 'Brussels', hold: true },
    { date: '2026-09-19', artist: 'The Sundowners', venue: 'Kesselwerk', city: 'Munich', hold: true },
    { date: '2026-09-26', artist: 'The Sundowners', venue: 'Halle Nord', city: 'Hamburg', hold: false },
    { date: '2026-10-03', artist: 'Nadia Moreno', venue: 'Sala Faro', city: 'Barcelona', hold: false },
    { date: '2026-10-10', artist: 'Glass Harbour', venue: 'Studio Vier', city: 'Vienna', hold: true },
    { date: '2026-10-17', artist: 'The Sundowners', venue: 'Werkhalle', city: 'Cologne', hold: false },
  ],
  /* The Sound Engineer's address in the invite email. */
  soundEmail: 'lena.hoffmann@example.com',
} as const;

/* What the four fragments show: pieces of the app as it is, with the example
   show. The avatar and the `Accepted` mark on an invite are the site's only
   additions to the app. */
export const FRAGMENTS = {
  invites: {
    eyebrow: 'The offer',
    feeNote: 'Fixed fee · this booking',
    decline: 'Decline',
    accept: 'Accept invite',
    accepted: 'Accepted',
    /* The member of the band sees Artist earnings alone (the app no longer
       carries the note under it). */
    earnings: { title: 'Artist earnings' },
    people: [
      { role: 'Sound Engineer', icon: 'speaker', fee: '€300', avatar: '/avatars/crew-foh.webp' },
      { role: 'Driver', icon: 'truck', fee: '€200', avatar: '/avatars/crew-driver.webp' },
      // A member of the band: paid from what the booking earns, so no fee.
      { role: 'Musician', icon: 'music', fee: null, avatar: '/avatars/user-4.webp' },
    ],
  },
  /* The driver's own day: four of the itinerary's six items, one of each
     type (the soundcheck and the show aren't theirs). Four rows is what the
     stage holds with Load-in open. The six are in src/components/app/show.ts. */
  day: {
    filters: [{ label: 'All items', n: 6, active: false }, { label: 'Mine', n: 4, active: true }],
    band: { date: 'Sat 12 Sep', tag: 'Day of show' },
    items: [
      { id: 'travel', start: '09:30', end: '12:15', title: 'Travel to Berlin', place: 'Leipzig → Aurora Hall', kind: 'travel',
        who: ['/avatars/crew-driver.webp', '/avatars/crew-tm.webp', '/avatars/crew-foh.webp', '/avatars/user-4.webp'] },
      { id: 'checkin', start: '13:00', end: '', title: 'Check in Hotel', place: 'Parkside Hotel, Berlin', kind: 'housing',
        who: ['/avatars/crew-driver.webp', '/avatars/crew-tm.webp', '/avatars/crew-foh.webp', '/avatars/user-4.webp'] },
      { id: 'loadin', start: '15:00', end: '', title: 'Load-in', place: 'Aurora Hall, Berlin', kind: 'event',
        who: ['/avatars/crew-tm.webp', '/avatars/crew-foh.webp', '/avatars/crew-driver.webp'] },
      { id: 'dinner', start: '19:00', end: '20:00', title: 'Dinner', place: 'Aurora Hall, Berlin', kind: 'meal',
        who: ['/avatars/user-4.webp', '/avatars/crew-foh.webp', '/avatars/crew-tm.webp', '/avatars/crew-driver.webp'] },
    ],
    /* The one item that opens. */
    open: {
      item: 'loadin',
      location: { label: 'Location', address: 'Auroraufer 12, 10179 Berlin', action: 'Open in maps' },
      notes: { label: 'Notes', text: 'Rear dock, through the gate on the river side. Ask for Jonas at the stage door.' },
      attachments: { label: 'Attachments · 1', file: 'Aurora Hall – Stage plot.pdf' },
    },
  },
  venue: {
    notes: [
      { icon: 'truck', label: 'Load in / load out', text: 'Rear dock, through the gate on the river side. Ask for Jonas at the stage door.' },
      { icon: 'parking', label: 'Parking', text: 'One van in the courtyard.' },
    ],
    contact: { name: 'Jonas Becker', role: 'Stage Manager', phone: '+49 30 5557 2194', action: 'Call' },
    rider: { name: 'Aurora Hall – Tech Rider.pdf', size: '1.2 MB', action: 'Download' },
  },
  books: {
    title: 'Accounting',
    /* The fee leads; the rest of the open summary is quieter. */
    summaryOpen: { lead: '€6,000 fee', rest: ' · 6 expenses · €5,040 net' },
    summaryLocked: '€5,040 net',
    rows: [
      { op: '', label: 'Total fee', sub: 'Flat Fee', amount: '€6,000', kind: 'row' },
      { op: '−', label: 'Expenses', sub: '6 items', amount: '€960', kind: 'row' },
      { op: '=', label: 'After expenses', sub: '', amount: '€5,040', kind: 'subtotal' },
      { op: '−', label: 'Commissions', sub: '1 recipient', amount: '€900', kind: 'row' },
      { op: '=', label: 'Artist earnings', sub: '', amount: '€4,140', kind: 'accent' },
    ],
    band: 'Books still open — close to lock.',
    close: 'Close & lock',
    locked: 'LOCKED · 13 SEP',
  },
} as const;

/* ---- 3 · Everyone you invite joins free ----------------------------------- */

export const INVITED = {
  h2: 'Everyone you invite joins free.',
  lines: [
    'They get an email with the show, their role and their fee.',
    'They say yes in their browser. Nothing to install, nothing to pay.',
    'From then on, the day sheet is on their phone, for your show and for every other artist they work with.',
  ],
  link: { label: 'See what your crew gets', href: LINKS.crew },
};

/* ---- 4 · The money -------------------------------------------------------- */

/* The last line says Beckstage makes no payments: it is never left out. */
export const MONEY = {
  h2: 'Nobody asks who’s owed what.',
  lines: [
    'Every fee and every expense is on the show, receipt attached.',
    'When the books close, the earnings are split the way the band agreed.',
    'Between any two people, one number says who owes whom.',
  ],
  record: 'Beckstage keeps the record. You settle the way you do today.',
};

/* ---- 5 · Who's Beckstage for? --------------------------------------------- */

/* Each card is one link, to that audience's page: no link text of its own. */
export const AUDIENCE = {
  h2: 'Who’s Beckstage for?',
  items: [
    { ...AUDIENCES[0], line: 'Your artists and their crew get the day sheet and their fee, without you forwarding a thing.' },
    { ...AUDIENCES[1], line: 'You always get the latest day sheet, and you’re told when it changes. You see the fee, the expenses and what you earn, on every show.' },
    { ...AUDIENCES[2], line: 'Your call times and your fees, for every artist you work with, in one account.' },
  ],
};

/* ---- 6 · In their words --------------------------------------------------- */

/* Real messages from people who use Beckstage, whole, signed with the
   person's role and nothing else: no name, no portrait, no logo. A quote
   shows only once its author has authorized it. All three are (Filipe,
   2026-12-05). */
export const QUOTES_LABEL = 'In their words';
export const QUOTES = [
  { quote: 'I booked 23 dates in two weeks. Just because I wasn’t worrying about pre-production, roadbooks and the money.', role: 'Artist manager', authorized: true },
  { quote: 'I don’t send roadbooks anymore. It’s sooo good.', role: 'Booking agent', authorized: true },
  { quote: 'Beckstage on my laptop is incredible. On tour, I’ll only need the app.', role: 'Tour manager', authorized: true },
];

/* ---- 7 · Before you start ------------------------------------------------- */

/* Six questions, six answers, all in view. `link` is a link under the answer;
   the address in the last answer is a link too. */
export const BEFORE = {
  h2: 'Before you start',
  items: [
    { q: 'Is it really free?', a: 'Yes. The free plan has every feature and covers three upcoming shows at a time. For managers and agents, that’s with one artist. Pro takes those limits away.' },
    { q: 'Do the people I invite pay?', a: 'No. Being invited is always free, and they can answer from their browser.' },
    { q: 'Who sees the money?', a: 'Each person sees their own fee. The rest depends on their part in the show.', link: { label: 'Who sees what', href: LINKS.whoSeesWhat } },
    { q: 'Do I have to move my whole calendar in?', a: 'No. Start with your next show.' },
    { q: 'Can I get my data out?', a: 'Yes. Day sheets, accounts and statements export to PDF and Excel.' },
    { q: 'Can someone help me set up?', a: 'Yes. Email hello@beckstage.music and we’ll set up your first show with you.' },
  ] as { q: string; a: string; link?: { label: string; href: string } }[],
};

/* ---- 8 · The price, in one line ------------------------------------------- */

export const PRICE_LINE = {
  line: 'Free with up to three upcoming shows at a time. Pro from €24 a month.',
  link: { label: 'See pricing', href: LINKS.pricing },
};

/* ---- 9 · Close ------------------------------------------------------------ */

/* The home's close: the doors again, as in the hero. */
export const HOME_CLOSE = {
  h2: 'Start with your next show.',
  invite: { label: 'Got an invite?', href: LINKS.crew },
};


/* ---- The audience pages (briefing "as três páginas de audiência", 2026-12) --
   Lines marked `same as the home` repeat the home on purpose: don't vary them. */

export const NO_CARD = 'No card.';
export const CREATE_ACCOUNT = 'Create free account';

export const MANAGERS = {
  meta: {
    title: 'Beckstage for managers and booking agents',
    description: 'Every show of every artist you work with: the day sheet, the crew and your commission. Your artists and their crew join free.',
  },
  hero: {
    label: 'For managers and booking agents',
    h1: 'Stop sending day sheets.',
    // Same as the home's card.
    sub: 'Your artists and their crew get the day sheet and their fee, without you forwarding a thing.',
    href: LINKS.signupRepresentation,
    link: { label: 'See a show, start to finish', href: LINKS.howItWorks },
  },
  changes: {
    label: 'What changes',
    items: [
      { title: 'Every artist’s shows in one calendar.', line: 'Confirmed dates and holds, as a list or a month. Filter by artist and the month shows their free days.' },
      { title: 'Your commission is on every show.', line: 'Net or gross, show by show. When the books close, it’s in your balance.' },
      { title: 'One number with each artist.', line: 'It says who owes whom. The statement behind it exports to PDF and Excel.' },
      { title: 'Your team works the same shows.', line: 'Add your colleagues, each with their own role.' },
      { title: 'You don’t have to run the day.', line: 'On any show, hand the production and the crew to the artist or their tour manager. The accounts stay with you.' },
    ],
  },
  invited: {
    h2: 'Your artists and their crew join free.',
    // Same as the home.
    lines: ['They say yes in their browser. Nothing to install, nothing to pay.'],
    links: [
      { label: 'See what your artists get', href: LINKS.artists },
      { label: 'See what your crew gets', href: LINKS.crew },
    ],
  },
  notYet: {
    h2: 'Your artist doesn’t have to be on Beckstage yet.',
    steps: [
      { title: 'Add your next show.', line: 'Date, venue, on hold or confirmed. Pick the artist, or add them by name.' },
      { title: 'Set it up.', line: 'Crew, itinerary, venue, fee. Nobody gets an email yet.' },
      { title: 'Invite the artist.', line: 'When they accept, the show is already there, and the crew get their invites.' },
    ],
  },
  // Two of the home's three, whole.
  quotes: ['Booking agent', 'Artist manager'],
  price: {
    h2: 'Free with one artist. Pro from €25 a month.',
    lines: [
      'Free has every feature and covers three upcoming shows at a time.',
      'Pro is €25 a month for your first two artists. Each artist after that adds €5 or less.',
      'No seats. Your whole team is included, on Free too.',
      'Your first 30 days are on Pro. After that you stay, or go back to Free with everything kept.',
    ],
    link: { label: 'See pricing', href: LINKS.pricingManagers },
  },
  help: {
    h2: 'We’ll set up your first show with you.',
    button: { label: 'Email hello@beckstage.music', href: `mailto:${LINKS.email}` },
  },
  before: {
    h2: 'Before you start',
    items: [
      { q: 'Does the artist see my commission?', a: 'Yes. An artist’s members see the full accounts of their own shows, commission included. Hired crew see only their own fee.' },
      { q: 'Do my artists see each other’s shows?', a: 'No. An artist sees their own shows and their own accounts, never another artist’s.' },
      { q: 'Do my artists need a plan?', a: 'No. An artist’s plan only counts the shows they create themselves. The ones you create count on yours.' },
      { q: 'What if the artist already has a manager, or another agent?', a: 'They can have both. An artist can work with a manager and with booking agents, each for their own territory.' },
      { q: 'Do I have to bring my whole roster in?', a: 'No. Start with one artist and their next show.' },
    ] as { q: string; a: string; link?: { label: string; href: string } }[],
  },
  close: {
    h2: 'Start with your next show.',
    href: LINKS.signupRepresentation,
    link: { label: 'Got an invite?', href: LINKS.crew },
  },
};

export const ARTISTS = {
  meta: {
    title: 'Beckstage for artists and bands',
    description: 'Run your own shows: the day sheet on everyone’s phone, the crew, and every show’s earnings split the way the band agreed. Free with up to three upcoming shows.',
  },
  hero: {
    label: 'For artists and bands',
    h1: 'Nobody asks you what time load-in is.',
    sub: 'The whole band and crew have the day sheet on their phones, and every show’s earnings are split the way you agreed.',
    href: LINKS.signupArtist,
    link: { label: 'See a show, start to finish', href: LINKS.howItWorks },
  },
  changes: {
    label: 'What changes',
    items: [
      { title: 'Everyone on the show said yes.', line: 'Invite the band and the crew. Each one accepts their role, and the crew their fee.' },
      { title: 'The schedule is on everyone’s phone.', line: 'Travel, housing, soundcheck, show. Change a time and nobody needs a new PDF.' },
      { title: 'The month shows your free days.', line: 'Confirmed dates and holds, synced with Google or Apple Calendar.' },
    ],
  },
  money: {
    h2: 'Who fronted what, and who gets what.',
    lines: [
      // Same as the home.
      'Every fee and every expense is on the show, receipt attached.',
      'Whoever bought the fuel is owed it back before anything is split.',
      'When the books close, you choose: the band is paid as one, or each member gets their share.',
      'Between the band and each person, one number says who owes whom.',
    ],
    // Same as the home: never left out.
    record: 'Beckstage keeps the record. You settle the way you do today.',
  },
  withManager: {
    h2: 'Working with a manager or a booking agent?',
    lines: [
      // Same as the home's card.
      'You always get the latest day sheet, and you’re told when it changes. You see the fee, the expenses and what you earn, on every show.',
      'Not on Beckstage yet? You can invite them yourself.',
    ],
    link: { label: 'See what managers and agents get', href: LINKS.managers },
  },
  invited: {
    // Both lines the same as the home.
    h2: 'Everyone you invite joins free.',
    lines: ['They say yes in their browser. Nothing to install, nothing to pay.'],
    links: [{ label: 'See what your crew gets', href: LINKS.crew }],
  },
  price: {
    h2: 'Free with three upcoming shows. Pro is €24 a month.',
    lines: [
      'Free has every feature and covers three upcoming shows at a time.',
      'Pro is €24 a month, or €240 a year, for the whole band. No seats.',
      'Shows your manager or agent adds don’t count on your plan.',
      'Your first 30 days are on Pro. After that you stay, or go back to Free with everything kept.',
    ],
    link: { label: 'See pricing', href: LINKS.pricingArtists },
  },
  before: {
    h2: 'Before you start',
    items: [
      { q: 'We’re a band. Whose account is it?', a: 'Each of you has your own account, and the band is an artist you all belong to. Any member can run its shows.' },
      { q: 'I’m a solo artist. Does it work for me?', a: 'Yes. You’re an artist with one member, and your session musicians and crew join each show.' },
      { q: 'Do the members see each other’s money?', a: 'Only the band’s. Every member sees the full accounts of every show. Each member’s own balance is private. Hired crew see only their own fee.' },
      { q: 'Can we split differently on each show?', a: 'Yes. The split is chosen show by show, when its books close.' },
      { q: 'Do we have to move all our dates in?', a: 'No. Start with your next show.' },
    ] as { q: string; a: string; link?: { label: string; href: string } }[],
  },
  close: {
    h2: 'Start with your next show.',
    href: LINKS.signupArtist,
    link: { label: 'Got an invite?', href: LINKS.crew },
  },
};

export const CREW = {
  meta: {
    title: 'Beckstage for crew and tour managers',
    description: 'Invited to a show on Beckstage? It’s free for you. See your role and your fee, answer from your browser, and get the day sheet on your phone.',
  },
  /* The top answers whoever just got an invite. No account button here: an
     invite is tied to an account only through the link in its email. */
  hero: {
    label: 'For crew and tour managers',
    h1: 'Got an invite?',
    sub: 'Someone you work with runs their shows on Beckstage. Being invited is always free.',
    // Text, not a link.
    answer: 'To answer, use the link in your email.',
  },
  open: {
    h2: 'Nothing happens until you answer.',
    steps: [
      { title: 'Open the link in the email.', line: 'You see the show, your role and your fee before you create anything.' },
      { title: 'Create your account to answer.', line: 'No card, nothing to install.' },
      { title: 'Accept or decline.', line: 'If you accept, the show is in your account, with the schedule, the venue and who to ask for.' },
    ],
  },
  gets: {
    // Same as the home's card.
    h2: 'Your call times and your fees, for every artist you work with, in one account.',
    items: [
      { title: 'The day sheet on your phone is always the latest one.', line: 'When something changes, you’re told. With no signal, it’s still there.' },
      { title: 'You know your fee before you say yes.', line: 'It’s on the invite, next to your role.' },
      { title: 'Bought something for the show? Photograph the receipt.', line: 'It goes straight onto the show’s accounts.' },
      // The record line is never left out.
      { title: 'The day after the show, your balance says what you’re owed.', line: 'Your fee and what you bought, in one number with whoever organized. Beckstage keeps the record. You settle the way you do today.' },
      { title: 'Your shows are in your own calendar.', line: 'They sync with Google or Apple Calendar.' },
    ],
  },
  tourManagers: {
    h2: 'Running the day? The production can be yours.',
    lines: [
      'Whoever organizes the show can put you in charge of the itinerary, the venue and the crew.',
      'The day sheet exports as a PDF, ready to send to the venue.',
    ],
  },
  // One of the home's three, whole.
  quotes: ['Tour manager'],
  before: {
    h2: 'Before you answer',
    items: [
      { q: 'What is Beckstage?', a: 'Where the people on a show share its day sheet, its crew and its money. Whoever invited you organizes their shows here.', link: { label: 'Contact', href: LINKS.contact } },
      { q: 'Do I pay anything?', a: 'No. Being invited is always free. No card, no trial.' },
      { q: 'Do I need the app?', a: 'No. You can answer and follow the show in your browser. The app is there for the road.' },
      { q: 'Who sees my fee and my phone number?', a: 'Your fee: you, the artist’s members and whoever organizes the show. Your phone and email: the people on the same show. Nobody else.' },
      { q: 'Who can find me on Beckstage?', a: 'You decide when you create your account: anyone on Beckstage, your working circle, or only people you’ve worked with.' },
      { q: 'Can I leave a show after I accept?', a: 'Yes. You can leave a show yourself until it’s been played.' },
      { q: 'Can I delete my account?', a: 'Yes, from Settings.', link: { label: 'Delete your account', href: LINKS.deleteAccount } },
    ] as { q: string; a: string; link?: { label: string; href: string } }[],
  },
  others: {
    h2: 'Your other artists can be here too.',
    line: 'If a band or a manager you work with still sends the day sheet as a PDF, send them this.',
    copy: 'Copy link',
    copied: 'Link copied',
    // What the button copies: the home.
    url: 'https://beckstage.music/',
  },
  close: {
    h2: 'No invite yet?',
    line: 'Create your account and send your @username to whoever books you. They add you to the show with it.',
    href: LINKS.signupArtist,
  },
};

/* ---- How it works (/how-it-works) -------------------------------------- */

export const HOW = {
  meta: {
    title: 'How Beckstage works · A show, start to finish',
    description: 'One show on Beckstage, from the day it’s booked to the day its books close: the crew, the itinerary, the day sheet, the money and the balance.',
  },
  hero: {
    label: 'How it works',
    h1: 'A show, start to finish.',
    // The date is the example show's (Sat 12 Sep 2026), on Filipe's call.
    sub: 'The Sundowners play Aurora Hall, Berlin, on Saturday 12 September. This is that show on Beckstage, from the day it’s booked to the day its books close.',
    small: 'The band is made up. The screens are the app.',
  },
  /* The first four labels are the home's One show labels. The titles of 7
     and 9 are the home's money lines. */
  groups: [
    { id: 'booked', label: 'When the show is booked', steps: [
      { n: 1, title: 'It starts with a date and a venue.', line: 'On hold or confirmed. If the artist already has a show that day, you’re told before you save.' },
      { n: 2, title: 'Everyone is invited with their role and their fee.', line: 'By email or @username. The people from the artist’s last show are one tap away, with what was agreed then. Each one accepts or declines.' },
    ] },
    { id: 'before', label: 'Before the show', steps: [
      { n: 3, title: 'The itinerary is written once, for everyone.', line: 'Travel, housing, meals and the day’s times, each with who’s on it. On a tour, the days before and after are right there.' },
      { n: 4, title: 'Load-in, parking and contacts are on the show.', line: 'With the riders and the backline. Played the room before? Its contacts are already there.' },
      { n: 5, title: 'The day sheet is one tap.', line: 'A PDF of the itinerary, the crew, the contacts and the venue notes, for anyone who isn’t on Beckstage.',
        links: [{ label: 'Download this show’s day sheet', href: LINKS.daySheetFile }] },
    ] },
    { id: 'day', label: 'Show day', steps: [
      { n: 6, title: 'The phone opens on today’s show.', line: 'What’s next, at what time, and who to call. It’s there even with no signal.' },
    ] },
    { id: 'after', label: 'After the show', steps: [
      { n: 7, title: 'Every fee and every expense is on the show, receipt attached.', line: 'The crew add what they bought themselves. Commissions are set on each show, net or gross.',
        links: [{ label: 'Who sees what', href: LINKS.whoSeesWhat }] },
      { n: 8, title: 'Closing the books splits the earnings.', line: 'The band is paid as one, or each member gets their share. Once the books are closed, the numbers don’t change.',
        download: { label: 'Download this show’s accounts', files: [{ label: 'PDF', href: LINKS.accountsPdf }, { label: 'Excel', href: LINKS.accountsXlsx }] } },
      { n: 9, title: 'Between any two people, one number says who owes whom.', line: 'Every movement shows the balance after it. Beckstage keeps the record. You settle the way you do today.' },
    ] },
    { id: 'next', label: 'On to the next one', steps: [
      { n: 10, title: 'The month shows what’s free.', line: 'Confirmed dates and holds, synced with Google or Apple Calendar. At the end of the year, the shows, the fees and the earnings are already added up.' },
    ] },
  ] as { id: string; label: string; steps: { n: number; title: string; line: string; links?: { label: string; href: string }[]; download?: { label: string; files: { label: string; href: string }[] } }[] }[],
  /* After Show day. */
  mid: { href: LINKS.signup },
  close: { h2: 'Start with your next show.', invite: { label: 'Got an invite?', href: LINKS.crew } },
};

/* ---- Who sees what (/who-sees-what) --------------------------------------- */

export const WHO = {
  meta: {
    title: 'Who sees what on Beckstage',
    description: 'Who sees the fees, the commissions, the accounts and your phone number on a Beckstage show, role by role.',
  },
  h1: 'Who sees what',
  sub: 'Everyone sees their own fee. The rest depends on their part in the show.',
  open: {
    h2: 'Who can open a show',
    lines: [
      'The crew who accepted, the artist’s members, whoever organizes it, the artist’s manager, and a booking agent with a commission on it.',
      'Invited and haven’t answered yet? You see the artist, the date, the venue, your role and your fee. The rest opens when you accept.',
      'Nobody else. A show has no public page.',
    ],
  },
  daySheet: {
    h2: 'The day sheet is the same for everyone on the show',
    lines: [
      'The itinerary, the venue notes, the contacts, the riders and the crew list.',
      'The crew’s phone numbers and emails are shared with the people on that show, and nobody else.',
    ],
  },
  money: {
    h2: 'The money depends on who you are',
    sees: 'Sees',
    notSees: 'Doesn’t see',
    rows: [
      { who: 'Hired crew and session musicians', sees: 'Their own fee, the expenses they added and their receipts.', not: 'The show’s fee, anyone else’s fee, the commissions, how the earnings are split.' },
      { who: 'A tour manager running the production', sees: 'The same as hired crew. Running the day doesn’t open the accounts.' },
      { who: 'The artist’s members', sees: 'The full accounts of every show of their artist: the fee, every expense and receipt, every commission, every crew fee and the split. Also on shows their manager or agent organizes.', not: 'Another artist’s shows.' },
      { who: 'Whoever organizes the show', sees: 'The full accounts. They write them and close the books.' },
      { who: 'The artist’s manager, on a show someone else organizes', sees: 'The full accounts, like the artist’s members.' },
      { who: 'A booking agent with a commission, on a show someone else organizes', sees: 'The fee, the expenses and their own commission.', not: 'Other commissions, what the artist earns, the split.' },
    ] as { who: string; sees: string; not?: string }[],
  },
  balances: {
    h2: 'Balances',
    // Bold lead, then the rest of the sentence.
    lines: [
      { b: 'Your balance is yours.', t: ' Nobody else can open it: not your band, not your manager.' },
      { b: 'A band’s balance', t: ' is seen by its members. ', b2: 'A manager’s or agency’s', t2: ', by its team.' },
      { b: 'Each number is between two sides', t: ', and both see the same movements.' },
    ] as { b: string; t: string; b2?: string; t2?: string }[],
  },
  notYet: {
    h2: 'Shows the artist doesn’t see yet',
    lines: [
      'A manager or agent can set up shows for an artist who hasn’t accepted their invite yet.',
      'Only the manager’s or agent’s team sees them until the artist accepts. The crew added to them are invited then.',
    ],
  },
  profile: {
    h2: 'Your profile',
    lines: [
      'It shows your name, photo, roles and city. Never your email or phone number.',
      'You choose who can find you: anyone on Beckstage, your working circle, or only people you’ve worked with.',
      'Someone who knows your exact @username or email can always invite you.',
    ],
  },
  leaves: {
    h2: 'What leaves Beckstage',
    lines: [
      'The day sheet is a PDF for people who aren’t on Beckstage. It never carries fees, expenses or the split.',
      'An export of a show’s accounts never holds more than your screen does.',
    ],
  },
  team: {
    h2: 'What Beckstage’s own team sees',
    lines: [
      'Nobody at Beckstage has a screen that shows your shows or your money.',
      'The engineers who run the servers can reach the database to keep it working, and for nothing else.',
    ],
  },
  data: {
    h2: 'Where your data is, and how it’s kept',
    lines: [
      'Your shows, accounts and files are stored in the European Union, on Google Cloud in Madrid.',
      'It’s encrypted on its way to Beckstage and where it’s stored.',
      'The database can’t be reached from the internet, and it’s backed up continuously.',
      'Your password never reaches Beckstage. Sign-in is handled by Google.',
    ],
    // The policy's name is the link.
    policy: { pre: 'The rest is in the ', label: 'Privacy and Cookies Policy', post: '.', href: LINKS.privacy },
  },
  take: {
    h2: 'Taking your data, and deleting it',
    lines: [
      'You can export a show’s closed accounts and any statement, as PDF and Excel.',
      'For a copy of all your personal data, email hello@beckstage.music.',
      'You can delete your account in Settings.',
    ],
    link: { label: 'What’s removed and what stays', href: LINKS.deleteAccount },
  },
  close: { line: 'Something here isn’t clear? Email hello@beckstage.music', href: LINKS.signup },
};

/* ---- Contact (/contact) ----------------------------------------------------- */

export const CONTACT = {
  meta: { title: 'Beckstage · Contact', description: 'Email hello@beckstage.music. We’ll set up your first show with you.' },
  h1: 'Contact',
  button: { label: 'Email hello@beckstage.music', href: `mailto:${LINKS.email}` },
  /* The offer of help, as a question and its answer (Filipe's wording). */
  help: { q: 'Can Beckstage help me set up my first show?', a: 'Yes. We’ll set up your first show with you. Just say so in your email.' },
  links: [
    { label: 'Instagram', href: LINKS.instagram, external: true },
    { label: 'Got an invite?', href: LINKS.crew },
  ],
};

/* ---- Get the app (/app) ------------------------------------------------------ */

export const APP_PAGE = {
  meta: {
    title: 'Beckstage · Get the app',
    description: 'Beckstage for iPhone and Android: the day sheet with no signal, your invites as notifications, and receipts straight from the camera.',
  },
  label: 'Get the app',
  h1: 'Take Beckstage on the road.',
  sub: 'For iPhone and Android. Same account, same shows.',
  qr: 'Scan with your phone',
  lines: [
    'The day sheet is there even with no signal.',
    'Invites and changes reach you as notifications.',
    'Photograph a receipt and it’s on the show’s accounts.',
  ],
  quote: ['Tour manager'],
  newTo: { h2: 'New to Beckstage?', line: 'Create your account here, then log in on the app.', href: LINKS.signup },
};

/* ---- Delete your account (/delete-account) ---------------------------------------- */

export const DELETE = {
  meta: { title: 'Beckstage · Delete your account', description: 'How to delete your Beckstage account, what is removed and what stays.' },
  h1: 'Delete your account',
  maker: 'Beckstage is made by Beckstage Technologies, Lda.',
  how: {
    h2: 'How',
    lines: [
      'Open Beckstage, go to Settings and choose Delete account. You confirm with your password.',
      'Can’t log in? Email hello@beckstage.music from the address of your account.',
    ],
  },
  happens: {
    h2: 'What happens',
    items: [
      { title: 'Your account stays recoverable for 30 days.', line: 'Log in during that time and you can keep it. After that, the deletion is permanent.' },
      { title: 'Your personal data is removed.', line: 'Name, photo, email, phone and roles. You no longer appear in search and can’t be invited.' },
      { title: 'Your work history stays, without your name.', line: 'Shows, expenses and settled amounts you were part of stay for the people you worked with, under “Deleted user”.' },
      { title: 'What only you used is deleted.', line: 'Artists and agencies where you’re the only member, and shows nobody else is on.' },
    ],
  },
  know: {
    h2: 'Two things to know',
    lines: [
      'If you’re the only admin of an agency that has other members, make someone else an admin first.',
      'Money still owed doesn’t stop the deletion. The record stays for the other person.',
    ],
  },
  policy: { pre: 'For anything else about your data, see the ', label: 'Privacy and Cookies Policy', post: '.', href: LINKS.privacy },
};

/* ---- Pricing ------------------------------------------------------------ */

export type Feat = string | { t: string; cap: string };
export interface Plan {
  name: string; for: string; mo: number; yr: number;
  featured?: boolean; badge?: string; feats: Feat[]; cta: string; href: string;
}

export const PRICING = {
  meta: {
    title: 'Beckstage · Pricing',
    description: 'Free with every feature and up to three upcoming shows. Pro from €24 a month. Everyone you invite joins free.',
  },
  h1: 'Pricing',
  lead: 'Every feature, from your first show.',
  lead2: 'Everyone you invite joins free.',
  billing: { monthly: 'Monthly', yearly: 'Yearly', save: '2 months free' },
  /* Each tab has its own address: /pricing#artists, #managers, #crew. */
  tabs: [
    { id: 'artists', label: 'Artists and bands' },
    { id: 'managers', label: 'Managers and booking agents' },
    { id: 'crew', label: 'Crew and tour managers' },
  ] as const,
  artists: [
    {
      name: 'Artist Free', for: 'For an artist or band running its own shows', mo: 0, yr: 0,
      feats: [
        'Every feature',
        { t: '3 upcoming shows at a time', cap: 'the ones you create' },
        'Unlimited members and crew',
        'Every past show, kept',
        'Shows your manager or agent creates don’t count',
      ],
      cta: 'Create free account', href: LINKS.signupArtist,
    },
    {
      name: 'Artist Pro', for: 'One plan for the whole band', mo: 24, yr: 240, featured: true, badge: 'Unlimited shows',
      feats: ['Everything in Free, plus:', 'Unlimited upcoming shows'],
      cta: 'Start 30 days of Pro', href: LINKS.signupArtist,
    },
  ] as Plan[],
  repFree: {
    name: 'Representative Free', for: 'For a manager or agent with one artist', mo: 0, yr: 0,
    feats: ['Every feature', '1 artist', '3 upcoming shows at a time', 'Unlimited team members', 'Every past show, kept'],
    cta: 'Create free account', href: LINKS.signupRepresentation,
  } as Plan,
  repPro: {
    name: 'Representative Pro', badge: 'Unlimited shows',
    for: 'One rule, no tiers: you pay for the artists you work with on Beckstage.',
    calcLabel: 'Artists you work with',
    feats: [
      'Unlimited upcoming shows',
      'Unlimited team members',
      { t: 'The price follows your roster', cap: 'you pay for an artist from the day they accept, and get credit from the day they leave' },
    ] as Feat[],
    cta: 'Start 30 days of Pro', href: LINKS.signupRepresentation,
  },
  crew: {
    label: 'Crew and tour managers · Free',
    h3: 'Free to work.',
    desc: 'Being invited is always free. No plan to choose, no card, no trial.',
    feats: [
      'Your role and your fee on every invite',
      'The day sheet on your phone',
      'Your expenses, with a photo of the receipt',
      'Your balance with whoever organized',
      'Tour managers: the production, when you’re put in charge',
    ],
    cta: 'Create free account', href: LINKS.signupArtist,
    link: { label: 'Got an invite?', href: LINKS.crew },
  },
  rule: 'An artist counts the upcoming shows it creates. A manager or agent counts the upcoming shows they’re on.',
  rules: [
    { t: 'No seats', d: 'Unlimited members and team on every plan, Free included.' },
    { t: '30 days of Pro', d: 'Every new artist, manager and agent starts there, no card. After that you stay, or go back to Free with everything kept.' },
    { t: 'Going back to Free is clean', d: 'Nothing is deleted or locked. The shows you have stay, and you can keep editing and closing them.' },
    { t: 'No fees on your money', d: 'Beckstage keeps the record and takes no cut. You settle the way you do today.' },
  ],
  before: {
    h2: 'Before you start',
    items: [
      { q: 'Do the people I invite need a plan?', a: 'No. Crew never pay. An artist you invite only needs a plan for the shows they create themselves.' },
      { q: 'What happens at the end of the 30 days?', a: 'You choose: stay on Pro, or go back to Free. Nothing is deleted or locked. The Free limits only apply to new shows and new artists.' },
      { q: 'What counts as an upcoming show?', a: 'A show dated today or later that isn’t cancelled. It counts from the day it’s added until its date passes. Shows that already happened can always be added.' },
      { q: 'Which shows count on my plan?', a: 'An artist counts the upcoming shows it creates. A manager or agent counts the upcoming shows they’re on: as organizer, with a commission, or running the production.' },
      { q: 'How does a band pay for Artist Pro?', a: 'Any member can pay. One plan covers the whole band.' },
      { q: 'Which artists do I pay for, as a manager or agent?', a: 'The ones who have accepted your invite on Beckstage. You pay from the day they accept, and get credit from the day they leave.' },
      { q: 'Is anything locked on Free?', a: 'No. Every feature is on Free. Pro removes the limit on upcoming shows and, for managers and agents, the limit on artists.' },
      { q: 'Can I cancel?', a: 'Yes. Pro stays until the end of the period you paid for. Then you’re on Free, with everything kept.' },
      { q: 'What if I work with more than 60 artists?', a: 'Email hello@beckstage.music.' },
    ] as { q: string; a: string; link?: { label: string; href: string } }[],
  },
};

/** Representative Pro, per month: artists 1–2 = €25 total, then +€5 (3rd–6th),
 *  +€4 (7th–10th), +€3 (11th–20th), +€2 (21st–60th). */
export function repPrice(n: number): number {
  let t = 0;
  for (let i = 1; i <= n; i++) t += i === 1 ? 25 : i === 2 ? 0 : i <= 6 ? 5 : i <= 10 ? 4 : i <= 20 ? 3 : 2;
  return t;
}

export const money = (n: number) => '€' + (Number.isInteger(n) ? n : n.toFixed(2));

/* ---- 10 · App band, 11 · footer -------------------------------------------- */

export const APPS = {
  label: 'GET THE APP',
  line: 'Already on Beckstage? Take it on the road.',
  /* The QR code (desktop only) opens this page. */
  qrHref: 'https://beckstage.music/app',
  legal: 'Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.',
};

export const LEGAL_NAV = [
  { slug: 'privacy', label: 'Privacy and Cookies Policy', href: '/privacy' },
  { slug: 'terms', label: 'Terms and Conditions', href: '/terms' },
] as const;

export const FOOTER = {
  blurb: 'Where live music works.',
  cols: [
    { title: 'Product', links: [
      { label: 'How it works', href: LINKS.howItWorks },
      { label: 'Pricing', href: LINKS.pricing },
      { label: 'Get the app', href: LINKS.appPage },
    ] },
    { title: 'Who it’s for', links: AUDIENCES.map((a) => ({ label: a.label, href: a.href })) },
    { title: 'Company', links: [
      { label: 'Contact', href: LINKS.contact },
      { label: 'Instagram', href: LINKS.instagram, external: true },
    ] },
    { title: 'Legal', links: [
      ...LEGAL_NAV.map((l) => ({ label: l.label, href: l.href, slug: l.slug })),
      { label: 'Who sees what', href: LINKS.whoSeesWhat },
      { label: 'Delete your account', href: LINKS.deleteAccount },
    ] },
  ] as { title: string; links: { label: string; href: string; slug?: string; external?: boolean }[] }[],
  /* The year is the current one: read when the site is built. */
  copyright: (year: number) => `© ${year} Beckstage · Made for the road`,
};
