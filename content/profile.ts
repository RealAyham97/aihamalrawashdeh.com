// Contact email and phone are intentionally NOT stored here. Messages are
// delivered through the /contact form, whose recipient lives in the
// CONTACT_EMAIL environment variable (see .env.example).
export const profile = {
  name: "Aiham AlRawashdeh",
  role: "Full-Stack Developer & Digital Marketer",
  location: "Amman, Jordan",
  timezone: "Asia/Amman" as const,
  pitch: "I spot what's broken, then I build what fixes it.",
  availability:
    "Open to freelance projects and full-time roles in full-stack, BI, AI, and marketing tech. In Amman, remote, or with relocation.",
  ar: {
    name: "أيهم الرواشدة",
    role: "مطور ويب ومسوّق رقمي",
    location: "عمّان، الأردن",
    pitch: "أكتشف الخلل، ثم أبني ما يصلحه.",
    availability:
      "متاح للمشاريع المستقلة والوظائف بدوام كامل في تطوير الويب وذكاء الأعمال والذكاء الاصطناعي وتقنيات التسويق. في عمّان أو عن بُعد أو مع الانتقال.",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/aiham-alrawashdeh",
  },
} as const;
