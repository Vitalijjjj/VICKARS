import type { UIKey, Locale } from '@/i18n/ui';

/**
 * Single source of truth for the site structure.
 *
 * `status: 'live'`    → rendered as a working link.
 * `status: 'planned'` → rendered as a non-interactive item marked "soon" (no fake links).
 * When a section or page is built, flip its status to 'live' — navigation updates everywhere.
 */
export type Status = 'live' | 'planned';

export interface HomeSection {
  id: string;            // DOM id on the home page (anchor target)
  label: UIKey;
  status: Status;
  group: 'space' | 'service' | 'trust' | 'contact';
  primary?: boolean;     // shown directly in the desktop capsule; others go to "More"
  /** a page of its own (locale-relative path) instead of a home-page anchor */
  href?: string;
  /** only on these locales' home pages (all locales run the new design now; kept for future per-locale blocks) */
  locales?: Locale[];
}

/** The menu (client, 2026-12-17): Мийка · Детейлінг · Клубні карти · Контакти · Ще (самомийка, лаунж, тарифи, кейси). */
export const homeSections: HomeSection[] = [
  { id: 'wash',      label: 'nav.wash',      status: 'live', group: 'service', primary: true, href: '/levels/car-wash/' },
  { id: 'detailing', label: 'nav.detailing', status: 'live', group: 'service', primary: true, href: '/levels/detailing-studio/' },
  { id: 'cards',     label: 'nav.cards',     status: 'live', group: 'service', primary: true },   // tariffs switched to the club cards
  { id: 'contacts',  label: 'nav.contacts',  status: 'live', group: 'contact', primary: true },   // map + footer
  { id: 'self-wash', label: 'nav.selfWash',  status: 'live', group: 'space',   href: '/levels/self-wash/' },
  { id: 'lounge',    label: 'nav.lounge',    status: 'live', group: 'space',   href: '/levels/lounge-showroom/' },
  { id: 'pricing',   label: 'nav.pricing',   status: 'live', group: 'service' },
  { id: 'cases',     label: 'nav.cases',     status: 'live', group: 'trust' },
];
/** sections that exist on this locale's home page */
export const homeSectionsFor = (locale: Locale) => homeSections.filter((s) => !s.locales || s.locales.includes(locale));

/** Booking target for the header CTA (lives inside the pricing / CTA-form section). */
export const booking = { id: 'booking', status: 'live' as Status };

export const navGroups = ['space', 'service', 'trust', 'contact'] as const;
export const navGroupLabel: Record<(typeof navGroups)[number], UIKey> = {
  space: 'nav.group.space',
  service: 'nav.group.service',
  trust: 'nav.group.trust',
  contact: 'nav.group.contact',
};

/** Future standalone pages (paths are locale-relative; see localePath()). */
export const futurePages = {
  levelLounge: { path: '/levels/lounge-showroom/', status: 'live' as Status },
  levelWash: { path: '/levels/car-wash/', status: 'live' as Status },
  levelStudio: { path: '/levels/detailing-studio/', status: 'live' as Status },
  // UA only so far (DirectionPage / contacts in the new design); RU/EL link to the home sections instead
  selfWash: { path: '/levels/self-wash/', status: 'live' as Status },
  contacts: { path: '/contacts/', status: 'live' as Status },
};
