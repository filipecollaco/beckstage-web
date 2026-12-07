/* `Musician`: the invite to this show, as a hired musician sees it on a phone.
   The Crew invite sheet (app/booking-invite/[inviteId].tsx in SheetOrDrawer):
   THE BOOKING, THE OFFER with the role and the fixed fee, who contracted it
   and who sent it, and the answer. */
import { mdiCalendarBlankOutline, mdiClose, mdiMapMarkerOutline, mdiMusic } from '@mdi/js';
import { SHOW } from '../../data/site';
import { Initials, Mdi, Phone } from './kit';

export default function PhoneInvite() {
  const m = SHOW.crew.musician;
  return (
    <Phone className="is-dimmed">
      <div className="ax-scrim"></div>
      <div className="ax-sheet">
        <i className="ax-grabber"></i>
        <div className="ax-sheet-head"><span>Crew invite</span><Mdi d={mdiClose} size={24} color="#6b5d54" /></div>
        <div className="ax-sheet-body">
          <div className="ax-label">THE BOOKING</div>
          <div className="ax-inv-artist">{SHOW.artist}</div>
          <div className="ax-inv-meta">
            <div><Mdi d={mdiMapMarkerOutline} size={15} color="#6b5d54" /><span>{SHOW.venue} · {SHOW.city}</span></div>
            <div><Mdi d={mdiCalendarBlankOutline} size={15} color="#6b5d54" /><b>Saturday, Sep 12, 2026</b></div>
          </div>
          <div className="ax-label ax-inv-offer-label">THE OFFER</div>
          <div className="ax-inv-offer">
            <div className="ax-inv-role"><Mdi d={mdiMusic} size={18} color="#161616" /><span>{m.role}</span></div>
            <div className="ax-inv-fee"><b>{m.fee}</b><span>Fixed fee · this booking</span></div>
          </div>
          <div className="ax-inv-attr">
            <div><Initials name={SHOW.representation} size={28} shape="square" bg="#f6ece1" color="#6b5d54" /><span>Contracted by <b>{SHOW.representation}</b></span></div>
            <div><Initials name={SHOW.manager} size={28} bg="#ffcc80" color="#c84300" /><span>Invite sent by <b>{SHOW.manager}</b></span></div>
          </div>
        </div>
        <div className="ax-sheet-foot">
          <span className="ax-btn is-ghost">Decline</span>
          <span className="ax-btn is-primary">Accept invite</span>
        </div>
      </div>
    </Phone>
  );
}
