import { CHECK_3D } from "@/components/mosaic/check-3d";
import { Mosaic } from "@/components/mosaic/mosaic";
import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const engine = vi.hoisted(() => ({ startMosaic: vi.fn(() => () => {}) }));
vi.mock("@/components/mosaic/engine", () => engine);

const html = document.documentElement;
const page = (
  <>
    <Mosaic />
    <main>
      <section data-stage="eye">
        <div className="pin" />
      </section>
    </main>
  </>
);

beforeEach(() => {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: q.includes("reduce"),
    addEventListener() {},
    removeEventListener() {},
  }));
  HTMLCanvasElement.prototype.getContext = () => null;
});
afterEach(() => {
  html.removeAttribute("data-3d");
  vi.unstubAllGlobals();
  engine.startMosaic.mockClear();
});

describe("the check for 3D", () => {
  const check = (webgl: unknown, supports: boolean) => {
    vi.stubGlobal("WebGL2RenderingContext", webgl);
    vi.stubGlobal("CSS", { supports: () => supports });
    new Function(CHECK_3D)();
    return html.hasAttribute("data-3d");
  };
  it("passes a current browser only", () => {
    expect(check(undefined, true)).toBe(false);
    expect(check(class {}, false)).toBe(false);
    expect(check(class {}, true)).toBe(true);
  });
});

describe("the mosaic", () => {
  it("draws still pictures and never loads the engine without the mark", () => {
    const { container } = render(page);
    expect(container.querySelector(".pin .flat-tiles")).not.toBeNull();
    expect(engine.startMosaic).not.toHaveBeenCalled();
  });

  it("leaves a page without a scene alone, and the next page still gets 3D", async () => {
    html.setAttribute("data-3d", "");
    render(<Mosaic />);
    await import("@/components/mosaic/engine");
    await Promise.resolve();
    expect(engine.startMosaic).not.toHaveBeenCalled();
    expect(html.hasAttribute("data-3d")).toBe(true);
  });

  it("holds still when animations are off, and falls back when it runs too slowly", async () => {
    html.setAttribute("data-3d", "");
    const { container } = render(page);
    await waitFor(() => expect(engine.startMosaic).toHaveBeenCalled());
    const [, how] = engine.startMosaic.mock.calls[0] as unknown as [
      unknown,
      { still: boolean; tooSlow: () => void },
    ];
    expect(how.still).toBe(true);
    expect(container.querySelector(".flat-tiles")).toBeNull();
    how.tooSlow();
    expect(container.querySelector(".pin .flat-tiles")).not.toBeNull();
    expect(html.hasAttribute("data-3d")).toBe(false);
  });
});
