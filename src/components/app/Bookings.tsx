/* Halden Artists' bookings on the web (app/(tabs)/bookings/index.tsx, wide):
   the list column beside the selected show's page, and the same column in
   month mode filtered by one artist (BookingsMonthGrid).
   The list column: the header (Bookings, N upcoming, + New), the search with
   the mode switch, the status chip and the artist chips, then the rows by
   month (BookingsMonthHeader, BookingListItem with its Hold chip and stripe). */
import {
  mdiCalendarMonthOutline, mdiChevronDown, mdiChevronLeft, mdiChevronRight, mdiMagnify, mdiMapMarker, mdiPlus,
  mdiViewListOutline, mdiBellOutline,
} from '@mdi/js';
import { SHOW } from '../../data/site';
import { Browser, Initials, Mdi, Phone, TabBar } from './kit';
import { BookingPane, Rail } from './WebBooking';

type Row = (typeof SHOW.bookings)[number];

const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const day = (iso: string) => Number(iso.slice(8, 10));
const month = (iso: string) => Number(iso.slice(5, 7)) - 1;

function ListRow({ b, selected }: { b: Row; selected?: boolean }) {
  return (
    <div className={'ax-bk' + (selected ? ' is-on' : '')}>
      {b.hold ? <i className="ax-bk-stripe"></i> : null}
      <div className="ax-bk-date"><span>{MON[month(b.date)]}</span><b>{day(b.date)}</b></div>
      <div className="ax-bk-text">
        <div className="ax-bk-artist"><span>{b.artist}</span>{b.hold ? <i className="ax-hold">Hold</i> : null}</div>
        <div className="ax-bk-venue"><Mdi d={mdiMapMarker} size={12} color="#6b5d54" /><span>{b.venue}</span></div>
        <div className="ax-bk-city">{b.city}</div>
      </div>
      <Initials name={b.artist} size={40} />
    </div>
  );
}

function Head({ mode, artist }: { mode: 'list' | 'month'; artist: string | null }) {
  const upcoming = SHOW.bookings.length;
  return (
    <div className="ax-bl-head">
      <div className="ax-bl-title">
        <div><div className="ax-bl-h">Bookings</div><div className="ax-bl-cap">{upcoming} upcoming</div></div>
        <span className="ax-cta-sm"><Mdi d={mdiPlus} size={15} color="#fff" />New</span>
      </div>
      <div className="ax-bl-search">
        <span className="ax-bl-field"><Mdi d={mdiMagnify} size={20} color="#6b5d54" /><span>Search artist, venue, city…</span></span>
        <span className="ax-bl-mode"><Mdi d={mode === 'month' ? mdiViewListOutline : mdiCalendarMonthOutline} size={17} color="#c84300" /></span>
      </div>
      {/* The row scrolls sideways; with an artist picked it shows them. */}
      <div className={'ax-bl-chips' + (artist ? ' is-end' : '')}>
        <span className="ax-bl-status">Upcoming<Mdi d={mdiChevronDown} size={14} color="#6b5d54" /></span>
        <i className="ax-bl-div"></i>
        <span className={'ax-bl-chip' + (artist === null ? ' is-on' : '')}>All</span>
        {SHOW.roster.map((a) => <span key={a} className={'ax-bl-chip' + (artist === a ? ' is-on' : '')}>{a}</span>)}
      </div>
    </div>
  );
}

/** The list column, in list mode, all artists, the example show selected. */
export function ListColumn() {
  const groups = [
    { title: 'SEPTEMBER 2026', rows: SHOW.bookings.filter((b) => b.date.startsWith('2026-09')) },
    { title: 'OCTOBER 2026', rows: SHOW.bookings.filter((b) => b.date.startsWith('2026-10')) },
  ];
  return (
    <div className="ax-bl">
      <Head mode="list" artist={null} />
      <div className="ax-bl-list">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="ax-bl-month"><span>{g.title}</span><b>{g.rows.length}</b></div>
            {g.rows.map((b) => <ListRow key={b.date + b.artist} b={b} selected={b.date === '2026-09-12'} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

/** `Manager` on /managers-and-agents: the list beside the example show's page. */
export default function WebBookings() {
  return (
    <Browser width={1280} height={720} url="app.beckstage.music/bookings">
      <div className="ax-web"><Rail /><ListColumn /><BookingPane /></div>
    </Browser>
  );
}

/** The list column in month mode, filtered by The Sundowners: September 2026,
 *  their shows on 12 (confirmed), 19 (hold) and 26 (confirmed); every other
 *  day free. The 12th is selected; its show sits under the grid. */
export function MonthColumn() {
  const artist = 'The Sundowners';
  const shows = SHOW.bookings.filter((b) => b.artist === artist && b.date.startsWith('2026-09'));
  // Monday-first, 6 weeks from Mon 31 Aug.
  const cells = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(2026, 7, 31 + i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { key, day: d.getDate(), outside: d.getMonth() !== 8, show: shows.find((b) => b.date === key) ?? null };
  });
  const picked = shows.find((b) => b.date === '2026-09-12')!;
  return (
    <div className="ax-bl">
      <Head mode="month" artist={artist} />
      <div className="ax-mg">
        <div className="ax-mg-head">
          <span className="ax-mg-title">September 2026</span>
          <span className="ax-mg-today">Today</span>
          <span className="ax-mg-nav"><Mdi d={mdiChevronLeft} size={17} color="#3a312b" /></span>
          <span className="ax-mg-nav"><Mdi d={mdiChevronRight} size={17} color="#3a312b" /></span>
        </div>
        <div className="ax-mg-card">
          <div className="ax-mg-week">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((w, i) => <span key={w} className={i >= 5 ? 'is-we' : ''}>{w.toUpperCase()}</span>)}</div>
          <div className="ax-mg-grid">
            {cells.map((c) => (
              <span key={c.key} className="ax-mg-cell">
                <span className={'ax-mg-ring' + (c.key === '2026-09-12' ? ' is-on' : '')}>
                  <span className={'ax-mg-tile' + (c.outside ? ' is-out' : '') + (c.show ? (c.show.hold ? ' is-hold' : ' is-booked') : '')}>
                    <span className={c.key === '2026-08-31' ? 'is-today' : ''}>{c.day}</span>
                  </span>
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className="ax-mg-day">
          <div className="ax-mg-dayhead">SAT 12 SEP</div>
          <ListRow b={picked} selected />
        </div>
      </div>
    </div>
  );
}

const WEEKDAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** The same list on a phone (bookings/index.tsx, mobile): the header with the
 *  bell and ＋, the search with the mode switch, the filter row, then
 *  BookingCard by month. Clara Weiss's phone. */
export function PhoneBookings() {
  const sept = SHOW.bookings.filter((b) => b.date.startsWith('2026-09'));
  return (
    <Phone>
      <div className="ax-m">
        <div className="ax-pb-head">
          <div className="ax-pb-titles"><div className="ax-bl-h">Bookings</div><div className="ax-bl-cap">{SHOW.bookings.length} upcoming</div></div>
          <span className="ax-pb-bell"><Mdi d={mdiBellOutline} size={20} color="#161616" /></span>
          <span className="ax-pb-plus"><Mdi d={mdiPlus} size={18} color="#fff" /></span>
        </div>
        <div className="ax-pb-search">
          <span className="ax-bl-field ax-pb-field"><Mdi d={mdiMagnify} size={20} color="#6b5d54" /><span>Search artist, venue, city…</span></span>
          <span className="ax-bl-mode"><Mdi d={mdiCalendarMonthOutline} size={17} color="#c84300" /></span>
        </div>
        <div className="ax-bl-chips ax-pb-chips">
          <span className="ax-bl-status">Upcoming<Mdi d={mdiChevronDown} size={14} color="#6b5d54" /></span>
          <i className="ax-bl-div"></i>
          <span className="ax-bl-chip is-on">All</span>
          {SHOW.roster.map((a) => <span key={a} className="ax-bl-chip">{a}</span>)}
        </div>
        <div className="ax-pb-list">
          <div className="ax-bl-month"><span>SEPTEMBER 2026</span><b>{sept.length}</b></div>
          {sept.map((b) => {
            const d = new Date(b.date + 'T00:00:00');
            return (
              <div key={b.date + b.artist} className="ax-pc">
                {b.hold ? <i className="ax-bk-stripe"></i> : null}
                <div className="ax-pc-date"><span>{MON[month(b.date)]}</span><b>{day(b.date)}</b><small>{WEEKDAY[d.getDay()]}</small></div>
                <div className="ax-bk-text">
                  <div className="ax-bk-artist"><span>{b.artist}</span>{b.hold ? <i className="ax-hold">Hold</i> : null}</div>
                  <div className="ax-bk-venue ax-pc-venue"><Mdi d={mdiMapMarker} size={12} color="#6b5d54" /><span>{b.venue}</span></div>
                  <div className="ax-bk-city">{b.city}</div>
                </div>
                <Initials name={b.artist} size={48} />
              </div>
            );
          })}
        </div>
      </div>
      <TabBar active="bookings" person={SHOW.manager} />
    </Phone>
  );
}
