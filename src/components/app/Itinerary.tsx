/* The day of show in the itinerary: ItineraryDayBand + ItineraryPlannerRow +
   ItineraryAvatarStack (components/itinerary). `wide` is the web pane (no
   chevron, four faces); otherwise the phone (chevron, three). */
import { mdiChevronDown, mdiChevronRight } from '@mdi/js';
import { Initials, Mdi } from './kit';
import { DAY, ITEMS, TYPE_COLOR, type Day, type Item } from './show';

function Stack({ who, max, ring }: { who: string[]; max: number; ring: string }) {
  const shown = who.slice(0, max);
  const more = who.length - shown.length;
  return (
    <span className="ax-stack">
      {shown.map((n) => (
        <span key={n} className="ax-stack-av" style={{ borderColor: ring }}><Initials name={n} size={18} /></span>
      ))}
      {more > 0 ? <span className="ax-stack-more" style={{ borderColor: ring }}>+{more}</span> : null}
    </span>
  );
}

/** `count`: the band's item count and chevron (a collapsible band, showCount).
 *  `day`: which day (the show day by default); only the show day is tinted and
 *  says so. `rule`: the hairline above every band after the first drawn. */
export function DayBand({ inset, count, day = DAY, rule }: { inset: number; count?: number; day?: Day; rule?: boolean }) {
  return (
    <div className={'ax-dayband' + (day.tag ? '' : ' is-plain') + (rule ? ' has-rule' : '')} style={{ paddingLeft: inset, paddingRight: inset }}>
      <span className="ax-dayband-label">{day.band}</span>
      {day.tag ? <><i className="ax-dayband-dot"></i><span className="ax-dayband-label is-show">{day.tag}</span></> : null}
      {count != null ? <><span className="ax-dayband-count">{count}</span><Mdi d={mdiChevronDown} size={15} color="#6b5d54" /></> : null}
    </div>
  );
}

/** `from`: the first item drawn (the ones before it folded away). `items`: a
 *  day's rows (the show day's by default); the stripes restart on each day. */
export function Rows({ wide, from = 0, items = ITEMS }: { wide: boolean; from?: number; items?: Item[] }) {
  return (
    <>
      {items.slice(from).map((it, i) => {
        const stripe = i % 2 === 0 ? '#ffffff' : '#fff9f3';
        return (
          <div key={it.id} className={'ax-row' + (it.note ? ' has-note' : '')} style={{ background: stripe }}>
            <div className="ax-row-time"><span>{it.start}</span>{it.end ? <small>{it.end}</small> : null}</div>
            <i className="ax-row-bar" style={{ background: TYPE_COLOR[it.kind] }}></i>
            <div className="ax-row-main">
              <div className="ax-row-line">
                <div className="ax-row-body">
                  <div className="ax-row-title">{it.title}</div>
                  <div className="ax-row-place">{it.place}</div>
                </div>
                <Stack who={it.who} max={wide ? 4 : 3} ring={stripe} />
                {wide ? null : <Mdi d={mdiChevronRight} size={14} color="#b5a89e" />}
              </div>
              {it.note ? <p className="ax-row-note">{it.note}</p> : null}
            </div>
          </div>
        );
      })}
    </>
  );
}
