/**
 * Phone field of the booking pop-up: the countries a visitor can pick (flag + dial code) and the national number
 * mask of each. `#` is a digit; everything else is shown as typed. `trunk` is the domestic prefix people often type
 * out of habit (0 in Ukraine/UK, 8 in Russia) — it is dropped when the number is otherwise one digit too long.
 * `min` — the shortest valid national number when it can vary (Germany). Cyprus is the default.
 */
export interface PhoneCountry { iso: string; dial: string; mask: string; trunk?: string; min?: number }

export const phoneCountries: PhoneCountry[] = [
  { iso: 'CY', dial: '357', mask: '## ######' },
  { iso: 'GR', dial: '30', mask: '### ### ####' },
  { iso: 'UA', dial: '380', mask: '## ### ## ##', trunk: '0' },
  { iso: 'RU', dial: '7', mask: '### ###-##-##', trunk: '8' },
  { iso: 'GB', dial: '44', mask: '#### ######', trunk: '0' },
  { iso: 'IL', dial: '972', mask: '## ### ####', trunk: '0' },
  { iso: 'LB', dial: '961', mask: '## ### ###', trunk: '0' },
  { iso: 'AE', dial: '971', mask: '## ### ####', trunk: '0' },
  { iso: 'DE', dial: '49', mask: '### ########', trunk: '0', min: 10 },
  { iso: 'PL', dial: '48', mask: '### ### ###' },
  { iso: 'RO', dial: '40', mask: '### ### ###', trunk: '0' },
  { iso: 'BG', dial: '359', mask: '## ### ####', trunk: '0' },
  { iso: 'US', dial: '1', mask: '(###) ###-####' },
];

export const flagOf = (iso: string) => String.fromCodePoint(...[...iso].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
export const maxDigits = (c: PhoneCountry) => c.mask.split('#').length - 1;
export const isComplete = (c: PhoneCountry, digits: string) => digits.length >= (c.min ?? maxDigits(c)) && digits.length <= maxDigits(c);

/** National digits → the mask, up to the last digit typed (no dangling separators). */
export function formatPhone(c: PhoneCountry, digits: string): string {
  let out = '';
  let i = 0;
  for (const ch of c.mask) {
    if (i >= digits.length) break;
    if (ch === '#') out += digits[i++];
    else out += ch;
  }
  return out;
}

const byDial = [...phoneCountries].sort((a, b) => b.dial.length - a.dial.length);
const matchDial = (digits: string) => byDial.find((c) => digits.startsWith(c.dial));

/**
 * What the visitor typed or pasted → { country, national digits }. «+380…» or «00380…» switches the country by its
 * dial code; a number that is too long for the current country is read as trunk prefix + number («067…» in Ukraine)
 * or as an international number typed without «+» («357 99…»). `pending` = an international prefix that matches no
 * country yet («+3»): leave the text as it is until it does.
 */
export function readPhone(raw: string, current: PhoneCountry): { country: PhoneCountry; digits: string; pending?: boolean } {
  let d = raw.replace(/\D/g, '');
  const intl = /^\s*(\+|00)/.test(raw);
  if (intl) {
    if (/^\s*00/.test(raw)) d = d.slice(2);
    const c = matchDial(d);
    if (!c) return { country: current, digits: d, pending: true };
    return { country: c, digits: d.slice(c.dial.length, c.dial.length + maxDigits(c)) };
  }
  const max = maxDigits(current);
  if (d.length > max) {
    if (current.trunk && d.startsWith(current.trunk) && d.length - 1 <= max) return { country: current, digits: d.slice(1) };
    const c = matchDial(d);
    if (c) return { country: c, digits: d.slice(c.dial.length, c.dial.length + maxDigits(c)) };
  }
  return { country: current, digits: d.slice(0, max) };
}
