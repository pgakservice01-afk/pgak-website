import { FORMULA_VERSION } from "./engine.ts";

/**
 * CCTV lens, field of view and pixel density: pure functions, no React.
 *
 * Geometry is the ideal (pinhole) camera. Real lenses, wide ones especially,
 * bend the image towards the edges, so a datasheet's measured horizontal angle
 * beats one computed from focal length and sensor size. Results are the
 * geometric best case: compression, low light, motion and focus only take
 * detail away.
 */

/** Commonly cited planning values (owner, 30 Nov 2026: "Use standard values"). */
export const PPM_BANDS = [
  { k: "Identify", ppm: 250, use: "Identify a person or read a plate" },
  { k: "Recognise", ppm: 125, use: "Recognise a known person" },
  { k: "Observe", ppm: 62.5, use: "See clothing and actions" },
  { k: "Detect", ppm: 25, use: "See that someone is there" },
] as const;

/** Approximate active widths. A datasheet angle is better than any of these. */
export const SENSORS = [
  { id: "1/3", label: "1/3 inch (about 4.8 mm wide)", widthMm: 4.8 },
  { id: "1/2.8", label: "1/2.8 inch (about 5.6 mm wide)", widthMm: 5.6 },
  { id: "1/2.7", label: "1/2.7 inch (about 5.8 mm wide)", widthMm: 5.8 },
  { id: "1/2", label: "1/2 inch (about 6.4 mm wide)", widthMm: 6.4 },
  { id: "1/1.8", label: "1/1.8 inch (about 7.2 mm wide)", widthMm: 7.2 },
] as const;

export const RESOLUTIONS = [
  { label: "2 MP (1920 × 1080)", h: 1920 },
  { label: "4 MP (2560 × 1440)", h: 2560 },
  { label: "5 MP (2592 × 1944)", h: 2592 },
  { label: "5 MP (2880 × 1620)", h: 2880 },
  { label: "8 MP / 4K (3840 × 2160)", h: 3840 },
  { label: "12 MP (4000 × 3000)", h: 4000 },
] as const;

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const r1 = (n: number) => Math.round(n * 10) / 10;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Horizontal angle of view from focal length and sensor width (ideal lens). */
export function hfovFromLens(focalMm: number, sensorWidthMm: number): number {
  return deg(2 * Math.atan(sensorWidthMm / (2 * focalMm)));
}

/** Distance along the line of sight, from the floor plan distance and the two heights. */
export function slantDistance(horizontalM: number, cameraHeightM: number, targetHeightM: number): number {
  const dh = cameraHeightM - targetHeightM;
  return Math.sqrt(horizontalM * horizontalM + dh * dh);
}

export function bandFor(ppm: number): string {
  for (const b of PPM_BANDS) if (ppm >= b.ppm) return b.k;
  return "Below Detect";
}

export type LensInput = {
  /** Pixels across the image (the first number of the resolution). */
  horizontalPixels: number;
  /** Horizontal angle of view in degrees, from the datasheet or computed. */
  hfovDeg: number;
  /** Sensor width, for the "lens you need" table. */
  sensorWidthMm: number;
  /** Floor-plan distance from the camera to the target. */
  horizontalDistanceM: number;
  cameraHeightM: number;
  targetHeightM: number;
};

export type LensResult = {
  formulaVersion: string;
  valid: boolean;
  slantM: number;
  sceneWidthM: number;
  ppm: number;
  band: string;
  /** Equivalent focal length on the given sensor for the given angle. */
  focalMm: number;
  reach: { k: string; ppm: number; use: string; slantM: number; floorM: number | null }[];
  lensNeeded: { k: string; ppm: number; focalMm: number; hfovDeg: number; sceneWidthM: number }[];
};

export function computeLens(i: LensInput): LensResult {
  const valid =
    i.horizontalPixels > 0 && i.hfovDeg > 0 && i.hfovDeg < 180 && i.sensorWidthMm > 0 && i.horizontalDistanceM >= 0;
  const t = Math.tan(rad(i.hfovDeg) / 2);
  const slant = slantDistance(i.horizontalDistanceM, i.cameraHeightM, i.targetHeightM);
  const dh = Math.abs(i.cameraHeightM - i.targetHeightM);
  const sceneWidth = 2 * slant * t;
  const ppm = sceneWidth > 0 ? i.horizontalPixels / sceneWidth : 0;
  const reach = PPM_BANDS.map((b) => {
    const s = i.horizontalPixels / (2 * t * b.ppm);
    return { k: b.k, ppm: b.ppm, use: b.use, slantM: r1(s), floorM: s > dh ? r1(Math.sqrt(s * s - dh * dh)) : null };
  });
  const lensNeeded = PPM_BANDS.map((b) => {
    const w = i.horizontalPixels / b.ppm;
    return {
      k: b.k,
      ppm: b.ppm,
      sceneWidthM: r2(w),
      focalMm: slant > 0 ? r1((i.sensorWidthMm * slant) / w) : 0,
      hfovDeg: slant > 0 ? r1(deg(2 * Math.atan(w / (2 * slant)))) : 0,
    };
  });
  return {
    formulaVersion: FORMULA_VERSION,
    valid,
    slantM: r2(slant),
    sceneWidthM: r2(sceneWidth),
    ppm: r1(ppm),
    band: bandFor(ppm),
    focalMm: r2(i.sensorWidthMm / (2 * t)),
    reach,
    lensNeeded,
  };
}
