/* The pictures of the app on the home: pieces of its real screens, drawn in
   HTML from beckstage-fe (5e3d9d1d) with the example show (`SHOW` in
   src/data/site.ts). Static: rendered at build time, no script. Each component
   names the app component it follows. Tokens are the app's (constants/theme). */
import type { ReactNode } from 'react';
import { mdiBank, mdiCalendarBlank, mdiHomeOutline } from '@mdi/js';

/** One Material Design glyph, as the app draws it (MaterialCommunityIcons). */
export function Mdi({ d, size = 16, color = 'currentColor', className }: { d: string; size?: number; color?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <path fill={color} d={d} />
    </svg>
  );
}

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');

/** Avatar with no photo: the initials, as the app's `Avatar` draws them. */
export function Initials({ name, size, bg = '#ffe0b2', color = '#c84300', shape = 'circle' }: {
  name: string; size: number; bg?: string; color?: string; shape?: 'circle' | 'square' | 'rounded';
}) {
  const radius = shape === 'circle' ? size / 2 : shape === 'rounded' ? size * 0.28 : 6;
  return (
    <span className="ax-av" style={{ width: size, height: size, borderRadius: radius, background: bg, color, fontSize: size * 0.36 }}>
      {initials(name)}
    </span>
  );
}

/** The Beckstage mark (the wordmark's three shapes). */
export function Mark({ size = 32, color = '#ff8f00' }: { size?: number; color?: string }) {
  return (
    <svg viewBox="10 205 86 90" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <path fill={color} d="M72.57,249.06c11.96,0,21.66-9.7,21.66-21.66h0c0-11.96-9.7-21.66-21.66-21.66h-.31c-11.96,0-21.66,9.7-21.66,21.66v12.13c0,5.26-4.27,9.53-9.53,9.53h-23.95c-5.26,0-9.53,4.27-9.53,9.53v24.26c0,5.26,4.27,9.53,9.53,9.53h24.57c5.26,0,9.53-4.27,9.53-9.53v-24.26c0-5.26,4.27-9.53,9.53-9.53h11.82Z" />
      <rect fill={color} x="12.5" y="210.65" width="24.4" height="24.4" rx="7.38" ry="7.38" />
      <circle fill={color} cx="77.52" cy="275.68" r="11.8" />
    </svg>
  );
}

/** A phone: the screen at 360 wide, inside a plain bezel. */
export function Phone({ children, height = 740, className }: { children: ReactNode; height?: number; className?: string }) {
  return (
    <div className={'ax-phone' + (className ? ' ' + className : '')}>
      <div className="ax-phone-screen" style={{ height }}>
        <div className="ax-status"><span>9:41</span><i aria-hidden="true"></i></div>
        {children}
      </div>
    </div>
  );
}

/** A browser window around the web app. */
export function Browser({ children, width, height, url }: { children: ReactNode; width: number; height: number; url: string }) {
  return (
    <div className="ax-browser" style={{ width }}>
      <div className="ax-browser-bar"><span className="ax-dots"><i></i><i></i><i></i></span><span className="ax-url">{url}</span></div>
      <div className="ax-browser-body" style={{ height }}>{children}</div>
    </div>
  );
}

/** The phone's tab bar ((tabs)/_layout): Home, Bookings, Balance and the
 *  person (their first name, the avatar at 0.6 unless focused). The focused
 *  tab is orange, the others onChromeFaint. A booking's pages sit under
 *  Bookings, so Bookings is focused there too. */
export function TabBar({ active, person }: { active: 'home' | 'bookings' | 'balance'; person: string }) {
  const tabs = [
    { id: 'home', label: 'Home', d: mdiHomeOutline },
    { id: 'bookings', label: 'Bookings', d: mdiCalendarBlank },
    { id: 'balance', label: 'Balance', d: mdiBank },
  ] as const;
  return (
    <div className="ax-tabbar">
      {tabs.map((t) => {
        const c = t.id === active ? '#ff8f00' : 'rgba(255,255,255,0.55)';
        return <span key={t.id} style={{ color: c }}><Mdi d={t.d} size={26} color={c} />{t.label}</span>;
      })}
      <span className="is-me"><Initials name={person} size={28} />{person.split(' ')[0]}</span>
    </div>
  );
}
