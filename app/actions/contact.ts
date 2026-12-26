"use server";

import { contactReasons } from "@/content/contact";
import { Resend } from "resend";

export type ContactResult = { status: "success" } | { status: "error"; message: string };

const ERRORS = {
  en: {
    unavailable: "Your message couldn't be sent. Try again later, or reach me on LinkedIn.",
    missing: "Add your name, email, and message, then send again.",
    reason: "Choose what your message is about, then send again.",
    long: "That's too long. Shorten your message, then send again.",
    email: "Enter an email address like name@example.com.",
  },
  ar: {
    unavailable: "تعذّر إرسال رسالتك. حاول لاحقاً أو تواصل معي عبر لينكدإن.",
    missing: "أضف اسمك وبريدك الإلكتروني ورسالتك، ثم أرسل مرة أخرى.",
    reason: "اختر موضوع رسالتك، ثم أرسل مرة أخرى.",
    long: "النص طويل جداً. اختصر رسالتك، ثم أرسل مرة أخرى.",
    email: "أدخل بريداً إلكترونياً مثل name@example.com.",
  },
};

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** A trimmed text field. Anything else a caller might post, like a file, is "". */
function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactEmail(formData: FormData): Promise<ContactResult> {
  // Hidden from people (see ContactForm), so only bots fill it in. Report
  // success so they don't adapt.
  if (formData.get("topic")) return { status: "success" };

  const name = text(formData, "name");
  const email = text(formData, "email");
  const message = text(formData, "message");
  const reasonKey = text(formData, "reason");

  const locale = text(formData, "locale") === "ar" ? "ar" : "en";
  const fail = (error: keyof typeof ERRORS.en): ContactResult => ({
    status: "error",
    message: ERRORS[locale][error],
  });

  if (!name || !email || !message) {
    return fail("missing");
  }

  // hasOwn, not `in`: "toString" and friends must not pass as a reason.
  if (!Object.hasOwn(contactReasons, reasonKey)) {
    return fail("reason");
  }
  const reason = contactReasons[reasonKey as keyof typeof contactReasons];

  // Checked before the pattern below, which is slow on very long input.
  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return fail("long");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return fail("email");
  }

  // Recipient and API key live in env vars so nothing sensitive is committed.
  // The Resend client is created here, not at module level: constructing it
  // without a key throws, which would crash the action before it could
  // respond and leave the form stuck in its loading state.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_EMAIL is not set");
    return fail("unavailable");
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <contact@aihamalrawashdeh.com>",
      to,
      replyTo: email,
      subject: `[${reason}] New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nAbout: ${reason}\n\nMessage:\n${message}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>About:</strong> ${reason}</p>
        <hr />
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return fail("unavailable");
    }

    return { status: "success" };
  } catch (err) {
    console.error("[contact] Resend error:", err instanceof Error ? err.message : String(err));
    return fail("unavailable");
  }
}
