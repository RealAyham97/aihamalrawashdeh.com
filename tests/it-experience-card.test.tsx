import { ItExperienceCard } from "@/components/it/ItExperienceCard";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("ItExperienceCard", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  // Every job stays in the layout so the tallest one sets the card's height;
  // rendering only the selected job made the card resize on hover.
  it("keeps every job laid out and shows only the selected one", () => {
    render(<ItExperienceCard />);
    const gargash = screen.getByText(/two-level Power BI dashboard/);
    const freelance = screen.getByText(/Build complete websites/);
    expect(freelance).toBeVisible();
    expect(gargash).not.toBeVisible();

    fireEvent.mouseEnter(screen.getByRole("button", { name: /Gargash/ }));
    expect(gargash).toBeVisible();
    expect(freelance).toBeInTheDocument();
    expect(freelance).not.toBeVisible();
  });
});
