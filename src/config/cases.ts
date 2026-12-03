/**
 * Real projects for the cases block (components/proto/blocks/Cases.astro). Media only — the words live in
 * i18n/directions.ts → caseProjects. Sources: materials/source/client/<folder>/ (originals, gitignored).
 */
export interface CaseMedia {
  /** mp4Sm: the phone cut (≤ 900 px wide screens) */
  film?: { mp4: string; mp4Sm?: string; webm?: string; poster: string };
  gallery?: string[];
  image?: string;
}

/** Lamborghini Urus — «Урус мюнхен 2» (client, 2026-12-03): a 10 s film + 16 photos (one duplicate dropped). */
export const urusMedia: CaseMedia = {
  film: { mp4: '/media/case-urus-film-v1.mp4', mp4Sm: '/media/case-urus-film-v1-sm.mp4', webm: '/media/case-urus-film-v1.webm', poster: '/media/case-urus-film-v1-poster.webp' },
  gallery: Array.from({ length: 16 }, (_, i) => `/media/case-urus-${String(i + 1).padStart(2, '0')}.webp`),
};
