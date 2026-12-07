/* `Tour manager`: the day of show in the itinerary, on a phone.
   BookingMobileHeader (Back, BOOKING, venue · date), MobileSectionHero
   (Itinerary, the summary and the Filter chip), ItineraryTabRow (All, Travel),
   the day card, and the tab bar (Home, Bookings, Balance, the person). */
import { mdiChevronLeft, mdiFormatListBulleted, mdiTruck, mdiTune } from '@mdi/js';
import { SHOW } from '../../data/site';
import { DayBand, Rows } from './Itinerary';
import { Mdi, Phone, TabBar } from './kit';

/** `person`: whose phone it is (the tab bar's last tab is them). */
export default function PhoneItinerary({ person = SHOW.tourManager }: { person?: string }) {
  return (
    <Phone>
      <div className="ax-m">
        <div className="ax-m-head">
          <span className="ax-m-back"><Mdi d={mdiChevronLeft} size={18} color="#2a2520" /></span>
          <div>
            <div className="ax-eyebrow">BOOKING</div>
            <div className="ax-m-crumb">{SHOW.venue} <span>· 12 Sep</span></div>
          </div>
        </div>
        <div className="ax-m-hero">
          <div className="ax-m-title">Itinerary</div>
          <div className="ax-m-sumrow">
            <span>4 items across 1 day</span>
            <span className="ax-filter"><Mdi d={mdiTune} size={14} color="#161616" />Filter</span>
          </div>
        </div>
        <div className="ax-m-tabs">
          <span className="ax-m-tab is-on"><Mdi d={mdiFormatListBulleted} size={13} color="#161616" />All<b>4</b></span>
          <span className="ax-m-tab"><Mdi d={mdiTruck} size={13} color="#2563a8" />Travel<b>1</b></span>
        </div>
        <div className="ax-m-card"><DayBand inset={12} /><Rows wide={false} /></div>
      </div>
      <TabBar active="bookings" person={person} />
    </Phone>
  );
}
