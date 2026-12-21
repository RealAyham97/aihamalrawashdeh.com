import { SeoLaptopMockup } from "@/components/marketing/SeoLaptopMockup";
import { laptopSize } from "@/components/marketing/parallax-zoom-hero";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

function stubReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: reduce && q.includes("reduce"),
    addEventListener() {},
    removeEventListener() {},
  }));
}

describe("search demo with reduce motion", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });

  it("offers a Play button that toggles to Stop", () => {
    stubReducedMotion(true);
    render(<SeoLaptopMockup active />);
    fireEvent.click(screen.getByRole("button", { name: "Play demo" }));
    expect(screen.getByRole("button", { name: "Stop demo" })).toBeInTheDocument();
  });

  it("shows no Play button when motion is allowed (the demo plays itself)", () => {
    stubReducedMotion(false);
    render(<SeoLaptopMockup active />);
    expect(screen.queryByRole("button", { name: "Play demo" })).toBeNull();
  });
});

describe("laptopSize", () => {
  it("fills the column on phones, drops the base and uses readable text", () => {
    const s = laptopSize(375);
    expect(s).toMatchObject({ w: 335, base: false });
    expect(s.h).toBeGreaterThan(s.w);
    expect(s.fontPx).toBeGreaterThanOrEqual(12);
  });

  it("keeps the laptop on wider screens", () => {
    expect(laptopSize(1280)).toMatchObject({ w: 480, h: 284, base: true });
  });
});
