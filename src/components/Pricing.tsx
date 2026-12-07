/* /pricing: the monthly and yearly switch, the three tabs, and the plans of
   the tab chosen, with the Representative Pro calculator (1–60 artists).
   Two islands share one state: the controls sit in the dark top, the plans
   under it. Each tab has its own address (#artists, #managers, #crew), so a
   `See pricing` on an audience page opens its tab. Without script the page
   shows the artists' plans, yearly. */
import { useState, useSyncExternalStore } from 'react';
import { Icon } from './icons';
import { NO_CARD, PRICING, money, repPrice, type Feat, type Plan } from '../data/site';

type Billing = 'monthly' | 'yearly';
type Tab = (typeof PRICING.tabs)[number]['id'];
const TAB_IDS = PRICING.tabs.map((t) => t.id) as readonly Tab[];

/* ---- the shared state ---------------------------------------------------- */
let state: { tab: Tab; billing: Billing } = { tab: 'artists', billing: 'yearly' };
const SERVER = state;
const subs = new Set<() => void>();
const set = (next: Partial<typeof state>) => { state = { ...state, ...next }; subs.forEach((f) => f()); };
const fromHash = () => {
  const h = (typeof location !== 'undefined' ? location.hash.slice(1) : '') as Tab;
  return TAB_IDS.includes(h) ? h : null;
};
let hashed = false;
function subscribe(f: () => void) {
  subs.add(f);
  if (!hashed && typeof window !== 'undefined') {
    hashed = true;
    const sync = () => { const t = fromHash(); if (t && t !== state.tab) set({ tab: t }); };
    sync();
    window.addEventListener('hashchange', sync);
  }
  return () => { subs.delete(f); };
}
const usePricing = () => useSyncExternalStore(subscribe, () => state, () => SERVER);
const chooseTab = (tab: Tab) => {
  set({ tab });
  // The address follows the tab, without a jump and without a history entry.
  history.replaceState(null, '', `#${tab}`);
};

const cents = (n: number) => Math.round(n * 100) / 100;

/* ---- the controls (in the top) ------------------------------------------- */
export function PricingControls() {
  const { tab, billing } = usePricing();
  const pr = PRICING;
  return (
    <div className="prc-controls">
      <div className={'prc-bill' + (tab === 'crew' ? ' is-off' : '')}>
        <div className="seg prc-seg" role="group" aria-label="Billing">
          {(['monthly', 'yearly'] as const).map((b) => (
            <button key={b} type="button" aria-pressed={billing === b} className={billing === b ? 'is-active' : undefined}
              onClick={() => set({ billing: b })} disabled={tab === 'crew'}>{pr.billing[b]}</button>
          ))}
        </div>
        <span className="prc-save">{pr.billing.save}</span>
      </div>
      <div className="prc-tabs" role="tablist" aria-label="Plans">
        {pr.tabs.map((t) => (
          <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={t.id === tab} aria-controls="plans"
            className={'prc-tab' + (t.id === tab ? ' is-active' : '')} onClick={() => chooseTab(t.id)}>{t.label}</button>
        ))}
      </div>
    </div>
  );
}

/* ---- the plans ------------------------------------------------------------- */
function Feats({ feats }: { feats: Feat[] }) {
  return (
    <ul className="price-feats">
      {feats.map((ft, i) => {
        if (typeof ft === 'string' && ft.endsWith(', plus:')) {
          return <li key={i} className="price-feat-lead">{ft}</li>;
        }
        return (
          <li key={i}>
            <Icon name="check" size={15} />
            {typeof ft === 'string'
              ? <span>{ft}</span>
              : <span>{ft.t}<span className="cap"> · {ft.cap}</span></span>}
          </li>
        );
      })}
    </ul>
  );
}

function Amount({ mo, yr, billing }: { mo: number; yr: number; billing: Billing }) {
  const yearly = billing === 'yearly';
  return (
    <>
      <div className="price-amount">
        {mo === 0
          ? <span className="free">Free</span>
          : <><span className="amt">{money(cents(yearly ? yr / 12 : mo))}</span><span className="per">/mo</span></>}
      </div>
      <div className="price-yearnote">{mo === 0 ? null : (yearly ? `${money(yr)} billed yearly` : 'billed monthly')}</div>
    </>
  );
}

function PriceCard({ p, billing, event }: { p: Plan; billing: Billing; event: string }) {
  return (
    <div className={'price-card' + (p.featured ? ' featured' : '')}>
      {p.badge && <div className="price-badge">{p.badge}</div>}
      <h3 className="price-name">{p.name}</h3>
      <p className="price-for">{p.for}</p>
      <Amount mo={p.mo} yr={p.yr} billing={billing} />
      <div className="price-cta">
        <a className={'bk-btn ' + (p.featured ? 'bk-btn-primary' : 'bk-btn-ghost') + ` plausible-event-name=Signup+pricing+${event}`} href={p.href}>{p.cta}</a>
      </div>
      <Feats feats={p.feats} />
    </div>
  );
}

function RepresentativePro({ billing }: { billing: Billing }) {
  const c = PRICING.repPro;
  const [n, setN] = useState(5);
  const yearly = billing === 'yearly';
  const mo = repPrice(n);
  const shown = yearly ? (mo * 10) / 12 : mo;
  return (
    <div className="price-card featured">
      <div className="price-badge">{c.badge}</div>
      <h3 className="price-name">{c.name}</h3>
      <p className="price-for">{c.for}</p>
      <div className="calc-slider">
        <div className="calc-slider-top">
          <label className="calc-slider-label" htmlFor="rep-artists">{c.calcLabel}</label>
          <span className="calc-count" aria-hidden="true">{n}{n === 60 ? '+' : ''}</span>
        </div>
        <input id="rep-artists" type="range" min={1} max={60} value={n}
          onChange={(e) => setN(+e.target.value)} aria-valuetext={n === 60 ? '60 or more artists' : `${n} artists`} />
        <div className="calc-scale" aria-hidden="true"><span>1</span><span>20</span><span>40</span><span>60</span></div>
      </div>
      <div className="price-amount" aria-live="polite">
        <span className="amt">{money(cents(shown))}</span><span className="per">/mo</span>
      </div>
      <div className="price-yearnote">{yearly ? `${money(mo * 10)} billed yearly` : 'billed monthly'}</div>
      <div className="price-cta">
        <a className="bk-btn bk-btn-primary plausible-event-name=Signup+pricing+managers" href={c.href}>{c.cta}</a>
      </div>
      <Feats feats={c.feats} />
    </div>
  );
}

function CrewPanel() {
  const c = PRICING.crew;
  return (
    <div className="crew-panel">
      <div className="crew-panel-main">
        <span className="crew-pill"><Icon name="checkCircle" size={14} />{c.label}</span>
        <h3>{c.h3}</h3>
        <p>{c.desc}</p>
        <ul className="crew-chips">
          {c.feats.map((ft) => <li key={ft}><Icon name="check" size={15} />{ft}</li>)}
        </ul>
      </div>
      <div className="crew-panel-cta">
        <a className="bk-btn bk-btn-primary plausible-event-name=Signup+pricing+crew" href={c.href}>{c.cta}</a>
        <span>{NO_CARD}</span>
        <a className="bk-more crew-panel-link" href={c.link.href}>{c.link.label}<Icon name="arrow" size={16} /></a>
      </div>
    </div>
  );
}

export function PricingPlans() {
  const { tab, billing } = usePricing();
  const pr = PRICING;
  return (
    <div className="bk-wrap" id="plans" role="tabpanel" aria-labelledby={`tab-${tab}`}>
      {tab === 'crew' ? <CrewPanel /> : (
        <div className="price-grid">
          {tab === 'artists'
            ? pr.artists.map((p) => <PriceCard key={p.name} p={p} billing={billing} event="artists" />)
            : <><PriceCard p={pr.repFree} billing={billing} event="managers" /><RepresentativePro billing={billing} /></>}
        </div>
      )}
    </div>
  );
}
