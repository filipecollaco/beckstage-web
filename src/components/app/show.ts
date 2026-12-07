/* The example show as the pictures read it: one source for the web page and
   the phones, so they never disagree. Names and figures from `SHOW`. */
import { SHOW } from '../../data/site';

export const TYPE_COLOR = { travel: '#2563a8', event: '#9c4a17' } as const;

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

/* The day of show, as the itinerary lists it (ItineraryPlannerRow: the place
   is `compactAddress`, a journey is `from → to`). */
export const ITEMS: Item[] = [
  { id: 'travel', start: '09:30', end: '12:15', title: 'Travel to Berlin', place: 'Leipzig → Aurora Hall', kind: 'travel',
    who: [crew.driver.name, tourManager, crew.sound.name, ada, felix, jonah] },
  { id: 'loadin', start: '15:00', title: 'Load-in', place: 'Aurora Hall, Berlin', kind: 'event',
    note: 'Rear dock on the Schillingbrücke side. Ask for Jonas at the stage door.',
    who: [tourManager, crew.sound.name, crew.driver.name] },
  { id: 'soundcheck', start: '17:00', end: '17:45', title: 'Soundcheck', place: 'Aurora Hall, Berlin', kind: 'event',
    who: [crew.sound.name, ada, felix, jonah, crew.musician.name] },
  { id: 'show', start: '21:00', end: '22:30', title: 'Show', place: 'Aurora Hall, Berlin', kind: 'event',
    who: [ada, felix, jonah, crew.musician.name, crew.sound.name, tourManager] },
];

export const DAY = { band: 'Sat 12 Sep', tag: 'Day of show' };
