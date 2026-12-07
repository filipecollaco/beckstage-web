/* `/crew`: the crew invite as it lands in the inbox — the backend's
   notifications/BOOKING_CREW_INVITE_NO_ACCOUNT.html inside layout.html
   (heading, booking-card, cta), with the example show. The role is the
   enum humanized, as the email prints it today. */
import { SHOW } from '../../data/site';

const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

function Circle({ text, size, font }: { text: string; size: number; font: number }) {
  return <span className="ax-em-circle" style={{ width: size, height: size, fontSize: font }}>{text}</span>;
}

export default function InviteEmail() {
  const lena = SHOW.crew.sound;
  const rows: [string, string, boolean?][] = [
    ['Date', 'Sat 12 Sep 2026'],
    ['Venue', `${SHOW.venue}, ${SHOW.city}`],
    ['Role', 'Live audio engineer'],
    ['Fee', lena.fee, true],
  ];
  return (
    <div className="ax-em">
      <img className="ax-em-logo" src="/img/logo-email.png" width={120} height={22} alt="" />
      <div className="ax-em-card">
        <div className="ax-em-eyebrow">Booking invite</div>
        <div className="ax-em-heading"><Circle text={initials(SHOW.manager)} size={40} font={14} /><h3>{SHOW.manager} invited you to a booking.</h3></div>
        <p className="ax-em-body">Beckstage keeps everything about a booking in one place. Everyone sees what concerns them, always the current version.</p>
        <div className="ax-em-panel">
          <div className="ax-em-artist"><Circle text={initials(SHOW.artist)} size={56} font={20} /><span>{SHOW.artist}</span></div>
          {rows.map(([k, v, accent], i) => (
            <div key={k} className={'ax-em-row' + (i > 0 ? ' is-ruled' : '')}><span>{k}</span><b className={accent ? 'is-accent' : ''}>{v}</b></div>
          ))}
        </div>
        <span className="ax-em-cta">Accept or decline</span>
        <p className="ax-em-muted">You’ll create your account when you accept.</p>
      </div>
      <p className="ax-em-foot">{SHOW.manager} sent this to {SHOW.soundEmail}. Nothing happens until you answer.</p>
    </div>
  );
}
