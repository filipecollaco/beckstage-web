/* The screens /how-it-works and /app add, drawn from beckstage-fe
   (5e3d9d1d) with the example show. Static, like the others. */
import {
  mdiBankTransfer, mdiBellOutline, mdiCalendarBlankOutline, mdiChevronDown, mdiChevronRight,
  mdiEmailOutline, mdiFoodForkDrink, mdiSpeaker, mdiMapMarker, mdiMapMarkerOutline, mdiMapOutline,
  mdiPaperclip, mdiPencilOutline, mdiPhone, mdiTruck, mdiAccountGroup, mdiBed, mdiMagnify,
} from '@mdi/js';
import { SHOW } from '../../data/site';
import { DayBand, Rows } from './Itinerary';
import { Initials, Mdi, Phone, TabBar } from './kit';
import { COUNT, NEXT_DAY, NEXT_ITEMS } from './show';

const lena = SHOW.crew.sound;
const piotr = SHOW.crew.driver;
const ruben = SHOW.crew.musician;
const [ada, , jonah] = SHOW.band;

/* ---- 1 · the new booking, filled (app/create-booking.tsx, phone) ---------- */
export function PhoneNewBooking() {
  const [line1, ...rest] = SHOW.address.split(', ');
  return (
    <Phone height={700}>
      <div className="ax-m ax-nb">
        <div className="ax-nb-head"><span className="ax-nb-cancel">Cancel</span><span className="ax-nb-save">Save</span></div>
        <div className="ax-nb-title">
          <div className="ax-nb-h">{SHOW.artist}</div>
          <div className="ax-nb-cap">Plan a show for {SHOW.artist}.</div>
        </div>
        <div className="ax-nb-body">
          <div className="ax-nb-field">
            <div className="ax-label">ARTIST</div>
            <div className="ax-nb-picked">
              <Initials name={SHOW.artist} size={48} />
              <div className="ax-nb-picked-text"><b>{SHOW.artist}</b><span>@the-sundowners</span></div>
              <span className="ax-nb-change">Change</span>
            </div>
          </div>
          <div className="ax-nb-field">
            <div className="ax-label ax-nb-cardlabel">WHEN · WHERE</div>
            <div className="ax-nb-card">
              <div className="ax-nb-row">
                <span className="ax-nb-ic"><Mdi d={mdiCalendarBlankOutline} size={14} color="#3a312b" /></span>
                <div className="ax-nb-rowtext"><div className="ax-label">DATE</div><div className="ax-nb-val">Sat, Sep 12, 2026</div></div>
                <Mdi d={mdiChevronRight} size={16} color="#8c7e76" />
              </div>
              <i className="ax-nb-div"></i>
              <div className="ax-nb-row">
                <span className="ax-nb-ic is-geo"><Mdi d={mdiMapMarker} size={14} color="#c84300" /></span>
                <div className="ax-nb-rowtext"><div className="ax-label">VENUE NAME</div><div className="ax-nb-val">{SHOW.venue}</div></div>
                <Mdi d={mdiMagnify} size={14} color="#8c7e76" />
              </div>
              <i className="ax-nb-div"></i>
              <div className="ax-nb-row is-top">
                <span className="ax-nb-ic"><Mdi d={mdiMapOutline} size={14} color="#3a312b" /></span>
                <div className="ax-nb-rowtext">
                  <div className="ax-nb-labelrow"><span className="ax-label">ADDRESS</span><span className="ax-tag">Auto-filled</span></div>
                  <div className="ax-nb-val">{line1}</div>
                  <div className="ax-nb-line2">{rest.join(', ')}</div>
                  <div className="ax-nb-hint">Tap to edit by hand</div>
                </div>
                <Mdi d={mdiPencilOutline} size={14} color="#8c7e76" />
              </div>
            </div>
          </div>
          <div className="ax-nb-section">RUNNING THE SHOW</div>
        </div>
      </div>
    </Phone>
  );
}

/* ---- 6 · the phone on the show day (Home: HomeHeader + ShowCard) ------------ */
export function PhoneHome() {
  return (
    <Phone>
      <div className="ax-m">
        <div className="ax-pb-head">
          <div className="ax-pb-titles"><div className="ax-bl-h">Hello, {lena.name.split(' ')[0]}</div><div className="ax-bl-cap">Sat, 12 Sep · you have a show today</div></div>
          <span className="ax-pb-bell"><Mdi d={mdiBellOutline} size={20} color="#161616" /></span>
        </div>
        <div className="ax-sc-wrap">
          <div className="ax-sc">
            <div className="ax-label">DAY OF SHOW</div>
            <div className="ax-sc-artist">{SHOW.artist}</div>
            <div className="ax-sc-meta">
              <Mdi d={mdiMapMarkerOutline} size={13} color="#6b5d54" />
              <b>{SHOW.venue}</b><span> · {SHOW.city}</span><em> · {lena.role}</em>
            </div>
            <span className="ax-pill ax-sc-maps"><Mdi d={mdiMapOutline} size={11} color="#c84300" />Open in Maps</span>
            <i className="ax-sc-div"></i>
            <div className="ax-m-card ax-sc-agenda">
              {/* ShowDayAgenda at 14:30: the journey and the check-in are behind
                  the clock and fold into one row; the day after is whole. */}
              <DayBand inset={12} count={COUNT.showDay} />
              <div className="ax-sc-fold"><span className="ax-sc-foldic"><Mdi d={mdiChevronDown} size={14} color="#6b5d54" /></span><b>2 earlier</b><span> · 09:30 – 13:00</span></div>
              <div className="ax-now"><span>14:30</span><i></i></div>
              <Rows wide={false} from={2} />
              <DayBand inset={12} day={NEXT_DAY} count={COUNT.nextDay} rule />
              <Rows wide={false} items={NEXT_ITEMS} />
            </div>
            <div className="ax-cc">
              <div className="ax-cc-row">
                <div className="ax-cc-info"><b>{SHOW.contact.name}</b><span>{SHOW.contact.role}</span></div>
                <span className="ax-pills"><span className="ax-pill"><Mdi d={mdiPhone} size={11} color="#c84300" />Call</span><span className="ax-pill"><Mdi d={mdiEmailOutline} size={11} color="#c84300" />Email</span></span>
              </div>
              <div className="ax-cc-row">
                <Initials name={SHOW.tourManager} size={30} />
                <div className="ax-cc-info"><b>{SHOW.tourManager}</b><span>Tour Manager</span></div>
                <span className="ax-pill"><Mdi d={mdiPhone} size={11} color="#c84300" />Call</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TabBar active="home" person={lena.name} />
    </Phone>
  );
}

/* ---- 7 · the accounts, open (AccountingWorksheet: SUMMARY + EXPENSES) ------- */
function Cell({ v, size = 13, strong, accent, outflow }: { v: string; size?: number; strong?: boolean; accent?: boolean; outflow?: boolean }) {
  return (
    <span className={'ax-cell' + (accent ? ' is-accent' : outflow ? ' is-out' : '')} style={{ fontSize: size }}>
      <i style={{ fontSize: size - 2 }}>€</i><b style={{ fontWeight: strong ? 700 : 500 }}>{v}</b>
    </span>
  );
}

export function OpenWorksheet({ size = 'web' }: { size?: 'web' | 'mobile' }) {
  const web = size === 'web';
  const Row = ({ op, label, sub, v, kind = 'row' }: { op: string; label: string; sub?: string; v: string; kind?: 'row' | 'subtotal' | 'accent' }) => (
    <div className={'ax-wrow is-' + kind}>
      <span className={'ax-wrow-op' + (op === '−' ? ' is-minus' : '')}>{op}</span>
      <div className="ax-wrow-main"><div className="ax-wrow-label">{label}</div>{sub ? <div className="ax-wrow-sub">{sub}</div> : null}</div>
      <Cell v={v} size={kind === 'accent' ? (web ? 22 : 19) : web ? 17 : 15} strong={kind !== 'row'} accent={kind === 'accent'} outflow={op === '−'} />
    </div>
  );
  const rows = [
    { item: lena.name, cat: 'Crew fee', dot: '#f47340', payer: SHOW.representation, entity: true, date: '02 Sep', receipt: 'balance', v: '300.00' },
    { item: piotr.name, cat: 'Crew fee', dot: '#f47340', payer: SHOW.representation, entity: true, date: '02 Sep', receipt: 'balance', v: '200.00' },
    { item: ruben.name, cat: 'Crew fee', dot: '#f47340', payer: SHOW.representation, entity: true, date: '02 Sep', receipt: 'balance', v: '250.00' },
    { item: 'Diesel', cat: 'Travel', dot: '#5b8cc4', payer: ada, entity: false, date: '12 Sep', receipt: 'file', v: '115.00' },
    { item: 'Backline rental', cat: 'Equipment', dot: '#a8917c', payer: jonah, entity: false, date: '12 Sep', receipt: 'file', v: '65.00' },
    { item: 'Gaffer tape', cat: 'Equipment', dot: '#a8917c', payer: SHOW.tourManager, entity: false, date: '12 Sep', receipt: 'file', v: '30.00' },
  ];
  return (
    <div className={'ax-piece ax-ws' + (web ? '' : ' is-mobile')}>
      <div className="ax-sheetlabel"><i></i>SUMMARY</div>
      <div className="ax-card ax-wf">
        <Row op="" label="Total fee" sub="Flat Fee" v="6,000.00" />
        <Row op="−" label="Expenses" sub="6 items" v="960.00" />
        <Row op="=" label="After expenses" v="5,040.00" kind="subtotal" />
        <Row op="−" label={SHOW.representation} sub="Commission · 15% gross" v="900.00" />
        <Row op="=" label="Artist earnings" sub={SHOW.artist} v="4,140.00" kind="accent" />
      </div>
      <div className="ax-sheetlabel ax-ws-label"><i></i>EXPENSES<span className="ax-tally"><Mdi d={mdiPaperclip} size={10} color="#2c7449" />3/3</span></div>
      {web ? null : (
        <div className="ax-ledger">
          <div className="ax-lg-row is-head"><span className="ax-lg-n">#</span><span className="ax-lg-item">ITEM</span><span className="ax-lg-mamt">AMOUNT</span></div>
          {rows.map((r, i) => (
            <div key={r.item} className={'ax-lg-row' + (i % 2 ? ' is-alt' : '')}>
              <span className="ax-lg-n">{i + 1}</span>
              <span className="ax-lg-item ax-lg-mitem">
                <b>{r.item}</b>
                <span className="ax-lg-meta"><span className="ax-lg-cat"><i style={{ background: r.dot }}></i>{r.cat}</span><em>·</em>
                  {r.receipt === 'balance' ? <span className="ax-settle is-compact"><Mdi d={mdiBankTransfer} size={12} color="#6b5d54" />Via balance</span> : <Mdi d={mdiPaperclip} size={12} color="#c84300" />}
                  <em>·</em><code>{r.date}</code></span>
                <span className="ax-lg-payer">Paid by {r.payer}</span>
              </span>
              <span className="ax-lg-mamt"><Cell v={r.v} size={12} /></span>
            </div>
          ))}
          <div className="ax-lg-foot"><span>TOTAL · 6 ITEMS</span><Cell v="960.00" size={14} strong /></div>
        </div>
      )}
      {web ? (
        <div className="ax-ledger">
          <div className="ax-lg-row is-head">
            <span className="ax-lg-n">#</span><span className="ax-lg-item">ITEM</span><span className="ax-lg-cat">CATEGORY</span><span className="ax-lg-pay">PAID BY</span>
            <span className="ax-lg-date">DATE</span><span className="ax-lg-rec">RECEIPT</span><span className="ax-lg-amt">AMOUNT</span>
          </div>
          {rows.map((r, i) => (
            <div key={r.item} className={'ax-lg-row' + (i % 2 ? ' is-alt' : '')}>
              <span className="ax-lg-n">{i + 1}</span>
              <span className="ax-lg-item"><b>{r.item}</b></span>
              <span className="ax-lg-cat"><i style={{ background: r.dot }}></i>{r.cat}</span>
              <span className="ax-lg-pay"><span className={'ax-payer' + (r.entity ? ' is-entity' : '')}>
                {r.entity ? <Initials name={r.payer} size={18} shape="square" bg="#ffffff" /> : <Initials name={r.payer} size={18} bg="#fff8ee" />}<em>{r.payer}</em></span></span>
              <span className="ax-lg-date"><code>{r.date}</code></span>
              <span className="ax-lg-rec">{r.receipt === 'balance'
                ? <span className="ax-settle"><Mdi d={mdiBankTransfer} size={13} color="#6b5d54" />Via balance</span>
                : <Mdi d={mdiPaperclip} size={14} color="#c84300" />}</span>
              <span className="ax-lg-amt"><Cell v={r.v} /></span>
            </div>
          ))}
          <div className="ax-lg-foot"><span>TOTAL · 6 ITEMS</span><Cell v="960.00" size={15} strong /></div>
        </div>
      ) : null}
    </div>
  );
}

/** The receipt the diesel row's paperclip opens: a phone photo of it. */
export function ReceiptPhoto() {
  return (
    <div className="ax-receipt-photo">
      <div className="ax-receipt">
        <div className="ax-rc-name">TANKHOF NORDRING</div>
        <div className="ax-rc-sub">Nordring 14 · 04129 Leipzig</div>
        <div className="ax-rc-rule"></div>
        <div className="ax-rc-row"><span>12.09.2026</span><span>08:52</span></div>
        <div className="ax-rc-row"><span>Zapfsäule 4</span><span>Diesel</span></div>
        <div className="ax-rc-row"><span>63,89 l × 1,800</span><span>115,00</span></div>
        <div className="ax-rc-rule"></div>
        <div className="ax-rc-row is-total"><span>SUMME EUR</span><span>115,00</span></div>
        <div className="ax-rc-row"><span>Karte</span><span>115,00</span></div>
        <div className="ax-rc-rule is-dash"></div>
        <div className="ax-rc-thanks">Vielen Dank · Gute Fahrt</div>
      </div>
    </div>
  );
}

/* ---- /app · the invite as a notification on the lock screen -------------------- */
export function PhoneNotification() {
  return (
    <Phone className="is-dimmed is-lock" height={740}>
      <div className="ax-lock">
        <div className="ax-lock-date">Wednesday 2 September</div>
        <div className="ax-lock-time">9:41</div>
        <div className="ax-notif">
          <img className="ax-notif-ic" src="/apple-touch-icon.png" alt="" width={38} height={38} />
          <div className="ax-notif-text">
            <div className="ax-notif-top"><b>{SHOW.manager} invited you to a booking</b><span>now</span></div>
            <p>{SHOW.artist} at {SHOW.venue}, {SHOW.city} · 12 Sep · Live audio engineer · {lena.fee}</p>
          </div>
        </div>
      </div>
    </Phone>
  );
}

/* ---- /app · the expense form with the receipt attached (AddAccountingExpenseSection) */
export function PhoneAddExpense() {
  const types = [
    { label: 'Travel', d: mdiTruck, fg: '#2563a8', bg: '#e3eef9', on: true },
    { label: 'Housing', d: mdiBed, fg: '#6b4a8a', bg: '#efe7f8' },
    { label: 'Food & drink', d: mdiFoodForkDrink, fg: '#2c7449', bg: '#e6f3ec' },
    { label: 'Crew fee', d: mdiAccountGroup, fg: '#9c4a17', bg: '#fceadb' },
    { label: 'Equipment', d: mdiSpeaker, fg: '#3a312b', bg: '#f6ece1' },
  ];
  return (
    <Phone height={860}>
      <div className="ax-m ax-ex">
        <div className="ax-ex-head"><span className="ax-ex-cancel">Cancel</span><span className="ax-ex-title">Add expense</span><span className="ax-ex-save">Save</span></div>
        <div className="ax-ex-body">
          <div className="ax-ex-field"><div className="ax-label">DESCRIPTION</div><div className="ax-ex-input">Diesel</div></div>
          <div className="ax-ex-field">
            <div className="ax-label">AMOUNT</div>
            <div className="ax-ex-amount"><span>€</span><b>115</b></div>
            <div className="ax-ex-hint">Only EUR is supported at the moment.</div>
          </div>
          <div className="ax-ex-field">
            <div className="ax-label">TYPE</div>
            <div className="ax-ex-types">
              {types.map((t) => (
                <span key={t.label} className={'ax-ex-type' + (t.on ? ' is-on' : '')}>
                  <i style={{ background: t.on ? 'rgba(255,255,255,0.22)' : t.bg }}><Mdi d={t.d} size={14} color={t.on ? '#fff' : t.fg} /></i>{t.label}
                </span>
              ))}
            </div>
          </div>
          <div className="ax-ex-field">
            <div className="ax-label">PAID BY</div>
            <div className="ax-ex-payer">
              <Initials name={ada} size={30} bg="#f6ece1" color="#3a312b" />
              <div><b>{ada}</b><span>Musician</span></div>
              <Mdi d={mdiChevronDown} size={16} color="#6b5d54" />
            </div>
            <div className="ax-ex-hint">Ada paid it out of their own pocket and gets it back when the booking closes.</div>
          </div>
          <div className="ax-ex-field">
            <div className="ax-ex-labelrow"><span className="ax-label">RECEIPT</span><span className="ax-ex-opt">Optional</span></div>
            <div className="ax-ex-receipt">
              <div className="ax-ex-image"><ReceiptPhoto /></div>
              <div className="ax-ex-file"><b>receipt-2026-09-12.jpg</b><span className="ax-label">Remove</span></div>
            </div>
          </div>
          <span className="ax-btn is-primary ax-ex-cta">Add expense</span>
        </div>
      </div>
    </Phone>
  );
}

