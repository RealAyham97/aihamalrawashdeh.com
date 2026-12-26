"use client";

import { sendContactEmail } from "@/app/actions/contact";
import { type ContactReason, contactReasons } from "@/content/contact";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

declare global {
  // Set by the Google tag in the root layout; missing when a blocker stops it.
  var gtag: ((...args: unknown[]) => void) | undefined;
}

/** `draft` fills in the message and its subject until the visitor writes their own. */
export function ContactForm({ draft }: { draft?: { message: string; reason: ContactReason } }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const drafted = useRef("");
  const message = draft?.message;
  const reason = draft?.reason;

  useEffect(() => {
    const form = formRef.current;
    const box = form?.querySelector("textarea");
    if (!form || !box || !message || !reason) return;
    // Never replace words the visitor typed.
    if (box.value && box.value !== drafted.current) return;
    box.value = message;
    drafted.current = message;
    const radio = form.querySelector<HTMLInputElement>(`input[value="${reason}"]`);
    if (radio) radio.checked = true;
  }, [message, reason]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);

    // The action can throw (network drop, server crash) — without a catch the
    // form would stay stuck on "Sending…" forever.
    try {
      const result = await sendContactEmail(formData);

      if (result.status === "success") {
        setStatus("success");
        // GA4's recommended event for a contact; marking it a key event in
        // Analytics turns it into a conversion.
        window.gtag?.("event", "generate_lead", { lead_type: formData.get("reason") });
        (e.target as HTMLFormElement).reset();
      } else {
        setErrorMsg(result.message);
        setStatus("error");
      }
    } catch {
      setErrorMsg("Your message didn't send. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      {/* Bait for bots; the action drops any message that fills it. */}
      <div hidden>
        <input name="topic" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="block font-semibold">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            className="field"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="block font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            className="field"
          />
        </div>
      </div>

      <fieldset className="space-y-2">
        <legend className="font-semibold">What's this about?</legend>
        <div className="flex flex-wrap gap-x-6">
          {Object.entries(contactReasons).map(([value, label]) => (
            <label key={value} className="flex min-h-[44px] cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="reason"
                value={value}
                required
                className="h-5 w-5 accent-accent"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="message-text" className="block font-semibold">
          Message
        </label>
        <textarea
          id="message-text"
          name="message"
          required
          maxLength={5000}
          rows={6}
          placeholder="What's on your mind?"
          className="field resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="btn"
        >
          {status === "loading" ? "Sending…" : status === "success" ? "Sent" : "Send message"}
        </button>

        {status === "success" && (
          <output className="font-semibold">Message received. I'll get back to you soon.</output>
        )}
        {status === "error" && (
          <p role="alert" className="font-semibold text-accent">
            {errorMsg}
          </p>
        )}
      </div>
    </form>
  );
}
