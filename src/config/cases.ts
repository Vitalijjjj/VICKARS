/**
 * Real projects for the cases block (components/proto/blocks/Cases.astro). Media only — the words live in
 * i18n/directions.ts → caseProjects. Sources: materials/source/client/<folder>/ (originals, gitignored).
 */
export interface CaseMedia {
  /** mp4Sm: the phone cut (≤ 900 px wide screens) */
  film?: { mp4: string; mp4Sm?: string; webm?: string; poster: string };
  gallery?: string[];
  image?: string;
  /** a real «before» shot of the same frame as `image`; without it the card mocks «before» with a grime filter */
  before?: string;
  /** vertical 4:5 versions of `image` / `before` for phones (≤ 720 px), shown in the pop-up's big comparison —
   *  the photographer shoots every frame twice, horizontal and vertical (brief: materials/working/review/TZ_fotograf_kejsy.html) */
  imageV?: string;
  beforeV?: string;
}

/** Lamborghini Urus — «Урус мюнхен 2» (client, 2026-12-03): a 10 s film + 16 photos (one duplicate dropped). */
export const urusMedia: CaseMedia = {
  film: { mp4: '/media/case-urus-film-v1.mp4', mp4Sm: '/media/case-urus-film-v1-sm.mp4', webm: '/media/case-urus-film-v1.webm', poster: '/media/case-urus-film-v1-poster.webp' },
  gallery: Array.from({ length: 16 }, (_, i) => `/media/case-urus-${String(i + 1).padStart(2, '0')}.webp`),
};

/** Before/after pairs for the service cases (client, 2026-12-14). ILLUSTRATIONS, not client work: the «after» frames
 *  are our studio renders (or generated in the same bays), the «before» frames were generated from them in Higgsfield
 *  (GPT Image 2.6 edits, so the frame matches pixel for pixel). Sources: materials/working/case-pairs/. Replace with
 *  real photos of real jobs before launch. */
const pair = (k: string): CaseMedia => ({ image: `/media/case-${k}-after.webp`, before: `/media/case-${k}-before.webp` });
export const caseMedia = {
  washBody: pair('wash-body'), washInterior: pair('wash-interior'), washWheel: pair('wash-wheel'),
  ppf: pair('studio-ppf'), polish: pair('studio-polish'), tint: pair('studio-tint'), tuning: pair('studio-tuning'),
} as const;
