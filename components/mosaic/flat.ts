import { type Cell, layLetters } from "./letters";
import { mosaic } from "./state";
import { GARNET, GLASS, N, PAPER, RED, drawEye, jit, rank } from "./tiles";

/** Draws tiles front-on, in a canvas cut to fit them. */
function drawTiles(canvas: HTMLCanvasElement, tiles: Cell[]) {
  const c = canvas.getContext("2d");
  if (!c) return;
  const k = 110; // pixels per scene unit
  const reach = (q: 0 | 1) => tiles.reduce((m, t) => Math.max(m, Math.abs(t[q]) + t[2]), 0);
  canvas.width = 2 * reach(0) * k;
  canvas.height = 2 * reach(1) * k;
  tiles.forEach(([x, y, size, code], i) => {
    const side = size * 0.88 * k;
    c.save();
    c.translate(canvas.width / 2 + x * k, canvas.height / 2 - y * k);
    c.rotate(jit[i * 4] * 0.14);
    c.fillStyle = GLASS[code];
    c.fillRect(-side / 2, -side / 2, side, side);
    c.restore();
  });
}

/** The dollar sign, with the visitors who enquire and buy lit up on top. */
function dollarTiles(dollar: number[][]): Cell[] {
  const { enquiries, customers } = mosaic.deal;
  return dollar
    .map(([x, y, z, p], i): [number, Cell] => {
      const buys = rank[i] < customers / N;
      const asks = rank[i] < enquiries / N;
      return [z + (buys ? 1 : 0), [x, y, p * (buys ? 1.5 : 1), buys ? RED : asks ? GARNET : PAPER]];
    })
    .sort((a, b) => a[0] - b[0])
    .map(([, cell]) => cell);
}

/**
 * The scenes as still pictures, for machines that can't run the 3D. The fleet
 * chart needs none: its labels become the bars in CSS. Returns what clears them.
 */
export function startFlat(): () => void {
  const canvasIn = (kind: string) => {
    const pin = document.querySelector(`[data-stage="${kind}"] .pin`);
    if (!pin) return;
    const canvas = document.createElement("canvas");
    canvas.className = "flat-tiles";
    pin.prepend(canvas);
    return canvas;
  };
  const eye = canvasIn("eye");
  const funnel = canvasIn("funnel");
  const hello = canvasIn("hello");
  if (eye) {
    eye.width = 1500;
    eye.height = 860;
    drawEye(eye);
  }
  let gone = false;
  if (funnel || hello)
    layLetters().then(({ greets, dollar }) => {
      if (gone) return;
      if (hello) drawTiles(hello, greets[0]);
      if (!funnel) return;
      mosaic.wake = () => drawTiles(funnel, dollarTiles(dollar));
      mosaic.wake();
    });
  return () => {
    gone = true;
    mosaic.wake = () => {};
    for (const c of [eye, funnel, hello]) c?.remove();
  };
}
