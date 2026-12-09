/* `Manager`: the show's page on the web, as its organizer sees it before the
   day. WebSidebar (the rail, Bookings active), BookingIdentityLine,
   BookingTabs (Overview) and BookingOverviewTab at web density, phase
   `before`: Itinerary and Venue on the left (flex 1.15), Contacts, Crew,
   Artist Riders and Accounting on the right (SNAPSHOT_WEB_COLUMNS). */
import {
  mdiBank, mdiBell, mdiCalculator, mdiCalendarBlank, mdiCardAccountPhone, mdiChartBar, mdiChevronRight,
  mdiClockOutline, mdiDotsVertical, mdiEmailOutline, mdiExportVariant, mdiGuitarElectric, mdiHomeOutline,
  mdiMapMarker, mdiMapOutline, mdiPaperclip, mdiPhone, mdiStar, mdiAccountGroup,
} from '@mdi/js';
import type { ReactNode } from 'react';
import { SHOW } from '../../data/site';
import { DayBand, Rows } from './Itinerary';
import { Browser, Initials, Mark, Mdi } from './kit';
import { COUNT, DAY, NEXT_DAY, NEXT_ITEMS, SUMMARY } from './show';

const TABS = ['Overview', 'Crew', 'Contacts', 'Itinerary', 'Venue', 'Artist Riders', 'Accounting'];

function Block({ icon, title, summary, flush, children }: { icon: string; title: string; summary?: [string, string?]; flush?: boolean; children?: ReactNode }) {
  return (
    <div className="ax-block">
      <div className="ax-block-head">
        <span className="ax-block-ic"><Mdi d={icon} size={17} color="#c84300" /></span>
        <div className="ax-block-titles">
          <div className="ax-block-title">{title}</div>
          {summary ? <div className="ax-block-sum"><b>{summary[0]}</b>{summary[1] ? <span> · {summary[1]}</span> : null}</div> : null}
        </div>
        <span className="ax-block-ic"><Mdi d={mdiChevronRight} size={16} color="#8c7e76" /></span>
      </div>
      {children ? <div className={flush ? '' : 'ax-block-body'}>{children}</div> : null}
    </div>
  );
}

const Pill = ({ icon, label }: { icon: string; label: string }) => (
  <span className="ax-pill"><Mdi d={icon} size={11} color="#c84300" />{label}</span>
);

function Person({ name, role, lead, star, children }: { name: string; role: string; lead?: boolean; star?: boolean; children?: ReactNode }) {
  return (
    <div className="ax-person">
      {lead ? (
        <span className="ax-face">
          <Initials name={name} size={30} />
          {star ? <i className="ax-face-star"><Mdi d={mdiStar} size={8} color="#fff" /></i> : null}
        </span>
      ) : null}
      <div className="ax-person-names"><div className="ax-person-name">{name}</div><div className="ax-person-role">{role}</div></div>
      {children}
    </div>
  );
}

/** OverviewPerson in the strip: a face, the artist's star, the state dot. */
function Face({ name, state, star }: { name: string; state: 'confirmed' | 'invited'; star?: boolean }) {
  const invited = state === 'invited';
  return (
    <span className="ax-face">
      <Initials name={name} size={28} bg={invited ? '#f6ece1' : '#ffe0b2'} color={invited ? '#6b5d54' : '#c84300'} />
      <i className="ax-face-dot" style={{ background: invited ? '#8a6312' : '#2c7449' }}></i>
      {star ? <i className="ax-face-star"><Mdi d={mdiStar} size={8} color="#fff" /></i> : null}
    </span>
  );
}

/* The overview's blocks the other pages show on their own. */
export function VenueBlock() {
  return (
    <Block icon={mdiMapMarker} title="Venue">
      <div className="ax-venue">
        <div className="ax-venue-addr"><span>{SHOW.address}</span><Pill icon={mdiMapOutline} label="Open" /></div>
        <div className="ax-venue-fields">
          <div className="ax-venue-field"><span>LOAD-IN</span><p>Rear dock, through the gate on the river side. Ask for Jonas at the stage door.</p></div>
          <div className="ax-venue-field"><span>PARKING</span><p>One van in the courtyard.</p></div>
        </div>
        <div className="ax-riders"><div className="ax-riders-label">Venue Riders</div><span className="ax-chip"><Mdi d={mdiPaperclip} size={12} color="#c84300" />Aurora Hall – Tech Rider.pdf</span></div>
      </div>
    </Block>
  );
}

export function ContactsBlock() {
  return (
    <Block icon={mdiCardAccountPhone} title="Contacts">
      <div className="ax-group">
        {[SHOW.production, SHOW.contact].map((c) => (
          <Person key={c.name} name={c.name} role={c.role}><span className="ax-pills"><Pill icon={mdiPhone} label="Call" /><Pill icon={mdiEmailOutline} label="Email" /></span></Person>
        ))}
      </div>
    </Block>
  );
}

export function CrewBlock() {
  const { crew, band } = SHOW;
  return (
    <Block icon={mdiAccountGroup} title="Crew" summary={['6 confirmed', '1 invited']}>
      <div className="ax-group">
        <Person name={SHOW.tourManager} role="Tour Manager" lead><Pill icon={mdiPhone} label="Call" /></Person>
        <Person name={band[0]} role="Musician" lead star><Pill icon={mdiPhone} label="Call" /></Person>
        <Person name={band[1]} role="Musician" lead star><Pill icon={mdiPhone} label="Call" /></Person>
        <div className="ax-strip">
          <Face name={band[2]} state="confirmed" star />
          <Face name={crew.sound.name} state="confirmed" />
          <Face name={crew.driver.name} state="confirmed" />
          <Face name={crew.musician.name} state="invited" />
        </div>
      </div>
    </Block>
  );
}

/** WebSidebar: the 64px rail, Bookings active. */
export function Rail() {
  const rail = [mdiHomeOutline, mdiCalendarBlank, mdiBank, mdiChartBar];
  return (
    <nav className="ax-rail">
      <Mark size={32} />
      <div className="ax-rail-nav">
        {rail.map((d, i) => (
          <span key={i} className={'ax-rail-item' + (i === 1 ? ' is-on' : '')}>
            {i === 1 ? <i className="ax-rail-bar"></i> : null}
            <Mdi d={d} size={18} color={i === 1 ? '#ffffff' : 'rgba(255,255,255,0.55)'} />
          </span>
        ))}
      </div>
      <span className="ax-rail-spacer"></span>
      <span className="ax-rail-item"><Mdi d={mdiBell} size={18} color="rgba(255,255,255,0.55)" /></span>
      <span className="ax-rail-user"><Initials name={SHOW.manager} size={28} /></span>
    </nav>
  );
}

/** The show's page: BookingIdentityLine, BookingTabs, BookingOverviewTab. */
export function BookingPane() {
  return (
    <div className="ax-pane">
      <div className="ax-identity">
        <span className="ax-identity-av"><Initials name={SHOW.artist} size={48} /></span>
        <div className="ax-identity-text">
          <div className="ax-identity-name">{SHOW.artist}</div>
          <div className="ax-identity-meta">
            <span>Sat 12 Sept 2026</span><i>·</i><b>{SHOW.venue}</b><i>·</i><span>in 12 days</span>
          </div>
        </div>
        <span className="ax-circle"><Mdi d={mdiExportVariant} size={16} color="#161616" /></span>
        <span className="ax-circle"><Mdi d={mdiDotsVertical} size={16} color="#161616" /></span>
      </div>
      <div className="ax-tabs">
        {TABS.map((t, i) => <span key={t} className={'ax-tab' + (i === 0 ? ' is-on' : '')}>{t}</span>)}
      </div>
      <div className="ax-overview">
        <div className="ax-col ax-col-left">
          <Block icon={mdiClockOutline} title="Itinerary" summary={[SUMMARY]} flush>
            {/* OverviewNowBody: with more than one day, the day pills; `All days`
                counts the items, a day its rows, and the show day wears the dot. */}
            <div className="ax-daypills">
              <span className="ax-daypill is-on">All days<b>{COUNT.items}</b></span>
              <span className="ax-daypill">{DAY.short}<i></i><b>{COUNT.showDay}</b></span>
              <span className="ax-daypill">{NEXT_DAY.short}<b>{COUNT.nextDay}</b></span>
            </div>
            <div className="ax-rows">
              <DayBand inset={14} /><Rows wide />
              <DayBand inset={14} day={NEXT_DAY} rule /><Rows wide items={NEXT_ITEMS} />
            </div>
          </Block>
          <VenueBlock />
        </div>
        <div className="ax-col">
          <ContactsBlock />
          <CrewBlock />
          <Block icon={mdiGuitarElectric} title="Artist Riders">
            <span className="ax-chip"><Mdi d={mdiPaperclip} size={12} color="#c84300" />The Sundowners – Tech Rider.pdf</span>
          </Block>
          <Block icon={mdiCalculator} title="Accounting">
            <div className="ax-figures">
              <div><span>FEE</span><b>€6,000</b></div>
              <div><span>EXPENSES</span><b>−€960</b></div>
              <div><span>NET</span><b>€5,040</b></div>
            </div>
          </Block>
        </div>
      </div>
    </div>
  );
}

export default function WebBooking() {
  return (
    // 848 high: the whole itinerary (both days) and the Accounting block fit,
    // with the venue's two contacts (it was 800 with one). The home's stage is
    // 540 high: (848 + 36) × 0.57 + the tag still fits under it.
    <Browser width={1120} height={848} url="app.beckstage.music/bookings">
      <div className="ax-web"><Rail /><BookingPane /></div>
    </Browser>
  );
}
