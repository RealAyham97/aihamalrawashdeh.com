/** Points and games for [us, them]. Points count 0 to 3 for 0, 15, 30, 40. */
export type Padel = { points: [number, number]; games: [number, number] };

export const POINTS = ["0", "15", "30", "40"];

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
