export type Locale = "en" | "ar";
type Text = Record<Locale, string>;

export type Job = {
  id: number;
  company: Text;
  /** Column label under the chart. */
  short: Text;
  role: Text;
  place: Text;
  country: "Jordan" | "UAE";
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, missing for the current job
  stack: string[];
  bullets: Record<Locale, string[]>;
};

export const jobs: Job[] = [
  {
    id: 1,
    company: { en: "Shahid / MBC", ar: "شاهد / MBC" },
    short: { en: "Shahid", ar: "شاهد" },
    role: { en: "Media Engineer Intern", ar: "مهندس وسائط متدرب" },
    place: { en: "Amman, Jordan", ar: "عمّان، الأردن" },
    country: "Jordan",
    start: "2019-04",
    end: "2020-03",
    stack: ["Streaming", "Codecs", "Automation", "Security"],
    bullets: {
      en: [
        "Optimised video streaming and encoding for low-latency, high-quality playback on Shahid, MBC's streaming platform.",
        "Automated operational workflows to cut manual work, while maintaining the platform's security protocols.",
      ],
      ar: [
        "تحسين بث الفيديو وترميزه لتشغيل عالي الجودة وبأقل تأخير على منصة شاهد التابعة لـ MBC.",
        "أتمتة إجراءات العمل لتقليل الجهد اليدوي مع الحفاظ على بروتوكولات أمن المنصة.",
      ],
    },
  },
  {
    id: 2,
    company: { en: "Deloitte", ar: "ديلويت" },
    short: { en: "Deloitte", ar: "ديلويت" },
    role: { en: "Business Analyst", ar: "محلل أعمال" },
    place: { en: "Amman, Jordan", ar: "عمّان، الأردن" },
    country: "Jordan",
    start: "2021-05",
    end: "2022-06",
    stack: ["IT Risk", "Controls", "Power BI", "Audit"],
    bullets: {
      en: [
        "Evaluated IT controls and ran risk assessments for clients, recommending fixes to strengthen their security.",
        "Presented technical findings and recommendations to clients in business terms.",
        "Tracked IT trends and regulatory updates to keep risk management work current.",
      ],
      ar: [
        "تقييم ضوابط تقنية المعلومات والمخاطر لدى العملاء والتوصية بحلول تعزز أمنهم.",
        "عرض النتائج التقنية والتوصيات على العملاء بلغة الأعمال.",
        "متابعة مستجدات التقنية والأنظمة لإبقاء إدارة المخاطر محدّثة.",
      ],
    },
  },
  {
    id: 3,
    company: { en: "Republic Airways", ar: "ريبابليك إيرويز" },
    short: { en: "Republic", ar: "ريبابليك" },
    role: { en: "Business Analyst", ar: "محلل أعمال" },
    place: { en: "Jordan", ar: "الأردن" },
    country: "Jordan",
    start: "2022-07",
    end: "2023-08",
    stack: ["IT Support", "Internal Web", "Crew Ops", "Power BI"],
    bullets: {
      en: [
        "Analysed operational data on flight attendants, pilots, and maintenance teams to assess crew performance, scheduling efficiency, and reliability.",
        "Helped design and improve internal web apps that gave crews better productivity and access to data.",
        "Provided IT support to resolve technical issues affecting day-to-day operations.",
      ],
      ar: [
        "تحليل البيانات التشغيلية لأطقم الضيافة والطيارين وفرق الصيانة لقياس الأداء وكفاءة الجدولة والموثوقية.",
        "المساعدة في تصميم وتحسين تطبيقات ويب داخلية سهّلت عمل الأطقم ووصولهم إلى البيانات.",
        "تقديم الدعم التقني لحل المشكلات التي تؤثر في العمليات اليومية.",
      ],
    },
  },
  {
    id: 4,
    company: { en: "Gargash Group", ar: "مجموعة قرقاش" },
    short: { en: "Gargash", ar: "قرقاش" },
    role: { en: "Digital Growth Executive", ar: "تنفيذي النمو الرقمي" },
    place: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    country: "UAE",
    start: "2023-09",
    end: "2025-01",
    stack: ["Power BI", "Power Automate", "SharePoint", "Palantir Foundry"],
    bullets: {
      en: [
        "Built a two-level Power BI dashboard that checked fleet data from the company database and SecurePath against the new Palantir Foundry dashboard.",
        "Automated the four-stage approval process for employee car rentals (SIXT project) in Power Automate.",
        "Built a central task system in Power Automate with due-date reminders and role-based visibility.",
        "Created SharePoint landing pages for every department in one unified site, from onboarding to annual leave.",
      ],
      ar: [
        "بناء لوحة Power BI من مستويين تطابق بيانات الأسطول من قاعدة بيانات الشركة وSecurePath مع لوحة Palantir Foundry الجديدة.",
        "أتمتة الموافقات ذات المراحل الأربع لاستئجار سيارات الموظفين (مشروع SIXT) عبر Power Automate.",
        "بناء نظام مركزي للمهام عبر Power Automate مع تذكيرات بالمواعيد وصلاحيات عرض بحسب الدور.",
        "إنشاء صفحات SharePoint لكل الأقسام في موقع موحّد، من تهيئة الموظفين إلى الإجازات السنوية.",
      ],
    },
  },
  {
    id: 5,
    company: { en: "Self-employed", ar: "عمل حر" },
    short: { en: "Freelance", ar: "عمل حر" },
    role: {
      en: "Full-Stack Developer & BI/Automation Consultant",
      ar: "مطور متكامل ومستشار ذكاء أعمال وأتمتة",
    },
    place: { en: "Amman, Jordan, and remote", ar: "عمّان، الأردن، وعن بُعد" },
    country: "Jordan",
    start: "2025-02",
    stack: ["Next.js", "Supabase", "Power BI", "AI Automation"],
    bullets: {
      en: [
        "Build complete websites and web apps with Next.js, React, TypeScript, Tailwind, and Supabase, covering design, code, hosting, and analytics.",
        "Madeed (Saudi preventive health): built a customer-acquisition dashboard by channel and a content strategy from 37 scored posts.",
        "Dalyat Marina: digital marketing and sales for a family-owned business.",
        "Work AI-first with Claude and Claude Code to plan, build, and ship faster.",
      ],
      ar: [
        "بناء مواقع وتطبيقات ويب متكاملة باستخدام Next.js وReact وTypeScript وTailwind وSupabase، من التصميم والبرمجة إلى الاستضافة والتحليلات.",
        "مديد (صحة وقائية في السعودية): بناء لوحة لاكتساب العملاء بحسب القناة واستراتيجية محتوى من 37 منشوراً مُقيّماً.",
        "داليات مارينا: التسويق الرقمي والمبيعات لشركة عائلية.",
        "العمل بالذكاء الاصطناعي أولاً مع Claude وClaude Code للتخطيط والبناء والإطلاق بشكل أسرع.",
      ],
    },
  },
];

const monthIndex = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return y * 12 + m;
};

/** Months in a job, counting the first and the last. A current job runs to today. */
export function monthsIn(job: Job, today = new Date()): number {
  const end = job.end ? monthIndex(job.end) : today.getFullYear() * 12 + today.getMonth() + 1;
  return end - monthIndex(job.start) + 1;
}

const NOW: Text = { en: "now", ar: "الآن" };
const month = (iso: string, locale: Locale) =>
  new Date(`${iso}-01T00:00:00Z`).toLocaleDateString(locale === "ar" ? "ar-JO" : "en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
    numberingSystem: "latn",
  });

export const period = (job: Job, locale: Locale) =>
  `${month(job.start, locale)} – ${job.end ? month(job.end, locale) : NOW[locale]}`;
