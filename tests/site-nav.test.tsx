import { SiteNav } from "@/components/site-nav";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/it" }));

const scrollTo = (y: number) => {
  vi.stubGlobal("scrollY", y);
  fireEvent.scroll(window);
};

it("folds the links into the menu on scroll, and Escape closes it", () => {
  const { container } = render(<SiteNav />);
  const nav = container.querySelector(".nav");
  expect(nav).not.toHaveClass("is-folded");
  scrollTo(500);
  expect(nav).toHaveClass("is-folded");

  const button = screen.getByRole("button", { name: "Menu" });
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "true");
  screen.getByRole("link", { name: "Blog" }).focus();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(button).toHaveFocus();

  scrollTo(0);
  expect(nav).not.toHaveClass("is-folded");
});
