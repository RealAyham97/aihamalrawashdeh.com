// Words and the dollar sign as tiles, with no 3D. Shared by the engine and the
// flat version.
import { N, PAPER, SAFFRON, TEAL, WINE, perm, rank } from "./tiles";

/** Draws text at a font size and returns its filled pixels. */
function letters(family: string): (text: string, px: number) => [number, number][] {
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 160;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  return (text, px) => {
    if (!g) return [];
    g.clearRect(0, 0, 400, 160);
    g.font = `900 ${px}px ${family}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 200, 80);
    const d = g.getImageData(0, 0, 400, 160).data;
    const cells: [number, number][] = [];
    for (let y = 0; y < 160; y++)
      for (let x = 0; x < 400; x++) if (d[(y * 400 + x) * 4 + 3] > 120) cells.push([x, y]);
    return cells;
  };
}

const LAYERS = 3;
/**
 * A dollar sign three tiles deep: x, y, z and size for each tile. The lowest
 * ranks lie on top, because those are the visitors who enquire and buy.
 */
export function layDollar(draw: ReturnType<typeof letters>): number[][] {
  let cells: [number, number][] = [];
  for (let px = 30; px < 130 && cells.length * LAYERS < N; px++) cells = draw("$", px);
  if (cells.length * LAYERS < N) return [];
  const xs = cells.map((c) => c[0]);
  const ys = cells.map((c) => c[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const p = DOLLAR_H / (y1 - y0 + 1);
  const mixed = perm.filter((q) => q < cells.length);
  const out: number[][] = [];
  [...perm]
    .sort((a, b) => rank[a] - rank[b])
    .forEach((i, q) => {
      const [x, y] = cells[mixed[q % cells.length]];
      const layer = LAYERS - 1 - Math.floor(q / cells.length);
      out[i] = [(x - (x0 + x1) / 2) * p, ((y0 + y1) / 2 - y) * p, 0.08 + layer * 0.15, p];
    });
  return out;
}
export const DOLLAR_H = 8.6;
export type Cell = [x: number, y: number, size: number, code: number];

/** The page's own language comes first. Hindi and Chinese draw in the Greetings font. */
const greetings = () => [
  ...(document.documentElement.lang === "ar" ? ["أهلاً", "Hello"] : ["Hello", "أهلاً"]),
  "Bonjour",
  "Hola",
  "नमस्ते",
  "你好",
];
const HOLD = 2.6;
const CHANGE = 1.1;
/** Which of n greetings shows after some seconds. 1.5 is halfway from the second to the third. */
export function greetingAt(seconds: number, n: number) {
  const turn = seconds / (HOLD + CHANGE);
  const at = Math.floor(turn);
  const changed = Math.max(0, ((turn - at) * (HOLD + CHANGE) - HOLD) / CHANGE);
  return (at % n) + changed;
}

/** Each greeting, with the tiles left over as a border above and below. */
export function layGreetings(draw: ReturnType<typeof letters>): Cell[][] {
  return greetings().map((text) => {
    let cells: [number, number][] = [];
    // The largest size whose letters still leave enough tiles for the border. None fits above 46.
    for (let px = 50; px > 16; px -= 2) {
      cells = draw(text, px);
      if (cells.length <= 1980) break;
    }
    const xs = cells.map((p) => p[0]);
    const ys = cells.map((p) => p[1]);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const p = Math.min(12.4 / (x1 - x0 + 1), 5.2 / (y1 - y0 + 1));
    const out = cells.map(
      ([x, y]): Cell => [(x - (x0 + x1) / 2) * p, ((y0 + y1) / 2 - y) * p, p, PAPER],
    );
    const left = N - out.length;
    const half = Math.ceil(left / 2);
    const rows = 5;
    const edge = ((y1 - y0) / 2) * p + 0.75;
    for (let k = 0; k < left; k++) {
      const j = k % half;
      const r = j % rows;
      const x = Math.floor(j / rows) - half / rows / 2;
      const zigzag = Math.abs((((Math.floor(x) % 8) + 8) % 8) - 4);
      const code = r === zigzag || r === zigzag - 1 ? SAFFRON : r === 4 || r === 0 ? WINE : TEAL;
      out.push([x * 0.19, (k < half ? 1 : -1) * (edge + r * 0.19), 0.19, code]);
    }
    return perm.map((q) => out[q]);
  });
}

/** Waits for the display font, then lays out the dollar sign and the greetings. */
export async function layLetters() {
  const kufam = getComputedStyle(document.body).getPropertyValue("--font-kufam");
  const family = [kufam, "Greetings", "sans-serif"].filter(Boolean).join(", ");
  await document.fonts?.load(`900 60px ${family}`, `$${greetings().join("")}`).catch(() => {});
  const draw = letters(family);
  return { greets: layGreetings(draw), dollar: layDollar(draw) };
}
