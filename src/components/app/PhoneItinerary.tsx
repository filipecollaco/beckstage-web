/* `Tour manager`: the day of show in the itinerary, on a phone.
   BookingMobileHeader (Back, BOOKING, venue · date), MobileSectionHero
   (Itinerary, the summary and the Filter chip), ItineraryTabRow (All, Housing,
   Travel, Meals: a type has a tab because the booking holds it), the days
   stacked flush in one container, and the tab bar (Home, Bookings, Balance,
   the person). The list runs on under the tab bar, as it does on a phone. */
import { mdiBed, mdiChevronLeft, mdiFormatListBulleted, mdiSilverwareForkKnife, mdiTruck, mdiTune } from '@mdi/js';
import { SHOW } from '../../data/site';
import { DayBand, Rows } from './Itinerary';
import { Mdi, Phone, TabBar } from './kit';
import { COUNT, NEXT_DAY, NEXT_ITEMS, SUMMARY, TYPE_COLOR } from './show';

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
            <span>{SUMMARY}</span>
            <span className="ax-filter"><Mdi d={mdiTune} size={14} color="#161616" />Filter</span>
          </div>
        </div>
        <div className="ax-m-tabs">
          <span className="ax-m-tab is-on"><Mdi d={mdiFormatListBulleted} size={13} color="#161616" />All<b>{COUNT.items}</b></span>
          <span className="ax-m-tab"><Mdi d={mdiBed} size={13} color={TYPE_COLOR.housing} />Housing<b>{COUNT.housing}</b></span>
          <span className="ax-m-tab"><Mdi d={mdiTruck} size={13} color={TYPE_COLOR.travel} />Travel<b>{COUNT.travel}</b></span>
          <span className="ax-m-tab"><Mdi d={mdiSilverwareForkKnife} size={13} color={TYPE_COLOR.meal} />Meals<b>{COUNT.meals}</b></span>
        </div>
        <div className="ax-m-card">
          <DayBand inset={12} /><Rows wide={false} />
          <DayBand inset={12} day={NEXT_DAY} rule /><Rows wide={false} items={NEXT_ITEMS} />
        </div>
      </div>
      <TabBar active="bookings" person={person} />
    </Phone>
  );
}
