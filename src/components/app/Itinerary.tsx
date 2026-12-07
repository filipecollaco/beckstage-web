/* The day of show in the itinerary: ItineraryDayBand + ItineraryPlannerRow +
   ItineraryAvatarStack (components/itinerary). `wide` is the web pane (no
   chevron, four faces); otherwise the phone (chevron, three). */
import { mdiChevronDown, mdiChevronRight } from '@mdi/js';
import { Initials, Mdi } from './kit';
import { DAY, ITEMS, TYPE_COLOR } from './show';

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

/** `count`: the band's item count and chevron (a collapsible band, showCount). */
export function DayBand({ inset, count }: { inset: number; count?: number }) {
  return (
    <div className="ax-dayband" style={{ paddingLeft: inset, paddingRight: inset }}>
      <span className="ax-dayband-label">{DAY.band}</span>
      <i className="ax-dayband-dot"></i>
      <span className="ax-dayband-label is-show">{DAY.tag}</span>
      {count != null ? <><span className="ax-dayband-count">{count}</span><Mdi d={mdiChevronDown} size={15} color="#6b5d54" /></> : null}
    </div>
  );
}

/** `from`: the first item drawn (the ones before it folded away). */
export function Rows({ wide, from = 0 }: { wide: boolean; from?: number }) {
  return (
    <>
      {ITEMS.slice(from).map((it, i) => {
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
