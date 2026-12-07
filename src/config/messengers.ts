/**
 * Messengers: brand icon + colour + link (from config/business.ts). Used by the booking pop-up (Tariffs) and the
 * contacts card (ContactsMap). `null` link = not set: callers fall back to the phone.
 */
import { business } from './business';

export interface Messenger { id: 'viber' | 'telegram' | 'whatsapp'; name: string; color: string; href: string | null; icon: string }

export const messengers: Messenger[] = [
  { id: 'viber', name: 'Viber', color: '#7360f2', href: business.viber, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11.6 2c-2.2 0-6.5.3-8.4 2.1C1.8 5.5 1.3 7.6 1.2 10.2c0 2.6-.1 7.4 4.5 8.7v2c0 .5.4.8.8.5l2.4-2.6c4.3.4 7.5-.4 7.9-.6 3.4-1.1 4.6-4.7 4.8-8.1.2-3.8-.7-6.4-2.1-7.5C18.5 2.2 14.6 2 11.6 2zm.5 2.4c.2 0 .3.1.3.3s-.1.3-.3.3a5.5 5.5 0 0 1 5.4 5.6c0 .2-.1.3-.3.3s-.3-.1-.3-.3a4.9 4.9 0 0 0-4.8-5zm-4.3 1c.3 0 .5.1.7.4l1 1.4c.2.4.2.8-.1 1.1l-.5.4c-.2.2-.3.4-.2.7a6.6 6.6 0 0 0 3.6 3.6c.3.1.5 0 .7-.2l.4-.5c.3-.4.7-.4 1.1-.1l1.4 1c.4.3.4.8.1 1.2-.5.7-1.2 1.2-2 1-3.5-1-6.6-4.1-7.5-7.6-.2-.8.3-1.5 1-2 .1-.2.2-.3.3-.4zm4.6.6a3.7 3.7 0 0 1 3.6 3.7c0 .2-.1.3-.3.3s-.3-.1-.3-.3a3.1 3.1 0 0 0-3-3.1c-.2 0-.3-.1-.3-.3s.1-.3.3-.3zm.1 1.6c1 0 1.9.9 1.9 2 0 .2-.1.3-.3.3s-.3-.1-.3-.3c0-.8-.6-1.4-1.3-1.4-.2 0-.3-.1-.3-.3s.1-.3.3-.3z"/></svg>' },
  { id: 'telegram', name: 'Telegram', color: '#29a9eb', href: business.telegram, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 3.6 2.9 10.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.8.8s.6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.6zM9.6 13.4l8.6-5.4c.4-.3.8-.1.5.2l-7.1 6.4-.3 3.3-1.7-4.5z"/></svg>' },
  { id: 'whatsapp', name: 'WhatsApp', color: '#25d366', href: business.whatsapp ? `https://wa.me/${business.whatsapp}` : null, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.2-.2-.2-.5-.4z"/></svg>' },
];
