// The mosaic as plain data, with no 3D: which tiles exist, where they sit in
// the eye, and what colour each one is. Shared by the WebGL engine, the flat
// canvas version, the share image and the tests.

export type Kind = "eye" | "fleet" | "funnel" | "hello";

/** One tile per vehicle on the Gargash fleet map. */
export const N = 2471;
/** Tile size in the eye, in scene units. */
export const S = 0.174;
export const TAU = Math.PI * 2;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => t * t * (3 - 2 * t);

// Tile colour codes, indexes into GLASS.
export const PAPER = 0;
export const STONE = 1;
export const SAFFRON = 2;
export const RED = 3;
export const TEAL = 4;
export const GARNET = 5;
export const WINE = 6;
export const BLACK = 7;
export const ROSE = 8;
export const DIM = 9;

/** The Petra glass colours. Keep in step with the :root block in app/globals.css. */
export const GLASS = [
  "#fbfbf6",
  "#e09c84",
  "#f2a63b",
  "#c63a22",
  "#3a9c8c",
  "#8e1f3c",
  "#3d0a1c",
  "#1c1013",
  "#f0b3a4",
  "#6b2a40",
];

// Seeded, so the mosaic is laid the same way on every visit.
let seed = 11;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** Four random offsets per tile, each from -0.5 to 0.5. */
export const jit = Float32Array.from({ length: N * 4 }, () => rnd() - 0.5);
/** One random number from 0 to 1 per tile. */
export const rank = Float32Array.from({ length: N }, rnd);
/** The tiles in shuffled order, so each scene uses tiles from all over. */
export const perm = Array.from({ length: N }, (_, i) => i);
for (let i = N - 1; i; i--) {
  const j = Math.floor(rnd() * (i + 1));
  [perm[i], perm[j]] = [perm[j], perm[i]];
}

/* ---------- the eye ---------- */

export type EyeTile = {
  x: number;
  y: number;
  /** Rotation. */
  a: number;
  /** Fixed colour. Missing for tiles inside the lids, which follow the gaze. */
  c?: number;
  /** How worn the mosaic is here: 0 is tight, 3 is a tile lying on its own. */
  loose: number;
};

const LID_H = 2.35;
const LID_R = (25 + LID_H * LID_H) / (2 * LID_H);
const LID_C = LID_R - LID_H;
/** Height of the eyelid above the middle line at x. */
const lid = (x: number) => Math.sqrt(Math.max(0, LID_R * LID_R - x * x)) - LID_C;

const BANDS = [
  BLACK,
  BLACK,
  WINE,
  STONE,
  SAFFRON,
  RED,
  RED,
  STONE,
  PAPER,
  TEAL,
  TEAL,
  WINE,
  PAPER,
  STONE,
  ROSE,
  STONE,
  PAPER,
  STONE,
];

function layEye(): EyeTile[] {
  const out: EyeTile[] = [];
  // Inside the lids: rings around the centre.
  for (let r = S / 2; r < 5.2; r += S) {
    const n = Math.max(3, Math.round((TAU * r) / S));
    const start = rnd() * TAU;
    for (let k = 0; k < n; k++) {
      const a = start + (k / n) * TAU;
      const x = r * Math.cos(a);
      const y = r * Math.sin(a);
      if (Math.abs(x) < 4.86 && Math.abs(y) < lid(x) - S * 0.2) {
        out.push({ x, y, a: a + Math.PI / 2, loose: 0 });
      }
    }
  }
  // Around the lids: coloured bands that wear away towards the outside.
  const strays = 40;
  for (let k = 0; out.length < N - strays; k++) {
    for (const side of [1, -1]) {
      const R = LID_R + (k + 0.5) * S;
      const from = Math.asin(LID_C / R);
      const arc = Math.PI - 2 * from;
      const n = Math.round((arc * R) / S);
      const loose = Math.max(0, k - 7) * 0.1;
      for (let j = 0; j < n && out.length < N - strays; j++) {
        const a = from + ((j + 0.5) / n) * arc;
        if (rnd() < loose) continue;
        out.push({
          x: R * Math.cos(a),
          y: side * (R * Math.sin(a) - LID_C),
          a: side * (a + Math.PI / 2),
          c: BANDS[k] ?? STONE,
          loose,
        });
      }
    }
  }
  while (out.length < N) {
    const a = rnd() * TAU;
    const d = 1 + rnd() * 0.22;
    out.push({
      x: Math.cos(a) * 7.1 * d,
      y: Math.sin(a) * 3.9 * d,
      a: rnd() * 6,
      c: [STONE, PAPER, RED, TEAL][Math.floor(rnd() * 4)],
      loose: 3,
    });
  }
  return out;
}
export const eye = layEye();

/** Colour of eye tile i while looking at (gx, gy). blink runs 0 (open) to 1 (shut). */
export function eyeCode(i: number, gx = 0, gy = 0, blink = 0): number {
  const e = eye[i];
  if (e.c !== undefined) return e.c;
  const top = lid(e.x);
  if (blink > 0.01 && e.y > mix(top, -top, blink)) return i % 5 ? STONE : ROSE;
  const dx = e.x - gx;
  const dy = e.y - gy;
  const r = Math.hypot(dx, dy) * 0.9;
  const h = jit[i * 4];
  if (Math.hypot(dx + 0.52, dy - 0.62) < 0.31) return PAPER;
  if (r < 0.78) return BLACK;
  if (r < 0.98) return SAFFRON;
  if (r < 1.32) return h > 0.3 ? SAFFRON : TEAL;
  if (r < 1.6) return h > 0.1 ? GARNET : TEAL;
  if (r < 1.95) return h > 0.44 ? TEAL : GARNET;
  if (r < 2.14) return WINE;
  if (top - e.y < 0.34) return STONE;
  return h > 0.46 ? STONE : PAPER;
}

/** The eye drawn flat, for the laptop screen and for browsers without WebGL. */
export function drawEye(canvas: HTMLCanvasElement, gx = 0, gy = 0, blink = 0) {
  const c = canvas.getContext("2d");
  if (!c) return;
  const k = canvas.width / 15.4;
  const side = S * 0.86 * k;
  c.clearRect(0, 0, canvas.width, canvas.height);
  eye.forEach((e, i) => {
    c.save();
    c.translate(canvas.width / 2 + e.x * k, canvas.height / 2 - e.y * k);
    c.rotate(-e.a);
    c.fillStyle = GLASS[eyeCode(i, gx, gy, blink)];
    c.fillRect(-side / 2, -side / 2, side, side);
    c.restore();
  });
}

/* ---------- the fleet ---------- */

export const FLEET = [
  { en: "GAC", ar: "جي إيه سي", count: 960, c: PAPER },
  { en: "Mercedes", ar: "مرسيدس", count: 600, c: SAFFRON },
  { en: "Alfa Romeo", ar: "ألفا روميو", count: 452, c: RED },
  { en: "Other", ar: "أخرى", count: 358, c: TEAL },
  { en: "Tesla", ar: "تسلا", count: 68, c: ROSE },
  { en: "Toyota", ar: "تويوتا", count: 33, c: STONE },
];
