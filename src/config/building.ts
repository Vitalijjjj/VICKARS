import type { UIKey } from '@/i18n/ui';
import { futurePages } from './site';

/**
 * Geometry of the approved render — v5 (materials/approved/v5/04_VIKCARS_render_v5_1633x963.png):
 * building per drawings REV 2026-11-30 (west elevation 203) + the client's comments of 2026-12-01: half wall left
 * of the two car-wash bays, roller shutters (open), entrance door on the core, bin store with louvre doors,
 * concrete-grey render walls, exit driveway on the right; on the left a one-lane driveway, the boundary fence and,
 * behind it on the neighbouring plot, the touchless self-service wash (client's follow-up).
 * Same camera and frame as v3/v4: everything outside the edited mask is unchanged pixel-for-pixel.
 * All coordinates are in the render's own pixels, so overlays stay locked to the architecture
 * at any viewport size and zoom.
 */
export const RENDER = { width: 1633, height: 963 } as const;

/** The intro video is 1634×964: the approved frame plus a 1 px edge on the right/bottom (H.264 needs even sizes). */
export const VIDEO = { width: 1634, height: 964, handoffAt: 3.5, src: '/media/vikcars-intro-v5-1.mp4' } as const;

/** The approved still (handoff target, fallback, LCP image) and its parallax depth layers (build_depth_layers.py). */
export const STILL = '/media/vikcars-render-v5-1.webp';
export const DEPTH_SRC = { sky: '/media/depth-sky-v5-1.webp', scene: '/media/depth-scene-v5-1.webp', near: '/media/depth-near-v5-1.webp' } as const;
/** Depth layers of the portrait plate (build_depth_layers.py --plate): the plate exactly as the phone shows it
 * (render band over the outpainted plate through the frame's fade), 96 px overscan for the tilt amplitudes. */
export const DEPTH_SRC_MOBILE = { sky: '/media/depth-sky-mobile-v5-1.webp', scene: '/media/depth-scene-mobile-v5-1.webp', near: '/media/depth-near-mobile-v5-1.webp' } as const;

/**
 * Portrait plate for tall viewports (phones, portrait tablets): the approved render's band X 249–1401 sits
 * pixel-identical at (0, 480) inside a 1152×2048 (9:16) plate whose sky and foreground were outpainted
 * (materials/approved/v5/mobile/ — the v3 plate with the v5 band pasted in under the edit mask). It lies under the render frame in render-pixel units, so every overlay stays
 * locked to the architecture; the matching 9:16 sketch → photo intro plays on it instead of the 16:9 one.
 * `media` must equal the <source media> of the portrait video (CinemaStage).
 */
export const MOBILE_PLATE = {
  src: '/media/vikcars-plate-mobile-v5.webp',
  video: '/media/vikcars-intro-mobile-v5-sm.mp4',   // 720×1280 crf 24 (≈ 580 KB); full 1080×1920 master: materials/approved/v5/mobile/
  media: '(max-aspect-ratio: 1/1)',
  x0: 249, y0: 480, w: 1152, h: 2048,
} as const;

/** Area that must never be cropped (building, planters, a little air around it). */
export const SAFE_BOX = { x: 395, y: 280, w: 860, h: 490 } as const;

/** Point the scroll camera zooms towards: centre of SHOT, so the building sits right of centre and the
 * self-service wash on the left plot stays in the final frame. */
export const FOCUS = { x: 665, y: 533 } as const;

/** What the scroll camera's final frame must hold (sizes the zoom): self-service wash canopy → building slab end. */
export const SHOT = { x: 110, y: 291, w: 1110, h: 447 } as const;

/** Self-service touchless wash on the neighbouring plot, behind the fence (render px): its marker links to the home
 * #self-wash section. */
export const SELF_WASH = { marker: { x: 150, y: 598 }, section: 'self-wash' } as const;

/** The building itself: slab end to slab end, lift-overrun top to the pavement (used to size the zoom). */
export const BUILDING = { x: 427, y: 291, w: 793, h: 447, base: 738 } as const;

/** X-ray of the underground car park (shown while −01 is hovered/selected), placed in render pixels. */
export const XRAY = { src: '/media/vikcars-xray-v3-2.webp', x: 290, y: 725, w: 1160, h: 254 } as const;

/** Level markers sit at the left edge of the core: +01 on the lounge glass, 00 on the rendered core. */
export const MARKERS = { up1: { x: 905, y: 425 }, ground: { x: 905, y: 610 } } as const;

/**
 * Depth word in the sky, behind the building (render pixels): exactly as wide as the roof (427–1220) —
 * `w` is applied as SVG textLength, so the width holds whatever the font rendering. Baseline just above the
 * roof top (329) — raised from 347 (2026-12-03, client: the word must read at a glance), so the whole word stands
 * clear of the slab and only the lift overrun cuts in. Lives in the depth stack between sky and scene.
 */
export const WORD = { text: 'DETAILING', x: 823, baseline: 322, size: 160, w: 793 } as const;

export interface Level {
  id: 'up1' | 'ground' | 'down1';
  code: string;          // "+01", "00", "−01"
  name: string;          // brand name of the direction (kept in English by design)
  text: UIKey;           // localized descriptor
  page: string;          // future page path
  /** Clickable / highlight zone in render pixels. Underground uses a marker instead of a facade zone. */
  zone?: { x: number; y: number; w: number; h: number; r: number };
  marker?: { x: number; y: number };
  /** Where the leader line + label attach (right edge of the zone). */
  anchor: { x: number; y: number };
  /** Level landing: URL slug, interior image, and the "window" on the facade the transition opens through (render px). */
  slug: string;
  image: string;
  window: { x: number; y: number; w: number; h: number };
  /** Signature move of the building → level transition. */
  move: 'glass' | 'bay' | 'dive';
}

export const levels: Level[] = [
  {
    id: 'up1',
    code: '+01',
    name: 'Lounge & Showroom',
    text: 'level.up1.text',
    page: futurePages.levelLounge.path,
    zone: { x: 427, y: 331, w: 793, h: 159, r: 4 },
    anchor: { x: 1220, y: 410 },
    slug: 'lounge-showroom',
    image: '/media/level-lounge-showroom-v2.webp',
    window: { x: 664, y: 376, w: 410, h: 110 },   // the long glass curtain wall
    move: 'glass',
  },
  {
    id: 'ground',
    code: '00',
    name: 'Hand Wash',
    text: 'level.ground.text',
    page: futurePages.levelWash.path,
    zone: { x: 427, y: 490, w: 793, h: 248, r: 4 },
    anchor: { x: 1220, y: 615 },
    slug: 'car-wash',
    image: '/media/level-car-wash-v2.webp',
    window: { x: 548, y: 548, w: 330, h: 188 },   // the two car-wash bays (roller shutters open)
    move: 'bay',
  },
  {
    id: 'down1',
    code: '−01',
    name: 'Detailing Studio',
    text: 'level.down1.text',
    page: futurePages.levelStudio.path,
    marker: { x: 905, y: 803 },
    anchor: { x: 1220, y: 738 },
    slug: 'detailing-studio',
    image: '/media/level-detailing-studio-v2.webp',
    window: { x: 333, y: 736, w: 977, h: 202 },   // the x-ray section
    move: 'dive',
  },
];

/**
 * Depth stack (layers built by `materials/working/build_depth_layers.py` from the approved render, which is
 * not modified). Amplitudes are in render px at full deflection — converted to CSS px with the current fit
 * scale, so the motion is proportional on every screen and always smaller than the mirrored overscan.
 * `layers` — mouse (desktop): ≈ CSS px at a 1440 px viewport: sky 6/4 · word 9/6 · scene 17/9 · near 28/15.
 * `tilt` — phone tilt (touch screens, DeviceOrientation): the phone shows the plate at ~0.44 px per render px,
 * so the amplitudes are larger — ≈ CSS px at 375 px: sky 6/4 · word 8/5 · scene 11/7 · near 24/13; the
 * scene−sky gap stays the desktop one (12 px), so no more of the filled sky shows beside the building.
 * A stack with a smaller overscan (the 16:9 frame on a phone held sideways) scales its tilt down to fit.
 */
export const DEPTH = {
  overscan: 48,
  plateOverscan: 96,
  layers: {
    sky: { x: 6, y: 4 },
    word: { x: 10, y: 6 },
    scene: { x: 18, y: 10 },
    near: { x: 30, y: 16 },
  },
  tilt: {
    sky: { x: 14, y: 9 },
    word: { x: 18, y: 11 },
    scene: { x: 26, y: 15 },
    near: { x: 54, y: 30 },
  },
  /** degrees of tilt away from the resting hold that give full deflection */
  tiltRange: 16,
} as const;
export type DepthLayer = keyof typeof DEPTH.layers;
