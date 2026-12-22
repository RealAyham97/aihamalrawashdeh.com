/** Points and games for [us, them]. Points count 0 to 3 for 0, 15, 30, 40. */
export type Padel = { points: [number, number]; games: [number, number] };

export const POINTS = ["0", "15", "30", "40"];

/** The ball on the drawn court: where it is, its size against the nearest, and its shadow. */
export type Ball = { x: number; y: number; scale: number; ground: number };

// The court in the drawing: its near edge, and where its side lines would meet.
const NEAR = 390;
const VANISH = -437;
/** A spot on the court. far is 1 at the near edge and grows away; high is in court widths. */
function see(across: number, far: number, high: number): Ball {
  const scale = 1 / far;
  const ground = VANISH + (NEAR - VANISH) * scale;
  return { x: 300 + 260 * across * scale, y: ground - high * 260 * scale, scale, ground };
}

type Hop = { to: [across: number, far: number]; high: number };
/** Where the ball waits, at the near service line. */
const SERVE: [number, number] = [0, 1.08];
export const REST = see(...SERVE, 0);

/**
 * One point as a list of evenly timed positions. We serve; it lands on their
 * side and bounces past them, or they return it and it bounces past us.
 */
export function rally(side: 0 | 1, aim: number): { path: Ball[]; bounces: number[] } {
  const hops: Hop[] = side
    ? [
        { to: [aim, 1.48], high: 0.5 },
        { to: [aim * 1.1, 1.6], high: 0.16 },
        { to: [aim * 0.3, 1.12], high: 0.55 },
        { to: [aim * 0.1, 0.94], high: 0.2 },
      ]
    : [
        { to: [aim, 1.48], high: 0.5 },
        { to: [aim * 1.2, 1.72], high: 0.2 },
      ];
  const path = [REST];
  const bounces: number[] = [];
  let [across, far] = SERVE;
  for (const { to, high } of hops) {
    const steps = Math.round(8 + high * 24); // a higher ball stays up longer
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const at = see(
        across + (to[0] - across) * t,
        far + (to[1] - far) * t,
        high * 4 * t * (1 - t),
      );
      path.push(at);
    }
    [across, far] = to;
    bounces.push(path.length - 1);
  }
  return { path, bounces };
}

/** One point to a side. 40-40 is a golden point: the next one wins the game. */
export function scorePoint({ points, games }: Padel, side: 0 | 1): Padel & { won: boolean } {
  const p: [number, number] = [...points];
  const g: [number, number] = [...games];
  if (p[side] < 3) {
    p[side]++;
    return { points: p, games: g, won: false };
  }
  g[side]++;
  return { points: [0, 0], games: g, won: true };
}
