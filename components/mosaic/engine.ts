import {
  CanvasTexture,
  Color,
  DirectionalLight,
  EquirectangularReflectionMapping,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFSoftShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  SRGBColorSpace,
  Scene,
  ShadowMaterial,
  Shape,
  Vector3,
  WebGLRenderer,
} from "three";
import { mosaic } from "./state";
import {
  DIM,
  FLEET,
  GARNET,
  GLASS,
  type Kind,
  N,
  PAPER,
  RED,
  S,
  SAFFRON,
  STONE,
  TAU,
  TEAL,
  WINE,
  clamp,
  eye,
  eyeCode,
  jit,
  mix,
  perm,
  rank,
  smooth,
} from "./tiles";

/* ---------- fleet: which column and which place in it each tile takes ---------- */

const COL_W = 1.86;
const brand = new Uint8Array(N);
const nth = new Uint16Array(N);
const seq = new Uint16Array(N);
{
  let q = 0;
  FLEET.forEach(({ count }, b) => {
    for (let k = 0; k < count; k++, q++) {
      const i = perm[q];
      brand[i] = b;
      nth[i] = k;
      seq[i] = q;
    }
  });
}
/** Middle of each brand's block when the tiles show share of fleet. */
const blockMiddle = FLEET.map(
  ({ count }, i) => FLEET.slice(0, i).reduce((s, f) => s + f.count, 0) + count / 2,
);

/* ---------- letters as tiles ---------- */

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
function layDollar(draw: ReturnType<typeof letters>): number[][] {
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
const DOLLAR_H = 8.6;
/** How far the brand pointed at stands out. Its label rises with it. */
const RAISE = 0.35;

type Cell = [x: number, y: number, size: number, code: number];

/** Hello, then the Arabic one, with the tiles left over as a border above and below. */
function layGreetings(draw: ReturnType<typeof letters>): Cell[][] {
  return ["Hello", "أهلاً"].map((text) => {
    let cells: [number, number][] = [];
    // The largest size whose letters still leave enough tiles for the border.
    for (let px = 74; px > 16; px -= 2) {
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

/* ---------- engine ---------- */

const GROUND: Record<Kind, string> = {
  eye: "--background",
  fleet: "--wine",
  funnel: "--saffron",
  hello: "--red",
};

/**
 * Runs the mosaic behind every [data-stage] section on the page. Throws when
 * WebGL is missing. Returns the function that stops it and frees the GPU.
 *
 * On a wide screen one canvas serves the page. Between two stages that touch it
 * stays put in `root` while scroll carries the tiles across; otherwise it sits
 * in its section and moves with it. On a phone each section gets its own
 * picture: the scene builds once when it comes into view, then scrolls with the
 * page like an image, because a fixed canvas trails behind touch scrolling.
 */
export function startMosaic(root: HTMLElement, phone: boolean): () => void {
  const stages = [...document.querySelectorAll<HTMLElement>("[data-stage]")];
  const kinds = stages.map((s) => s.dataset.stage as Kind);
  const pins = stages.map((s) => s.querySelector<HTMLElement>(".pin") ?? s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  const R = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  if (!phone) root.append(canvas);
  const pics = phone
    ? pins.map((pin) => {
        const c = document.createElement("canvas");
        c.className = "tiles";
        pin.prepend(c);
        return c;
      })
    : [];
  R.shadowMap.enabled = true;
  R.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const cam = new PerspectiveCamera(30, 1, 1, 80);
  const group = new Group();
  cam.position.z = 24;
  scene.add(group);

  {
    // Soft studio light, reflected in the glass.
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 128;
    const g = c.getContext("2d");
    if (g) {
      const l = g.createLinearGradient(0, 0, 0, 128);
      l.addColorStop(0, "#fff");
      l.addColorStop(0.5, "#9d8f8d");
      l.addColorStop(1, "#463a3c");
      g.fillStyle = l;
      g.fillRect(0, 0, 256, 128);
      g.fillStyle = "#fff";
      g.fillRect(20, 14, 46, 26);
      g.fillRect(150, 20, 60, 16);
    }
    const t = new CanvasTexture(c);
    t.mapping = EquirectangularReflectionMapping;
    t.colorSpace = SRGBColorSpace;
    const pmrem = new PMREMGenerator(R);
    scene.environment = pmrem.fromEquirectangular(t).texture;
    t.dispose();
    pmrem.dispose();
  }
  const sun = new DirectionalLight("#fff", 2.1);
  sun.position.set(-7, 10, 15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -13,
    right: 13,
    top: 11,
    bottom: -11,
    near: 1,
    far: 50,
  });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const glint = new PointLight("#fff", 26, 22, 1.7);
  scene.add(glint);

  // A hand-cut square, not a perfect one.
  const cut = new Shape();
  cut.moveTo(-0.44, -0.45);
  cut.lineTo(0.45, -0.43);
  cut.lineTo(0.43, 0.45);
  cut.lineTo(-0.45, 0.43);
  const geo = new ExtrudeGeometry(cut, {
    depth: 0.74,
    bevelEnabled: true,
    bevelThickness: 0.13,
    bevelSize: 0.055,
    bevelSegments: 1,
  }).center();
  const glass = new MeshStandardMaterial({ roughness: 0.34, metalness: 0, envMapIntensity: 0.55 });
  const mesh = new InstancedMesh(geo, glass, N);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.setColorAt(0, new Color());
  group.add(mesh);
  const shade = new ShadowMaterial({ opacity: 0.24 });
  const floor = new Mesh(new PlaneGeometry(80, 80), shade);
  floor.receiveShadow = true;
  group.add(floor);

  const colours = GLASS.map((c) => new Color(c));
  const HH = 2 * 24 * Math.tan(Math.PI / 12); // height of the view, in scene units
  let W = 0;
  let H = 0;
  let WW = 20; // width of the view, in scene units
  let need = true;
  /** Phone: pictures that were cleared and need drawing again. */
  const stale = new Uint8Array(stages.length);
  let clock = 0;
  let busyUntil = 0;
  const wake = () => {
    need = true;
    busyUntil = clock + 3.5; // long enough for tiles to turn over and springs to settle
  };
  const size = () => {
    if (phone) {
      // The address bar changes innerHeight as it hides. This height it doesn't.
      const h = pics[0].clientHeight;
      if (W === innerWidth && H === h) return;
      W = innerWidth;
      H = h;
      const k = Math.min(devicePixelRatio, 2);
      for (const c of pics) {
        c.width = W * k;
        c.height = H * k;
      }
      stale.fill(1);
    } else {
      W = innerWidth;
      H = innerHeight;
    }
    R.setPixelRatio(Math.min(devicePixelRatio, W < 700 ? 1.6 : 1.75));
    R.setSize(W, H, false);
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
    WW = (HH * W) / H;
    // Text taller than the screen scrolls to its end before it sticks.
    if (!phone) for (const p of pins) p.style.top = `${Math.min(0, H - p.offsetHeight)}px`;
    wake();
  };

  /* ---------- arrangements: each writes tile i into o ---------- */

  const o = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, d: 0.07, c: 0 };
  let share = mosaic.share;
  let gx = 0;
  let gy = 0;
  let blink = 0;
  let greets: Cell[][] = [];
  let dollar: number[][] = [];
  let wordMix = 0;

  const arrange: Record<Kind, (i: number, t: number) => void> = {
    eye(i) {
      const e = eye[i];
      const j = i * 4;
      const l = e.loose;
      const bulge =
        e.c === undefined ? Math.max(0, 1 - (e.x / 5) ** 2 - (e.y / 2.5) ** 2) * 0.75 : 0;
      o.x = e.x + jit[j] * 0.16 * l;
      o.y = e.y + jit[j + 1] * 0.16 * l;
      o.z = 0.05 + bulge + l * 0.02;
      o.rx = jit[j + 2] * (0.24 + l * 0.25);
      o.ry = jit[j + 3] * (0.24 + l * 0.25);
      o.rz = e.a + jit[j + 2] * l * 0.5;
      o.s = S * (0.9 + jit[j + 3] * 0.12);
      o.d = 0.1;
      o.c = eyeCode(i, gx, gy, blink);
    },
    fleet(i) {
      const b = brand[i];
      const k = nth[i];
      const q = seq[i];
      const cell = k % 36;
      // On a phone the columns tip over one after another. A spin looks like noise there.
      const sh = smooth(clamp(share * 1.5 - (phone ? q / N : rank[i]) * 0.5));
      const lift = phone ? 0 : Math.sin(sh * Math.PI);
      const colX = (b - 2.5) * COL_W + ((cell % 6) - 2.5) * 0.2;
      const colY = (Math.floor(cell / 6) - 2.5) * 0.2;
      const colZ = 0.09 + Math.floor(k / 36) * 0.17;
      o.x = mix(colX, (Math.floor(q / 38) - 32) * 0.18, sh);
      o.y = mix(colY, (18.5 - (q % 38)) * 0.18 + 1.6, sh);
      o.z = mix(colZ, 0.08, sh) + lift * 1.5 + (mosaic.pick === b ? RAISE : 0);
      o.rx = lift * 3;
      o.ry = 0;
      o.rz = jit[i * 4] * 0.05;
      o.s = 0.178;
      o.d = mix(0.15, 0.1, sh);
      o.c = mosaic.pick >= 0 && mosaic.pick !== b ? DIM : FLEET[b].c;
    },
    funnel(i, t) {
      if (!dollar.length) return arrange.eye(i, t); // the font is still loading
      const asks = rank[i] < mosaic.deal.enquiries / N;
      const buys = rank[i] < mosaic.deal.customers / N;
      const [x, y, z, p] = dollar[i];
      const j = i * 4;
      o.x = x;
      o.y = y;
      o.z = z + (buys ? 0.22 : asks ? 0.1 : 0);
      o.rx = jit[j] * 0.2;
      o.ry = jit[j + 1] * 0.2;
      o.rz = jit[j + 2] * 0.1;
      o.s = p * (buys ? 1.5 : 0.95);
      o.d = 0.14;
      o.c = buys ? RED : asks ? GARNET : PAPER;
    },
    hello(i, t) {
      if (!greets.length) return arrange.eye(i, t); // the font is still loading
      const [ax, ay, as, ac] = greets[0][i];
      const [bx, by, bs, bc] = greets[1][i];
      const j = i * 4;
      const m = smooth(clamp(wordMix * 1.6 - ((ax + 7) / 14) * 0.6));
      const w = Math.sin(m * Math.PI);
      o.x = mix(ax, bx, m);
      o.y = mix(ay, by, m);
      o.z = 0.06 + w * 1.6;
      o.rx = jit[j] * 0.16 + m * Math.PI;
      o.ry = jit[j + 1] * 0.16;
      o.rz = w * jit[j + 2] * 2;
      o.s = mix(as, bs, m) * 0.93;
      o.d = 0.11;
      o.c = m < 0.5 ? ac : bc;
    },
  };
  /** Step 1 is the first stage, step 2 the second. `loose` is that stage in pieces. */
  const step = (k: number, i: number, t: number, loose: boolean) => {
    arrange[kinds[k - 1]](i, t);
    if (!loose) return;
    const a = jit[i * 4] * 9;
    const q = jit[i * 4 + 1];
    o.x = o.x * 1.25 + a * 0.5;
    o.y = o.y * 1.3 + q * 4;
    o.z = 0.3 + rank[i] * 5;
    o.rx = a;
    o.ry = q * 9;
    o.rz += a;
  };

  // Text sits at the inline start, so in Arabic the tiles go to the left of it.
  const side = stages.map((s) => (getComputedStyle(s).direction === "rtl" ? -1 : 1));
  /** Where a scene sits in the view: scale, x, y, tilt, spin. */
  const place = (k: number): number[] => {
    const at = k - 1;
    const dir = side[at];
    switch (kinds[at]) {
      case "eye":
        return phone
          ? [Math.min((1.36 * WW) / 14, W < 600 ? 0.57 : 0.78), 0, 2.95, 0, 0]
          : [Math.min((0.82 * WW) / 14.4, 0.92), 0, 2.15, 0, 0];
      case "fleet": {
        const e = smooth(share);
        // On a phone the share block sits 78px off the bottom, over its labels.
        const shareY = 0.24 * WW + (78 * HH) / H - HH / 2 - 1.2 * ((0.93 * WW) / 11.4);
        const s = phone ? (0.93 * WW) / 11.4 : Math.min((0.6 * WW) / 11.6, 1.02);
        return [
          s * mix(1, 0.88, e),
          phone ? 0 : WW * (dir > 0 ? 0.185 : -0.125), // the columns lean left
          phone ? mix(-4.6, shareY, e) : mix(-2.7, -1.5, e),
          mix(-1.2, -0.42, e),
          mix(0.16, 0, e),
        ];
      }
      case "funnel": {
        // The room left under the text. Matches the phone padding in scenes.css.
        const room = HH * 0.16 + WW * 0.42;
        return phone
          ? [(room * 0.86) / DOLLAR_H, 0, (room - HH) / 2, 0, 0]
          : [Math.min((0.46 * WW) / 9.4, 1.05), WW * 0.2 * dir, 0, 0, 0];
      }
      default:
        return phone
          ? [Math.min((0.94 * WW) / 12.6, 0.46), 0, 2.75, 0, 0]
          : [Math.min((0.8 * WW) / 12.6, 0.72), 0, 2.5, 0, 0];
    }
  };

  /* ---------- pointer, springs ---------- */

  const M = new Object3D();
  const v = new Vector3();
  const inverse = new Matrix4();
  const from = new Vector3();
  const ray = new Vector3();
  const tint = new Color();
  const off = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const spin = new Float32Array(N);
  const spinVel = new Float32Array(N);
  const hurt = new Float32Array(N);
  const NEW = 255;
  const shown = new Uint8Array(N).fill(NEW);
  const before = new Uint8Array(N);
  const flip = new Float32Array(N);
  const lag = Float32Array.from({ length: N }, (_, i) =>
    clamp(0.5 + eye[i].x / 15 + jit[i * 4] * 0.35),
  );
  const ptr = { x: 0, y: 0, on: false };
  let letGo = Number.POSITIVE_INFINITY; // when to forget a finger that has lifted
  /** Phone: the stage being drawn, and how far each one is built. */
  let act = -1;
  const built = new Float32Array(stages.length);
  let T = 1;
  let intro = calm.matches ? 1 : 0;
  let last = 0;
  let nextBlink = 3.4;
  let blinkT = -1;
  let leanX = 0;
  let leanY = 0;
  let slow = 0;

  /** Screen position (-1 to 1) to a point on the mosaic's own plane. */
  const local = (nx: number, ny: number): [number, number] => {
    inverse.copy(group.matrixWorld).invert();
    from.copy(cam.position).applyMatrix4(inverse);
    ray.set(nx, ny, 0.5).unproject(cam).applyMatrix4(inverse).sub(from);
    const k = -from.z / ray.z;
    return [from.x + ray.x * k, from.y + ray.y * k];
  };

  /** Knocks tiles loose around a point. The springs bring them home. */
  function shock(x: number, y: number, power = 1) {
    if (calm.matches) return;
    for (let i = 0; i < N; i++) {
      mesh.getMatrixAt(i, M.matrix);
      v.setFromMatrixPosition(M.matrix);
      const dx = v.x - x;
      const dy = v.y - y;
      const d = Math.hypot(dx, dy);
      const f = power * Math.exp(-d * 0.62);
      if (f < 0.02) continue;
      const j = i * 3;
      vel[j] += (dx / (d + 0.3)) * f * 13 + jit[i * 4] * f * 16;
      vel[j + 1] += (dy / (d + 0.3)) * f * 13 + jit[i * 4 + 1] * f * 16;
      vel[j + 2] += f * (10 + rank[i] * 26);
      spinVel[i] += jit[i * 4 + 2] * f * 60;
      hurt[i] = Math.max(hurt[i], f * (0.7 + rank[i]));
    }
    wake();
  }

  /** How far through the stages the page is scrolled: 1 is the first, 2 the second. */
  function target() {
    let t = 1;
    for (let j = 1; j < stages.length; j++) {
      const r = stages[j].getBoundingClientRect();
      if (follows(j)) {
        // Change during the scroll of the stage before.
        const start = stages[j - 1].getBoundingClientRect().top + H * 0.06;
        t += clamp(-start / (r.top - 2 - start));
      } else if (r.top < H) t += 1; // build on arrival, and never undo it in view
    }
    return t;
  }
  /** Whether stage j comes straight after another stage. */
  function follows(j: number) {
    if (j < 1 || j >= stages.length) return false;
    const { bottom } = stages[j - 1].getBoundingClientRect();
    return stages[j].getBoundingClientRect().top <= bottom + 2;
  }
  /**
   * Where the canvas belongs, and the pixels to raise the scene inside it. In a
   * section the browser moves both together, so the tiles can't drift from the text.
   */
  function seat(): [HTMLElement, number] {
    const at = stages.findLastIndex((s) => s.getBoundingClientRect().top < H);
    if (at < 0) return [root, 0];
    const { top } = stages[at].getBoundingClientRect();
    const pin = pins[at].getBoundingClientRect();
    if (top > 0 && follows(at)) {
      // Leave with the stage before, and arrive with this one.
      const before = pins[at - 1].getBoundingClientRect();
      return [root, mix(H - before.bottom, H - pin.bottom, smooth(1 - top / H))];
    }
    if (follows(at + 1)) return [root, Math.min(0, H - pin.bottom)];
    return [pins[at], 0];
  }
  let host = root;
  function sit(where: HTMLElement) {
    if (where === host) return;
    host = where;
    canvas.className = where === root ? "" : "tiles";
    canvas.style.animation = "none"; // moving it would play the fade-in again
    where.prepend(canvas);
  }
  const visible = () =>
    stages.some((s) => {
      const r = s.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight;
    });

  const labels = [...document.querySelectorAll<HTMLElement>("[data-fleet-label]")];
  function placeLabels(alpha: number) {
    if (phone) for (const el of labels) el.style.opacity = String(alpha);
    const box = labels[0].offsetParent;
    if (!box || (phone && !alpha)) return;
    const at = box.getBoundingClientRect();
    const sh = smooth(share);
    labels.forEach((el, i) => {
      const high = Math.ceil(FLEET[i].count / 36) * 0.17 + 0.25;
      v.set(
        mix((i - 2.5) * COL_W, (blockMiddle[i] / 38 - 32) * 0.18, sh),
        mix(0, phone ? -2.1 : 5.1 + (i === 5 ? 1.25 : 0), sh),
        mix(high, 0.2, sh) + (mosaic.pick === i ? RAISE : 0),
      );
      group.localToWorld(v).project(cam);
      let x = ((v.x + 1) / 2) * W - at.left;
      let y = ((1 - v.y) / 2) * H - at.top;
      if (phone) {
        // The small brands' blocks are too thin to sit above, so space these evenly.
        x = mix(((v.x + 1) / 2) * W, W / 2 + (i - 2.5) * (W / 6.4), sh);
      }
      // A canvas inside the section hangs from its bottom edge.
      if (phone || host !== root) y = ((1 - v.y) / 2) * H + at.height - H;
      // Under the share block on a phone, above everything else.
      const rise = phone && sh > 0.5 ? 0 : -100;
      el.style.transform = `translate(-50%, ${rise}%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.opacity = String(alpha);
    });
  }

  const fade = document.querySelector<HTMLElement>("[data-stage-fade]");
  /** Distance from a scene, in steps. Infinity when the page doesn't have it. */
  const away = (kind: Kind, t: number) => {
    const at = kinds.indexOf(kind);
    return at < 0 ? Number.POSITIVE_INFINITY : Math.abs(t - at - 1);
  };

  let raf = requestAnimationFrame(function loop(now) {
    raf = requestAnimationFrame(loop);
    frame(now);
  });

  function frame(now: number) {
    if (!innerHeight || !innerWidth) return; // a hidden window has no size
    const still = calm.matches;
    const dt = clamp((now - last) / 1000, 0, 0.04);
    last = now;
    if (phone) {
      phoneFrame(dt, still);
      return;
    }
    if (W !== innerWidth || H !== innerHeight) size();
    const to = still ? Math.round(target()) : target();
    const seen = visible();
    // Hidden, so it can't show through hairline gaps between sections.
    root.style.visibility = seen ? "" : "hidden";
    if (!seen) {
      T = to;
      return;
    }
    if (still) {
      if (!need && T === to) return;
      T = to;
      intro = 1;
    } else {
      clock += dt;
      const rate = follows(Math.floor(T)) ? 8 : 2.5; // keep up with scroll, or build in view
      T = Math.abs(to - T) < 0.0004 ? to : mix(T, to, 1 - Math.exp(-dt * rate));
      intro = Math.min(1, intro + dt / 2.7);
    }
    need = false;
    const t = intro < 1 ? Math.min(T, intro) : T;
    const k = Math.min(stages.length - 1, Math.floor(t));
    const f = t - k;

    // Ground colour, and where the scene sits.
    const gk = Math.min(stages.length - 1, Math.floor(T));
    // With other sections in between, the last stage's colour never shows in the next.
    const left = gk > 0 && stages[gk - 1].getBoundingClientRect().bottom <= 0;
    const gf = left ? 1 : smooth(clamp((T - gk - 0.25) / 0.5));
    const groundA = GROUND[kinds[Math.max(0, gk - 1)]];
    const groundB = GROUND[kinds[gk]];
    root.style.background = `color-mix(in oklab, var(${groundA}), var(${groundB}) ${(gf * 100).toFixed(1)}%)`;
    if (fade && stages.length > 1) {
      fade.style.opacity = String(1 - clamp((T - 1.12) / 0.22));
      fade.style.visibility = T > 1.36 ? "hidden" : "";
    }
    const [where, lift] = seat();
    sit(where);
    paint(Math.max(1, k), k + 1, k === 0, f, dt, still, (lift * HH) / H);
    if (labels.length && away("fleet", t) < 1) placeLabels(clamp(1 - away("fleet", t) * 6));
  }

  /* ---------- phone: one picture per section ---------- */

  /** Pixels of a scene's own part of its picture that are on screen. */
  function inView(s: number) {
    const { top } = pics[s].getBoundingClientRect();
    // The eye and the greeting sit above their text, the other two below it.
    const from = kinds[s] === "eye" || kinds[s] === "hello" ? top : top + H * 0.5;
    return Math.max(0, Math.min(innerHeight, from + H * 0.5) - Math.max(0, from));
  }
  const laidOut = (s: number) =>
    kinds[s] === "hello" ? greets.length > 0 : kinds[s] !== "funnel" || dollar.length > 0;

  function enter(s: number) {
    act = s;
    T = s + 1;
    share = mosaic.share;
    wordMix = Math.round(wordMix);
    blink = 0;
    blinkT = -1;
    shown.fill(NEW);
    for (const a of [off, vel, spin, spinVel, hurt, flip]) a.fill(0);
  }
  function picture(dt: number, still: boolean) {
    paint(act + 1, act + 1, true, built[act], dt, still, 0);
    const c = pics[act];
    const g = c.getContext("2d");
    g?.clearRect(0, 0, c.width, c.height);
    g?.drawImage(canvas, 0, 0, c.width, c.height);
    stale[act] = 0;
    if (kinds[act] === "fleet" && labels.length)
      placeLabels(built[act] === 1 && Math.abs(mosaic.share - share) < 0.01 ? 1 : 0);
  }

  function phoneFrame(dt: number, still: boolean) {
    clock += dt;
    if (clock > letGo) {
      ptr.on = false;
      letGo = Number.POSITIVE_INFINITY;
    }
    const seen = stages.map((_, s) => inView(s));
    const best = seen.indexOf(Math.max(...seen));
    if (!seen[best]) return;
    if (best !== act) {
      // Leave the last scene finished, however fast it was scrolled past.
      if (act >= 0 && built[act] > 0) {
        built[act] = 1;
        enter(act);
        picture(0, still);
      }
      enter(best);
      need = true;
    }
    for (let s = 0; s < stages.length; s++) {
      if (s === best || !stale[s] || built[s] < 1 || !seen[s]) continue;
      enter(s);
      picture(0, still);
      enter(best);
    }
    if (built[act] < 1) {
      if (!laidOut(act) || (built[act] === 0 && seen[act] < H * 0.2)) return;
      built[act] = still ? 1 : Math.min(1, built[act] + dt / 2);
      if (built[act] === 1) wake();
    } else {
      const alive = !still && (kinds[act] === "eye" || kinds[act] === "hello");
      if (!alive && !need && !stale[act] && (still || clock > busyUntil)) return;
    }
    need = false;
    picture(dt, still);
  }

  /**
   * Draws one frame: the tiles on their way from stage `from` to stage `to`, or
   * from pieces to `to` when `loose`. f is how far they have come, 0 to 1.
   */
  function paint(
    from: number,
    to: number,
    loose: boolean,
    f: number,
    dt: number,
    still: boolean,
    lift: number,
  ) {
    share += (mosaic.share - share) * (still ? 1 : 1 - Math.exp(-dt * 3.2));
    const nearFleet = away("fleet", T) < 0.6;
    const a = place(from);
    const b = place(to);
    const pf = smooth(f);
    if (still || phone) {
      leanX = 0;
      leanY = 0;
    } else {
      leanX += ((ptr.on ? ptr.x : Math.sin(clock * 0.4) * 0.3) - leanX) * 0.05;
      leanY += ((ptr.on ? ptr.y : 0) - leanY) * 0.05;
    }
    group.scale.setScalar(mix(a[0], b[0], pf));
    group.position.set(mix(a[1], b[1], pf), mix(a[2], b[2], pf) + lift, 0);
    group.rotation.set(
      mix(a[3], b[3], pf) - leanY * 0.07,
      leanX * 0.13 * (nearFleet ? 0.3 : 1),
      mix(a[4], b[4], pf) + (nearFleet ? leanX * 0.12 : 0),
    );
    group.updateMatrixWorld();
    // On a phone the two charts hold still like a picture: no moving light, no touch.
    const posed = phone && (kinds[act] === "fleet" || kinds[act] === "funnel");
    if (posed) glint.position.set(0, 2, 4.5);
    else
      glint.position.set(
        ptr.on ? (ptr.x * WW) / 2 : Math.sin(clock * 0.5) * WW * 0.4,
        ptr.on ? (ptr.y * HH) / 2 : 2 + Math.cos(clock * 0.37) * 3,
        4.5,
      );

    // Gaze, blink, and which greeting shows.
    let px = 99;
    let py = 99;
    if (ptr.on) [px, py] = local(ptr.x, ptr.y);
    if (still) {
      gx = 0;
      gy = 0;
    } else {
      const wantX = ptr.on ? clamp(px * 0.3, -1.7, 1.7) : Math.sin(clock * 0.55) * 1.1;
      const wantY = ptr.on ? clamp(py * 0.16, -0.55, 0.5) : Math.sin(clock * 0.83) * 0.2;
      const ease = 1 - Math.exp(-dt * 6);
      gx += (wantX - gx) * ease;
      gy += (wantY - gy) * ease;
      if (clock > nextBlink && blinkT < 0) blinkT = 0;
      if (blinkT >= 0) {
        blinkT += dt;
        blink = Math.sin(clamp(blinkT / 0.62) * Math.PI) ** 0.7;
        if (blinkT > 0.62) {
          blinkT = -1;
          blink = 0;
          nextBlink = clock + 3.5 + Math.random() * 4;
        }
      }
      if (away("hello", T) < 0.4) {
        const p = clock % 9;
        wordMix = p < 4 ? 0 : p < 5.1 ? (p - 4) / 1.1 : p < 7.9 ? 1 : 1 - (p - 7.9) / 1.1;
      }
    }
    const nudge = ptr.on && !posed && away("fleet", T) > 0.5;

    for (let i = 0; i < N; i++) {
      const j = i * 3;
      const n = i * 4;
      step(from, i, clock, loose);
      let { x, y, z, rx, ry, rz, s, d, c } = o;
      if (f > 0) {
        const p = smooth(clamp(f * 1.7 - lag[i] * 0.7));
        if (p > 0) {
          step(to, i, clock, false);
          const w = loose ? 0 : Math.sin(p * Math.PI); // tumble between two scenes
          x = mix(x, o.x, p) + w * jit[n] * 5;
          y = mix(y, o.y, p) + w * jit[n + 1] * 4;
          z = mix(z, o.z, p) + w * (1 + rank[i] * 3.5);
          rx = mix(rx, o.rx, p) + w * jit[n + 2] * 7;
          ry = mix(ry, o.ry, p) + w * jit[n + 3] * 7;
          rz = mix(rz, o.rz, p);
          s = mix(s, o.s, p);
          d = mix(d, o.d, p);
          if (p > 0.5) c = o.c;
        }
      }
      if (!still) {
        if (nudge) {
          const dx = x - px;
          const dy = y - py;
          const e = 1 - (dx * dx + dy * dy) / 1.7;
          if (e > 0) {
            vel[j + 2] += e * 54 * dt;
            spinVel[i] += (jit[n] > 0 ? 12 : -12) * e * dt;
          }
        }
        hurt[i] = Math.max(0, hurt[i] - dt * 0.8);
        const pain = Math.min(1, hurt[i]);
        const K = mix(70, 9, pain) * dt;
        const damp = Math.exp(-dt * mix(9, 3.4, pain));
        for (let q = j; q < j + 3; q++) {
          vel[q] = (vel[q] - off[q] * K) * damp;
          off[q] += vel[q] * dt;
        }
        if (z + off[j + 2] < 0.03) off[j + 2] = 0.03 - z;
        spinVel[i] = (spinVel[i] - spin[i] * K) * damp;
        spin[i] += spinVel[i] * dt;
      }
      // A tile changes colour by turning over.
      if (c !== shown[i]) {
        const fresh = shown[i] === NEW;
        if (fresh) before[i] = c;
        else if (flip[i] <= Math.PI / 2) before[i] = shown[i];
        shown[i] = c;
        flip[i] = still || fresh ? 0 : Math.PI;
      }
      if (flip[i] > 0) flip[i] = Math.max(0, flip[i] - dt * 11);
      M.position.set(x + off[j], y + off[j + 1], z + off[j + 2] + Math.sin(flip[i]) * 0.1);
      M.rotation.set(rx + flip[i] + spin[i], ry + spin[i] * 0.7, rz, "ZYX");
      M.scale.set(s, s, s > 0.001 ? d : 0);
      M.updateMatrix();
      mesh.setMatrixAt(i, M.matrix);
      const base = colours[flip[i] > Math.PI / 2 ? before[i] : c];
      mesh.setColorAt(i, tint.copy(base).multiplyScalar(1 + jit[n + 3] * 0.3));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    R.render(scene, cam);

    // Drop the resolution once if this machine is struggling.
    if (slow < 50) {
      slow = dt > 0.032 && (phone || intro === 1) ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow >= 50) {
        R.setPixelRatio(1);
        R.setSize(W, H, false);
        sun.shadow.mapSize.set(1024, 1024);
        sun.shadow.map?.dispose();
        sun.shadow.map = null;
      }
    }
  }

  /* ---------- wiring ---------- */

  const stop = new AbortController();
  const on = { signal: stop.signal, passive: true };
  /** A point on the screen, from -1 to 1 across the picture under it. */
  const aim = (e: { clientX: number; clientY: number }): [number, number] => {
    const { top } = (phone && act >= 0 ? pics[act] : canvas).getBoundingClientRect();
    return [(e.clientX / W) * 2 - 1, 1 - ((e.clientY - top) / H) * 2];
  };
  addEventListener(
    "pointermove",
    (e) => {
      if (phone && e.pointerType === "touch") return; // the touch events below do this
      [ptr.x, ptr.y] = aim(e);
      ptr.on = e.pointerType !== "touch";
    },
    on,
  );
  if (phone) {
    // Touch events keep coming while the page scrolls. Pointer events stop.
    const follow = (e: TouchEvent) => {
      [ptr.x, ptr.y] = aim(e.touches[0]);
      ptr.on = true;
      letGo = clock + 1.4;
    };
    addEventListener("touchstart", follow, on);
    addEventListener("touchmove", follow, on);
  }
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      ptr.on = false;
    },
    on,
  );
  if (!phone) addEventListener("scroll", wake, on);
  addEventListener("resize", size, on);
  calm.addEventListener("change", wake, on);
  for (const s of stages) {
    s.addEventListener(
      "click",
      (e) => {
        if ((e.target as Element).closest("button, a, input, select, label, details")) return;
        if (phone && s !== stages[act]) return;
        shock(...local(...aim(e)));
      },
      on,
    );
  }
  mosaic.wake = wake;
  mosaic.shock = (power) => shock(kinds[0] === "eye" ? gx : 0, kinds[0] === "eye" ? gy : 0, power);

  size();
  if (kinds.includes("hello") || kinds.includes("funnel")) {
    const family = getComputedStyle(document.body).getPropertyValue("--font-kufam") || "sans-serif";
    document.fonts
      .load(`900 60px ${family}`, "$Helloأهلاً")
      .catch(() => {})
      .then(() => {
        const draw = letters(family);
        greets = layGreetings(draw);
        dollar = layDollar(draw);
        wake();
      });
  }

  return () => {
    cancelAnimationFrame(raf);
    stop.abort();
    mosaic.wake = () => {};
    mosaic.shock = () => {};
    geo.dispose();
    glass.dispose();
    shade.dispose();
    floor.geometry.dispose();
    mesh.dispose();
    sun.shadow.map?.dispose();
    scene.environment?.dispose();
    R.dispose();
    R.forceContextLoss();
    canvas.remove();
    for (const c of pics) c.remove();
    root.style.background = "";
    if (fade) {
      fade.style.opacity = "";
      fade.style.visibility = "";
    }
  };
}
