import { readdirSync } from "node:fs";
import { ContactDesk } from "@/components/contact-desk";
import { resumeRequest } from "@/content/contact";
import config from "@/next.config";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/app/actions/contact", () => ({ sendContactEmail: vi.fn() }));

describe("résumé request", () => {
  it("opens the contact form with the request written and its subject chosen", () => {
    window.history.replaceState(null, "", resumeRequest.href);
    render(<ContactDesk />);
    expect(screen.getByLabelText("Message")).toHaveValue(resumeRequest.draft.message);
    expect(screen.getByRole("radio", { name: "Résumé request" })).toBeChecked();
  });

  it("leaves the form empty for everyone else", () => {
    window.history.replaceState(null, "", "/contact");
    render(<ContactDesk />);
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("publishes no PDF, and sends both old addresses to the request", async () => {
    expect(
      readdirSync("public", { recursive: true }).filter((f) => /\.pdf$/i.test(`${f}`)),
    ).toEqual([]);
    const redirects = (await config.redirects?.()) ?? [];
    expect(redirects.map((r) => r.destination)).toEqual([resumeRequest.href, resumeRequest.href]);
  });
});
