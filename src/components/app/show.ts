/* The example show as the pictures read it: one source for the web page and
   the phones, so they never disagree. Names and figures from `SHOW`. */
import { SHOW } from '../../data/site';

/* The app's own type colours (constants/itineraryTypes): Travel, Housing, Meal, Event. */
export const TYPE_COLOR = { travel: '#2563a8', housing: '#1f7a6f', meal: '#7d4ea3', event: '#9c4a17' } as const;

const { band, crew, tourManager } = SHOW;
const [ada, felix, jonah] = band;

export interface Item {
  id: string;
  start: string;
  end?: string;
  title: string;
  place: string;
  kind: keyof typeof TYPE_COLOR;
  note?: string;
  who: string[];
}

/* Invented, like the venue and its street: there is no Parkside Hotel in
   Berlin (checked 2026-12-09; avoid Hotel Orion, which exists). It is
   also in the day sheet (public/files) and in public/img/day-sheet-p1.jpg.
   The stay is titled `Hotel` and the place carries the name, so a row reads
   `Check in Hotel` on one line at a phone's width. */
const STAY = 'Hotel';
const HOTEL = 'Parkside Hotel';
const everyone = [tourManager, crew.sound.name, crew.driver.name, ada, felix, jonah];

/* The itinerary's six items, one of each type and the day's times, as the app
   lists them (ItineraryPlannerRow: the place is `compactAddress`, a journey is
   `from → to`). A hotel night is ONE item and two rows: `Check in` on its
   first day, `Check out` on its last (expandAgendaEntries). So the show day
   lists six rows and the day after lists one. */
export const ITEMS: Item[] = [
  { id: 'travel', start: '09:30', end: '12:15', title: 'Travel to Berlin', place: 'Leipzig → Aurora Hall', kind: 'travel',
    who: [crew.driver.name, tourManager, crew.sound.name, ada, felix, jonah] },
  { id: 'checkin', start: '13:00', title: `Check in ${STAY}`, place: `${HOTEL}, Berlin`, kind: 'housing', who: everyone },
  { id: 'loadin', start: '15:00', title: 'Load-in', place: 'Aurora Hall, Berlin', kind: 'event',
    note: 'Rear dock, through the gate on the river side. Ask for Jonas at the stage door.',
    who: [tourManager, crew.sound.name, crew.driver.name] },
  { id: 'soundcheck', start: '17:00', end: '17:45', title: 'Soundcheck', place: 'Aurora Hall, Berlin', kind: 'event',
    who: [crew.sound.name, ada, felix, jonah, crew.musician.name] },
  { id: 'dinner', start: '19:00', end: '20:00', title: 'Dinner', place: 'Aurora Hall, Berlin', kind: 'meal',
    who: [ada, felix, jonah, crew.musician.name, tourManager, crew.sound.name, crew.driver.name] },
  { id: 'show', start: '21:00', end: '22:30', title: 'Show', place: 'Aurora Hall, Berlin', kind: 'event',
    who: [ada, felix, jonah, crew.musician.name, crew.sound.name, tourManager] },
];

/* The day after: the hotel's check-out, and nothing else. */
export const NEXT_ITEMS: Item[] = [
  { id: 'checkout', start: '11:00', title: `Check out ${STAY}`, place: `${HOTEL}, Berlin`, kind: 'housing', who: everyone },
];

export interface Day { band: string; tag?: string; short: string }
export const DAY: Day = { band: 'Sat 12 Sep', tag: 'Day of show', short: 'Sat 12' };
export const NEXT_DAY: Day = { band: 'Sun 13 Sep', short: 'Sun 13' };

/* Counted as the app counts them: items for the summary, the type tabs and
   `All days`; rows for a day. */
export const COUNT = { items: 6, housing: 1, travel: 1, meals: 1, showDay: ITEMS.length, nextDay: NEXT_ITEMS.length };
export const SUMMARY = `${COUNT.items} items across 2 days`;
