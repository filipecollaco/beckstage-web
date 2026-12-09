/* The money, after the show. Two pieces of the app:

   Accounts: the Accounting block of the show's Overview once the books are
   closed (OverviewMoneyBody, `closed`): Fee, Expenses, Net, then each member
   of the band with their share of the artist earnings. Three equal shares are
   33.33 / 33.33 / 33.34 % (closeEarnings), €1,380 each.

   Balance: one pair (CounterpartyDetail). Crew fees are paid by the show's
   organizer, so the Sound Engineer's €300 sits between Halden Artists and
   Lena Hoffmann (Filipe, 2026-12-05): the statement row is her fee
   (reimbursementLabels: `Sound Engineer fee`), the balance after it `€300 to pay`. */
import { mdiCalculator, mdiCheck, mdiChevronRight, mdiStar, mdiSubdirectoryArrowRight } from '@mdi/js';
import { SHOW } from '../../data/site';
import { Initials, Mdi } from './kit';

export function Accounts() {
  const shares = ['33.33', '33.33', '33.34'];
  return (
    <div className="ax-piece">
      <div className="ax-block">
        <div className="ax-block-head">
          <span className="ax-block-ic"><Mdi d={mdiCalculator} size={17} color="#c84300" /></span>
          <div className="ax-block-titles"><div className="ax-block-title">Accounting</div></div>
          <span className="ax-block-ic"><Mdi d={mdiChevronRight} size={16} color="#8c7e76" /></span>
        </div>
        <div className="ax-block-body ax-money">
          <div className="ax-figures">
            <div><span>FEE</span><b>€6,000</b></div>
            <div><span>EXPENSES</span><b>−€960</b></div>
            <div><span>NET</span><b>€5,040</b></div>
          </div>
          <div>
            {SHOW.band.map((name, i) => (
              <div key={name} className={'ax-member' + (i > 0 ? ' is-ruled' : '')}>
                <Initials name={name} size={26} />
                <div className="ax-member-text"><div className="ax-member-name">{name}</div><div className="ax-member-share">{shares[i]}% of the artist earnings</div></div>
                <b className="ax-member-amount">€1,380</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface PairProps {
  /** The other side of the pair, as CounterpartyAvatar draws it. */
  name: string;
  kind: 'USER' | 'AGENCY';
  /** `pay`: this wallet owes them; `collect`: they owe this wallet. */
  direction: 'pay' | 'collect';
  amount: string;
  /** The statement row: the charge's label and its booking. */
  title: string;
  meta: string;
}

/** One Balance pair (CounterpartyDetail): the hero, then the statement. */
export function Pair({ name, kind, direction, amount, title, meta }: PairProps) {
  const pay = direction === 'pay';
  // CounterpartyAvatar presets: a person is a circle on surfaceMuted, a
  // representation a rounded square on the tint.
  const av = kind === 'USER'
    ? <Initials name={name} size={44} bg="#f6ece1" color="#3a312b" />
    : <Initials name={name} size={44} bg="#fff8ee" color="#c84300" shape="square" />;
  return (
    <div className="ax-piece ax-pair">
      <div className="ax-pair-hero">
        <div className="ax-pair-who">{av}<div className="ax-pair-name">{name}</div></div>
        <div><div className="ax-micro" style={{ color: pay ? '#8a6312' : '#c84300' }}>{pay ? 'YOU OWE THEM' : 'THEY OWE YOU'}</div><div className="ax-pair-amount">{amount}</div></div>
      </div>
      <div>
        <div className="ax-micro ax-pair-label">STATEMENT</div>
        <div className="ax-card">
          <div className="ax-st-cols"><span className="ax-micro">MOVEMENT</span><span className="ax-st-right"><span className="ax-micro">AMOUNT</span><span className="ax-st-note"><Mdi d={mdiSubdirectoryArrowRight} size={11} color="#6b5d54" />balance after</span></span></div>
          <div className="ax-st-row">
            <div><div className="ax-st-title">{title}</div><div className="ax-st-meta">{meta}</div></div>
            <div className="ax-st-fig"><b>+{amount}</b><span className="ax-st-after"><Mdi d={mdiSubdirectoryArrowRight} size={13} color="#6b5d54" />{amount} {pay ? 'to pay' : 'to receive'}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SHOW_META = `${SHOW.artist} · ${SHOW.venue} · 12 Sep 2026`;

/** The home: Halden Artists' Balance with the Sound Engineer. */
export function Balance() {
  const lena = SHOW.crew.sound;
  return <Pair name={lena.name} kind="USER" direction="pay" amount={lena.fee} title={`${lena.role} fee`} meta={SHOW_META} />;
}

/** /crew: the same pair from the Sound Engineer's side. */
export function BalanceForCrew() {
  const lena = SHOW.crew.sound;
  return <Pair name={SHOW.representation} kind="AGENCY" direction="collect" amount={lena.fee} title={`${lena.role} fee`} meta={SHOW_META} />;
}

/** /managers-and-agents: Halden Artists with a member of the band, after the
 *  books closed: his share of the artist earnings (FEE_SPLIT, `Artist earnings`).
 *  Felix, because Ada and Jonah are also owed what they bought on the road,
 *  so their pair would not be the share alone. */
export function BalanceWithMember() {
  return <Pair name={SHOW.band[1]} kind="USER" direction="pay" amount="€1,380" title="Artist earnings" meta={SHOW_META} />;
}

/** The money cell (ledger/Money): a faint € in its own slot, the number in
 *  mono; outflows muted, the earnings in the accent. */
function Cell({ v, size, strong, accent, outflow }: { v: string; size: number; strong?: boolean; accent?: boolean; outflow?: boolean }) {
  return (
    <span className={'ax-cell' + (accent ? ' is-accent' : outflow ? ' is-out' : '')} style={{ fontSize: size }}>
      <i style={{ fontSize: size - 2 }}>€</i><b style={{ fontWeight: strong ? 700 : 500 }}>{v}</b>
    </span>
  );
}

/** /managers-and-agents: the example show's worksheet, books closed — the
 *  SUMMARY label and the one deduction chain (WaterfallSummary, web, named
 *  recipients), with Halden Artists' commission and the members' split. */
export function Waterfall() {
  const Row = ({ op, label, sub, v, kind = 'row' }: { op: string; label: string; sub?: string; v: string; kind?: 'row' | 'subtotal' | 'accent' }) => (
    <div className={'ax-wrow is-' + kind}>
      <span className={'ax-wrow-op' + (op === '−' ? ' is-minus' : '')}>{op}</span>
      <div className="ax-wrow-main"><div className="ax-wrow-label">{label}</div>{sub ? <div className="ax-wrow-sub">{sub}</div> : null}</div>
      <Cell v={v} size={kind === 'accent' ? 22 : 17} strong={kind !== 'row'} accent={kind === 'accent'} outflow={op === '−'} />
    </div>
  );
  return (
    <div className="ax-piece">
      <div className="ax-sheetlabel"><i></i>SUMMARY</div>
      <div className="ax-card ax-wf">
        <Row op="" label="Total fee" sub="Flat Fee" v="6,000.00" />
        <Row op="−" label="Expenses" sub="6 items" v="960.00" />
        <Row op="=" label="After expenses" v="5,040.00" kind="subtotal" />
        <Row op="−" label={SHOW.representation} sub="Commission · 15% gross" v="900.00" />
        <Row op="=" label="Artist earnings" sub={SHOW.artist} v="4,140.00" kind="accent" />
        <div className="ax-wf-caption">DIVIDED INDIVIDUALLY</div>
        {SHOW.band.map((n, i) => (
          <div key={n} className="ax-wrow is-split">
            <span className="ax-wrow-op">↳</span>
            <Initials name={n} size={26} bg="#ffcc80" />
            <div className="ax-wrow-main">
              <div className="ax-wf-name"><Mdi d={mdiStar} size={10} color="#ff8f00" />{n}</div>
              <div className="ax-wrow-sub">{i === 2 ? '33.34' : '33.33'}% of the artist earnings</div>
            </div>
            <Cell v="1,380.00" size={15} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** /artists: the close's question (EarningsQuestion), Individual chosen:
 *  three equal shares of the €4,140, €1,380 each. */
export function EarningsQuestion() {
  const shares = ['33.33', '33.33', '33.34'];
  const Radio = ({ on }: { on: boolean }) => (
    <span className={'ax-radio' + (on ? ' is-on' : '')}>{on ? <Mdi d={mdiCheck} size={12} color="#fff" /> : null}</span>
  );
  return (
    <div className="ax-piece ax-eq">
      <div className="ax-eq-q">How are this booking’s artist earnings divided?</div>
      <div className="ax-eq-opt">
        <Radio on={false} />
        <div className="ax-eq-body">
          <div className="ax-eq-title">Collective — the artist is paid as one</div>
          <p className="ax-eq-note">The whole €4,140 goes to the artist balance. No member is owed anything personally.</p>
        </div>
      </div>
      <div className="ax-eq-opt is-on">
        <Radio on />
        <div className="ax-eq-body">
          <div className="ax-eq-title">Individual — each member gets their share</div>
          <div>
            <div className="ax-eq-dest">TO EACH MEMBER’S PERSONAL BALANCE</div>
            {SHOW.band.map((n, i) => (
              <div key={n} className={'ax-eq-row' + (i > 0 ? ' is-ruled' : '')}>
                <Initials name={n} size={28} bg="#fbe0d1" />
                <span className="ax-eq-name">{n}</span>
                <span className="ax-eq-pct"><b>{shares[i]}</b><i>%</i></span>
                <span className="ax-eq-money"><i>€</i><b>1,380.00</b></span>
              </div>
            ))}
            <span className="ax-eq-sum"><Mdi d={mdiCheck} size={11} color="#2c7449" />Adds up to 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
