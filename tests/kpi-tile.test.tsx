import { KpiTile } from "@/components/kpi-tile";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

describe("KpiTile", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
        unobserve() {}
      },
    );
  });

  it("renders prefix, suffix, and label", () => {
    render(<KpiTile value={200} prefix="$" suffix="K" label="Annual savings" />);
    expect(screen.getByText("Annual savings")).toBeInTheDocument();
  });

  // Crawlers, link previews and no-JS visitors only see the server HTML.
  it("puts the real number in the server HTML, not 0", () => {
    const html = renderToString(<KpiTile value={200} prefix="$" suffix="K" label="Savings" />);
    expect(html.replace(/<!-- -->/g, "")).toContain("$200K");
  });

  it("keeps the real number when the tile is already on screen at load", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      top: 100,
      bottom: 200,
    } as DOMRect);
    render(<KpiTile value={6} suffix="+" label="Years" />);
    expect(screen.getByText("6+")).toBeInTheDocument();
    vi.restoreAllMocks();
  });
});
