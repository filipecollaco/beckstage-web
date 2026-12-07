/* `/crew`: what opens from the email — the claim landing on a phone
   (ClaimLandingShell + CrewClaimLandingView, signed out): the dark band
   with the mark, the eyebrow, the title and the lede; the sheet with THE
   BOOKING and THE OFFER; the two answers. */
import { mdiArrowRight, mdiCalendarBlankOutline, mdiMapMarkerOutline } from '@mdi/js';
import { SHOW } from '../../data/site';
import { Mark, Mdi, Phone } from './kit';

export default function PhoneClaim() {
  const lena = SHOW.crew.sound;
  return (
    <Phone className="is-dimmed is-claim" height={812}>
      <div className="ax-cl">
        <div className="ax-cl-band">
          <div className="ax-cl-mark"><Mark size={24} /></div>
          <div className="ax-cl-eyebrow">A CREW INVITE</div>
          <div className="ax-cl-title"><em>{SHOW.manager}</em> invited you onto the crew for <em>{SHOW.artist}</em>.</div>
          <p className="ax-cl-lede">Create your account to accept or decline.</p>
        </div>
        <div className="ax-cl-sheet">
          <div className="ax-cl-card">
            <div className="ax-label">THE BOOKING</div>
            <div className="ax-cl-artist">{SHOW.artist}</div>
            <div className="ax-cl-meta"><Mdi d={mdiMapMarkerOutline} size={15} color="#6b5d54" /><span>{SHOW.venue} · {SHOW.city}</span></div>
            <div className="ax-cl-meta"><Mdi d={mdiCalendarBlankOutline} size={15} color="#6b5d54" /><b>Saturday 12 Sept 2026</b></div>
          </div>
          <div className="ax-cl-card">
            <div className="ax-label">THE OFFER</div>
            <div className="ax-cl-role">{lena.role}</div>
            <div className="ax-cl-fee"><b>{lena.fee}</b><span>Fixed fee · this booking</span></div>
          </div>
          <div className="ax-cl-actions">
            <span className="ax-btn is-primary">Create your account<Mdi d={mdiArrowRight} size={18} color="#fff" /></span>
            <span className="ax-cl-ghost">I already have an account</span>
          </div>
        </div>
      </div>
    </Phone>
  );
}
