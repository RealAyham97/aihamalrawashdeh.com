export type ProjectStatus = "deployed" | "in-progress" | "shipped" | "early-stage";

export type Project = {
  slug: string;
  title: string;
  client?: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  stack: string[];
  metrics?: { label: string; value: string }[];
  image?: string;
  /** What the image shows. Defaults to the title. */
  imageAlt?: string;
  /** The client's logo in white, trimmed to its edges, and the brand colour it sits on. */
  logo?: {
    src: string;
    width: number;
    height: number;
    background: string;
    alt: { en: string; ar: string };
  };
  links?: { github?: string; live?: string };
  featured?: boolean;
  /** What the Arabic page says instead. Every shipped project has it. */
  ar?: Pick<Project, "title" | "summary" | "description" | "stack"> &
    Pick<Partial<Project>, "client" | "metrics" | "imageAlt">;
};

export const projects: Project[] = [
  {
    slug: "gargash-power-bi-dashboard",
    title: "Palantir (Next-Gen) Dashboard",
    client: "Gargash Group",
    status: "shipped",
    featured: true,
    summary:
      "Two-level Power BI dashboard that checked Gargash Group's fleet data against the new Palantir Foundry dashboard.",
    description:
      "Compared fleet data from the company database and SecurePath with the new Palantir Foundry dashboard to confirm the numbers matched. A summary view served senior management, and a detailed view served the Palantir developers.",
    stack: ["Power BI", "Palantir Foundry", "SecurePath", "Figma", "Jira"],
    metrics: [
      { label: "Estimated annual savings", value: "~$200K" },
      { label: "Idle time reduction", value: "20–25%" },
      { label: "Vehicles tracked", value: "3,500+" },
      { label: "Properties tracked", value: "250+" },
    ],
    image: "/gargash-fleet-map.png",
    imageAlt: "Fleet map with vehicles coloured by brand",
    ar: {
      title: "لوحة Palantir من الجيل الجديد",
      client: "مجموعة قرقاش",
      summary:
        "لوحة Power BI من مستويين طابقت بيانات أسطول مجموعة قرقاش مع لوحة Palantir Foundry الجديدة.",
      description:
        "قارنت بيانات الأسطول من قاعدة بيانات الشركة ونظام SecurePath مع لوحة Palantir Foundry الجديدة للتأكد من تطابق الأرقام. خدم العرض الملخص الإدارة العليا، وخدم العرض المفصّل مطوري Palantir.",
      stack: ["Power BI", "Palantir Foundry", "SecurePath", "Figma", "Jira"],
      metrics: [
        { label: "التوفير السنوي المقدّر", value: "~$200K" },
        { label: "انخفاض وقت التوقف", value: "20–25%" },
        { label: "مركبات تحت المتابعة", value: "3,500+" },
        { label: "عقارات تحت المتابعة", value: "250+" },
      ],
      imageAlt: "خريطة أسطول تظهر فيها المركبات بلون كل علامة تجارية",
    },
  },
  {
    slug: "madeed-acquisition-dashboard",
    title: "Madeed",
    status: "shipped",
    summary:
      "Customer-acquisition dashboard and content strategy for a Saudi preventive health platform.",
    description:
      "Built a dashboard tracking customer acquisition by channel with daily stats, created a content strategy from 37 high-performing posts, each scored and mapped to the brand's angles, and ran Saudi-market campaigns and Arabic content. June to December 2026.",
    stack: ["Dashboards", "Content Strategy", "Paid Ads", "Arabic Content"],
    logo: {
      src: "/madeed-logo-white.webp",
      width: 480,
      height: 177,
      background: "#072c20",
      alt: { en: "Madeed logo", ar: "شعار مديد" },
    },
    links: { live: "https://www.madeed.co/en" },
    ar: {
      title: "مديد",
      summary: "لوحة لاكتساب العملاء واستراتيجية محتوى لمنصة سعودية للصحة الوقائية.",
      description:
        "بنيت لوحة تتابع اكتساب العملاء بحسب القناة مع إحصاءات يومية، ووضعت استراتيجية محتوى من 37 منشوراً عالي الأداء، كل منها مُقيّم ومرتبط بزوايا العلامة، وأدرت حملات للسوق السعودي ومحتوى عربياً. من يونيو إلى ديسمبر 2026.",
      stack: ["لوحات البيانات", "استراتيجية المحتوى", "إعلانات ممولة", "محتوى عربي"],
    },
  },
  {
    slug: "mateen-estates",
    title: "Mateen Estates",
    status: "in-progress",
    summary: "Co-founded a luxury real estate company in Amman, where I lead the website and tech.",
    description:
      "A real estate company in Amman focused on high-end and luxury properties. We shoot property photos and videos and run the advertising at no upfront cost to the seller, earning a commission when the property sells. I lead the website and tech side of the business.",
    stack: ["Web Development", "Real Estate Marketing", "Business Development"],
  },
  {
    slug: "padel-score",
    title: "PadelScore",
    status: "in-progress",
    summary: "Live padel scoring from a watch, with a scoreboard and player website.",
    description:
      "Each team wears a watch with one button: press it for a point, hold it to undo. The score goes live to the players' phones and the court TV. I'm building the scoreboard and player website in Arabic and English, with player ratings across Jordan. In development.",
    stack: ["Next.js", "Supabase", "TypeScript", "Figma"],
  },
  {
    slug: "ecompanio-ai-saas",
    title: "Ecompanio",
    status: "shipped",
    summary:
      "AI-powered SaaS that optimised CVs to get past applicant tracking systems, from product idea to live product.",
    description:
      "Co-founded Ecompanio and built and launched it from product idea through to a live product: an AI-powered SaaS that optimised CVs to get past applicant tracking systems (ATS). March to June 2026.",
    stack: ["AI", "Prompt Engineering", "Python", "Figma"],
    image: "/ecompanio-home-page.png",
    imageAlt: "Ecompanio home page",
    ar: {
      title: "Ecompanio",
      summary:
        "خدمة بالذكاء الاصطناعي حسّنت السير الذاتية لتجتاز أنظمة تتبع المتقدمين، من الفكرة إلى منتج يعمل.",
      description:
        "شاركت في تأسيس Ecompanio وبنيته وأطلقته من الفكرة إلى منتج يعمل: خدمة بالذكاء الاصطناعي حسّنت السير الذاتية لتجتاز أنظمة تتبع المتقدمين (ATS). من مارس إلى يونيو 2026.",
      stack: ["ذكاء اصطناعي", "هندسة الأوامر", "Python", "Figma"],
      imageAlt: "الصفحة الرئيسية لموقع Ecompanio",
    },
  },
  {
    slug: "dalyat-marina",
    title: "Dalyat Marina",
    status: "in-progress",
    summary: "Digital marketing and sales for a family-owned business.",
    description: "A family-owned business where I run the digital marketing and sales.",
    stack: ["Digital Marketing", "Sales"],
  },
];

// Off the site for now, kept to pick up later.
export const parkedProjects: Project[] = [
  {
    slug: "crm-erp",
    title: "CRM / ERP Application",
    status: "early-stage",
    summary: "Local-business automation suite covering inventory, sales, and HR.",
    description:
      "Discovery + interface design phase for a Jordan-based SMB. Inventory ledger, sales pipeline, and HR workflows in one console; pursuing low operational overhead via static front-end + serverless functions.",
    stack: ["Figma", "Confluence", "SQL"],
    image: "/Daftara.webp",
  },
  {
    slug: "churn-model",
    title: "Churn Prediction Model",
    status: "early-stage",
    summary: "SaaS customer churn predictor with Power BI activation surface.",
    description:
      "Feature engineering on usage telemetry and billing events; gradient-boosted classifier with calibrated probability output; Power BI scorecard for CS team triage.",
    stack: ["Python", "Scikit-learn", "Power BI"],
    image: "/Churn Prediction Model.webp",
  },
];
