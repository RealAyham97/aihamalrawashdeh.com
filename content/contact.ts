/** What a contact message is about. Keys are what the form posts. */
export const contactReasons = {
  freelance: "Freelance project",
  "full-time": "Full-time role",
  resume: "Résumé request",
  other: "Something else",
} as const;

export type ContactReason = keyof typeof contactReasons;

/** The same choices as an Arabic visitor reads them. The email always uses the English ones. */
export const contactReasonsAr: Record<ContactReason, string> = {
  freelance: "مشروع مستقل",
  "full-time": "وظيفة بدوام كامل",
  resume: "طلب السيرة الذاتية",
  other: "موضوع آخر",
};

/**
 * The résumé is sent by hand, never linked, so every reader is known. Link to
 * `href` with a plain <a>: the contact page reads it only when it loads.
 */
export const resumeRequest = {
  href: "/contact?resume#message",
  draft: {
    message: "Hi Aiham, could you send me your résumé? The role is: ",
    reason: "resume",
  },
} as const;

/** Choices in the fill-in sentence: "Hi Aiham, I run … and I need … …." */
export const brief = {
  who: [
    "a small business",
    "a clinic",
    "a real estate firm",
    "an online store",
    "a team that’s hiring",
  ],
  what: ["a website", "a dashboard", "an automation", "more customers", "a full-time developer"],
  when: ["as soon as possible", "next month", "later this year"],
} as const;

/** Index of the choice made in each gap. */
export type Brief = Record<keyof typeof brief, number>;

export const briefMessage = (b: Brief) =>
  `Hi Aiham, I run ${brief.who[b.who]} and I need ${brief.what[b.what]} ${brief.when[b.when]}.`;

export const briefReason = (b: Brief): ContactReason =>
  brief.what[b.what] === "a full-time developer" ? "full-time" : "freelance";

/** Reads a brief from a link such as /contact?who=1&what=0&when=2. Null when there is none. */
export function readBrief(search: string): Brief | null {
  const params = new URLSearchParams(search);
  const pick = (key: keyof typeof brief) => {
    const n = Number(params.get(key) ?? 0);
    return brief[key][n] === undefined ? 0 : n;
  };
  if (!params.has("what")) return null;
  return { who: pick("who"), what: pick("what"), when: pick("when") };
}
