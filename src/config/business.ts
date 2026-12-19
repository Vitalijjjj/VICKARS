/**
 * Business data — the ONLY place to fill in real facts. `null` = not provided yet: the site shows a clear
 * "coming soon" state instead of inventing anything. Replace values as the client sends them.
 */
export const business = {
  phone: '+357 99 571407' as string | null,
  email: null as string | null,
  address: null as string | null,        // official street address — not issued yet
  city: { uk: 'Лімасол, Кіпр', ru: 'Лимасол, Кипр', el: 'Λεμεσός, Κύπρος', en: 'Limassol, Cyprus' },
  /** pin from the client (Google Maps) */
  geo: { lat: 34.7224344, lng: 33.0291954 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=34.7224344,33.0291954' as string | null,
  hours: '08:00–18:00' as string | null,  // preliminary (brief: «ще не вирішили»)
  hoursPreliminary: true,
  website: 'https://vikcars-limassol.com/',
  instagram: null as string | null,
  /** WhatsApp chat (wa.me, digits only). ASSUMPTION: the same number as `phone` — confirm with the client. */
  whatsapp: '35799571407' as string | null,
  /** Telegram / Viber by phone number (same ASSUMPTION) — replace with the client's handles when they send them */
  telegram: 'https://t.me/+35799571407' as string | null,
  viber: 'viber://chat?number=%2B35799571407' as string | null,

  /** company details for the footer (client will send) — null shows a draft placeholder */
  legalName: null as string | null,
  vat: null as string | null,

  /** EUR by car class S · M · Prestige (client's price lists, 2026-12-18): wash programmes VIK Essential and
   *  VIK Signature, and the annual club card */
  washPrices: { essential: [45, 55, 65], signature: [110, 160, 200], club: [1500, 1800, 2100] } as Record<'essential' | 'signature' | 'club', [number, number, number]>,

  /** prices per service (EUR) — null shows "price on request / soon" */
  prices: {
    handWash: null as number | null,
    detailing: null as number | null,
    ceramic: null as number | null,
    ppf: null as number | null,
    tint: null as number | null,
    tuning: null as number | null,
  },

  /** client / partner logos: { name, src } — empty shows placeholder slots */
  clients: [] as { name: string; src: string }[],

  /** reviews: { author, text, rating } — empty shows the "after opening" state */
  reviews: [] as { author: string; text: string; rating: number }[],
} as const;

export type ServiceKey = keyof typeof business.prices;
