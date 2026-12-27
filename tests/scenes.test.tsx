import { greetingAt } from "@/components/mosaic/letters";
import { FLEET, N, eye, eyeCode } from "@/components/mosaic/tiles";
import { BriefSentence } from "@/components/scenes/brief-sentence";
import { PadelScene } from "@/components/scenes/padel-scene";
import { QueryScene } from "@/components/scenes/query-scene";
import { WebsiteScene } from "@/components/scenes/website-scene";
import { brief, briefMessage, briefReason, readBrief } from "@/content/contact";
import { jobs, monthsIn } from "@/content/experience";
import { funnel } from "@/lib/funnel";
import { type Padel, REST, rally, scorePoint } from "@/lib/padel";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("mosaic", () => {
  it("has one tile per vehicle, all used by the eye and by the fleet", () => {
    expect(N).toBe(2471);
    expect(eye).toHaveLength(N);
    expect(FLEET.reduce((sum, f) => sum + f.count, 0)).toBe(N);
    expect(eye.every((_, i) => eyeCode(i) >= 0)).toBe(true);
  });

  it("holds each greeting, turns to the next, and starts over after the last", () => {
    expect(greetingAt(0, 6)).toBe(0);
    expect(greetingAt(2.5, 6)).toBe(0);
    expect(greetingAt(2.6 + 0.55, 6)).toBeCloseTo(0.5);
    expect(greetingAt(3.8, 6)).toBe(1);
    expect(greetingAt(3.7 * 6 - 0.001, 6)).toBeCloseTo(6, 2);
    expect(greetingAt(3.7 * 6 + 0.1, 6)).toBe(0);
  });
});

describe("live query", () => {
  afterEach(() => vi.unstubAllGlobals());

  // Every job stays in the layout so the tallest one sets the card's height.
  it("keeps every job laid out and shows the one pointed at", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    let seen: (e: { isIntersecting: boolean }[]) => void = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: typeof seen) {
          seen = cb;
        }
        observe() {}
        disconnect() {}
      },
    );
    const { container } = render(<QueryScene>Heading</QueryScene>);
    act(() => seen([{ isIntersecting: true }]));

    const shown = () => container.querySelector(".q-rows .is-on")?.textContent;
    expect(container.querySelectorAll(".q-rows > div")).toHaveLength(jobs.length);
    expect(shown()).toContain("Self-employed");
    const gargash = screen.getByRole("button", { name: /^Gargash Group/ });
    fireEvent.pointerEnter(gargash);
    expect(shown()).toContain("Self-employed"); // only the blocks react to pointing
    fireEvent.pointerEnter(gargash.querySelector(".q-stack") as Element);
    expect(shown()).toContain("two-level Power BI dashboard");
    expect(container.querySelector("pre")?.textContent).toContain("id = 4;");

    fireEvent.click(screen.getByRole("button", { name: "Which tool keeps coming back?" }));
    expect(screen.getByRole("button", { name: "Power BI: 4 jobs" })).toBeInTheDocument();
  });

  it("counts the first and last month of a job, and runs a current job to today", () => {
    expect(monthsIn(jobs[0])).toBe(12);
    expect(monthsIn(jobs[4], new Date(2025, 1, 10))).toBe(1);
    expect(monthsIn(jobs[4], new Date(2026, 0, 10))).toBe(12);
  });
});

describe("website sketch", () => {
  it("names the site and its address after the business, in either language", () => {
    const { container } = render(<WebsiteScene>Heading</WebsiteScene>);
    const name = screen.getByLabelText("Business name");
    fireEvent.change(name, { target: { value: "Al Reef & Co" } });
    expect(container.querySelector(".m-nav b")).toHaveTextContent("Al Reef & Co");
    expect(container.querySelector(".bar")).toHaveTextContent("alreefco.com");
    fireEvent.click(screen.getByRole("button", { name: "العربية" }));
    expect(container.querySelector(".mini")).toHaveAttribute("dir", "rtl");
    fireEvent.change(name, { target: { value: "  " } });
    expect(container.querySelector(".m-nav b")).toHaveTextContent("اسم عملك");
  });

  it("starts with the business named in the link, cut to what the box allows", () => {
    const open = (query: string) => {
      window.history.replaceState(null, "", `/${query}`);
      const { unmount } = render(<WebsiteScene>Heading</WebsiteScene>);
      const { value } = screen.getByLabelText<HTMLInputElement>("Business name");
      unmount();
      return value;
    };
    expect(open("?business=Petra%20Caf%C3%A9")).toBe("Petra Café");
    expect(open(`?business=${"x".repeat(40)}`)).toHaveLength(26);
    expect(open("?business=%20")).toBe("Qamar");
    expect(open("")).toBe("Qamar");
  });
});

describe("funnel", () => {
  it("turns a budget into customers, and has no cost each without any", () => {
    expect(funnel({ budget: 2000, cpc: 0.8, ask: 4, buy: 20 })).toEqual({
      visitors: 2500,
      enquiries: 100,
      customers: 20,
      costEach: 100,
    });
    expect(funnel({ budget: 500, cpc: 3, ask: 1, buy: 5 }).costEach).toBeNull();
  });
});

describe("padel score", () => {
  it("wins a game after 40, and by one golden point at 40 all", () => {
    let m: Padel = { points: [0, 0], games: [0, 0] };
    for (const side of [0, 1, 0, 1, 0, 1] as const) m = scorePoint(m, side);
    expect(m.points).toEqual([3, 3]);
    expect(scorePoint(m, 1)).toEqual({ points: [0, 0], games: [0, 1], won: true });
    expect(m.points).toEqual([3, 3]);
  });
});

describe("padel ball", () => {
  const NET = 220;
  it("bounces on the loser's side of the net and inside the court", () => {
    for (const aim of [-0.7, -0.5, -0.3]) {
      for (const side of [0, 1] as const) {
        const { path, bounces } = rally(side, aim);
        expect(path[0]).toEqual(REST);
        const lands = path[bounces[side ? 2 : 0]];
        expect(lands.y).toBeCloseTo(lands.ground);
        expect(lands.y > NET).toBe(side === 1);
        expect(Math.abs(lands.x - 300)).toBeLessThan(260 * lands.scale);
        expect(path.every((b) => b.y <= b.ground + 1e-6)).toBe(true);
      }
    }
  });
});

describe("padel watch", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("undoes the last point after a two second hold, not a shorter one", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const { container } = render(<PadelScene />);
    const score = () => container.querySelector(".score")?.textContent;
    const watch = screen.getByRole("button", { name: "Undo the last point" });
    fireEvent.click(screen.getByRole("button", { name: "Point to us" }));
    expect(score()).toBe("150");
    fireEvent.pointerDown(watch);
    act(() => vi.advanceTimersByTime(1500));
    fireEvent.pointerUp(watch);
    act(() => vi.advanceTimersByTime(1500));
    expect(score()).toBe("150");
    fireEvent.pointerDown(watch);
    act(() => vi.advanceTimersByTime(2000));
    expect(score()).toBe("00");
  });
});

describe("contact brief", () => {
  it("picks from the phone list and closes it", () => {
    const onChange = vi.fn();
    render(<BriefSentence value={{ who: 0, what: 0, when: 0 }} onChange={onChange} />);
    const option = screen.getByRole("button", { name: "a clinic", hidden: true });
    const list = option.closest("details") as HTMLDetailsElement;
    list.open = true;
    fireEvent.click(option);
    expect(onChange).toHaveBeenCalledWith({ who: 1, what: 0, when: 0 });
    expect(list.open).toBe(false);
  });

  it("offers an Arabic visitor the same choices, and writes the message in Arabic", () => {
    for (const key of ["who", "what", "when"] as const)
      expect(brief.ar[key]).toHaveLength(brief.en[key].length);
    expect(briefMessage({ who: 1, what: 1, when: 2 }, "ar")).toBe(
      "مرحباً أيهم، أدير عيادة وأحتاج إلى لوحة معلومات لاحقاً هذا العام.",
    );
  });

  it("reads a brief from the link and ignores choices that don't exist", () => {
    expect(readBrief("")).toBeNull();
    expect(readBrief("?who=1&what=1&when=2")).toEqual({ who: 1, what: 1, when: 2 });
    expect(readBrief("?who=99&what=-1&when=x")).toEqual({ who: 0, what: 0, when: 0 });
    expect(briefMessage({ who: 1, what: 1, when: 2 })).toBe(
      "Hi Aiham, I run a clinic and I need a dashboard later this year.",
    );
    expect(briefReason({ who: 0, what: brief.en.what.length - 1, when: 0 })).toBe("full-time");
  });
});
