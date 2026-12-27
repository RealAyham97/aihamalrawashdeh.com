import type { ArticleText } from "@/content/posts";

export type CaseStudy = {
  /** Same slug as the project in content/projects.ts, which has its picture. */
  slug: string;
  /** Slug of the service this work is an example of. */
  service: string;
  en: ArticleText;
  ar: ArticleText;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "gargash-power-bi-dashboard",
    service: "dashboards",
    en: {
      title: "Gargash Group: a Power BI dashboard that checked 3,500+ vehicles",
      metaTitle: "Power BI Fleet Dashboard Case Study",
      description:
        "How a two-level Power BI dashboard checked Gargash Group's fleet data against a new Palantir Foundry dashboard, with estimated savings of about $200K a year.",
      tags: ["Power BI", "Palantir Foundry", "SecurePath", "Power Automate"],
      body: `Gargash Group in Dubai had a new fleet dashboard in Palantir Foundry, and its numbers had to be confirmed against the systems the company already used. I worked there as Digital Growth Executive from September 2023 to January 2025, and I built that check.

## The problem

Fleet data sat in more than one place: the company database, SecurePath, and the new Foundry dashboard. When sources like these disagree, meetings turn into arguments about whose number is correct. A new dashboard is only useful once people trust it.

## What I built

A Power BI dashboard with two levels, for two groups of readers:

- **A summary view** for senior management.
- **A detailed view** for the Palantir developers.

Both views compared fleet data from the company database and SecurePath with the Palantir Foundry dashboard, to confirm that the numbers matched.

## The result

- About $200K in estimated annual savings
- 20–25% less idle time
- 3,500+ vehicles tracked: 2,471 on the fleet map, and the heavy vehicles on a separate dashboard
- 250+ properties tracked

The savings figure is an estimate, not an audited number.

## Automation in the same role

Reporting shows where time goes. Automation gives some of it back. At Gargash I also:

- Automated the four-stage approval for employee car rentals (the SIXT project) in Power Automate.
- Built a central task system in Power Automate, with due-date reminders and visibility based on each person's role.
- Created SharePoint landing pages for every department in one site, from onboarding to annual leave.

If your team keeps debating which report is right, that is the problem I solve with [Power BI dashboards](/services/dashboards). If approvals are what slow you down, start with [workflow automation](/services/automation).`,
    },
    ar: {
      title: "مجموعة قرقاش: لوحة Power BI تحققت من بيانات أكثر من 3,500 مركبة",
      metaTitle: "دراسة حالة: لوحة Power BI لأسطول مركبات",
      description:
        "كيف طابقت لوحة Power BI من مستويين بيانات أسطول مجموعة قرقاش مع لوحة Palantir Foundry الجديدة، بتوفير سنوي مقدّر بنحو 200 ألف دولار.",
      tags: ["Power BI", "Palantir Foundry", "SecurePath", "Power Automate"],
      body: `كانت لدى مجموعة قرقاش في دبي لوحة أسطول جديدة على Palantir Foundry، وكان لا بد من تأكيد أرقامها مقابل الأنظمة التي تستخدمها الشركة أصلاً. عملت هناك بمنصب تنفيذي النمو الرقمي من سبتمبر 2023 إلى يناير 2025، وبنيت هذا التحقق.

## المشكلة

كانت بيانات الأسطول في أكثر من مكان: قاعدة بيانات الشركة، ونظام SecurePath، ولوحة Foundry الجديدة. وعندما تختلف مصادر كهذه تتحول الاجتماعات إلى نقاش حول الرقم الصحيح. ولا تفيد اللوحة الجديدة إلا عندما يثق بها الناس.

## ما الذي بنيته

لوحة Power BI من مستويين لفئتين من القراء:

- **عرض ملخّص** للإدارة العليا.
- **عرض تفصيلي** لمطوري Palantir.

قارن العرضان بيانات الأسطول من قاعدة بيانات الشركة وSecurePath مع لوحة Palantir Foundry للتأكد من تطابق الأرقام.

## النتيجة

- توفير سنوي مقدّر بنحو 200 ألف دولار
- انخفاض وقت التوقف بنسبة 20 إلى 25%
- متابعة أكثر من 3,500 مركبة: 2,471 على خريطة الأسطول، والمركبات الثقيلة على لوحة منفصلة
- متابعة أكثر من 250 عقاراً

رقم التوفير تقديري وليس رقماً مدققاً.

## الأتمتة في الوظيفة نفسها

التقارير تكشف أين يذهب الوقت، والأتمتة تعيد جزءاً منه. في قرقاش قمت أيضاً بما يلي:

- أتمتة الموافقة ذات المراحل الأربع لاستئجار سيارات الموظفين (مشروع SIXT) عبر Power Automate.
- بناء نظام مركزي للمهام عبر Power Automate مع تذكيرات بالمواعيد وصلاحيات عرض بحسب الدور.
- إنشاء صفحات SharePoint لكل الأقسام في موقع موحّد، من تهيئة الموظفين إلى الإجازات السنوية.

إذا كان فريقك يتجادل حول التقرير الصحيح، فهذه هي المشكلة التي أحلها عبر [لوحات معلومات Power BI](/ar/services/dashboards). وإذا كانت الموافقات هي ما يبطئكم، فابدأ من [أتمتة سير العمل](/ar/services/automation).`,
    },
  },
  {
    slug: "madeed-acquisition-dashboard",
    service: "digital-marketing",
    en: {
      title: "Madeed: customer acquisition by channel, and content that starts from evidence",
      metaTitle: "Saudi Health Marketing Case Study",
      description:
        "A customer-acquisition dashboard by channel, a content strategy built from 37 scored posts, and Arabic campaigns for a Saudi preventive health platform.",
      tags: ["Dashboards", "Content Strategy", "Paid Ads", "Arabic Content"],
      body: `Madeed is a preventive health platform in Saudi Arabia. From June to December 2026 I worked on both halves of its growth: measuring where customers came from, and deciding what to say to the next ones.

## The problem

Marketing for a health platform runs on several channels at once. Two questions decide whether that money is well spent: which channel brings customers, and what should the next post say? Without data, both get answered by opinion.

## What I built

- **An acquisition dashboard.** It tracks customer acquisition by channel, with daily stats.
- **A content strategy based on 37 high-performing posts.** I scored each one and mapped it to the brand's angles, so every new idea starts from something that has already worked.
- **Saudi-market campaigns and Arabic content.** The person reading the numbers also ran the campaigns.

## Why it was one job, not three

A dashboard on its own tells you what happened. A content plan on its own is a guess. Together, the plan has a reason behind it and the dashboard shows whether that reason held up.

I'm not publishing Madeed's customer numbers here, because they belong to the client.

If you're spending on ads in Saudi Arabia or Jordan without knowing which channel pays you back, see how I run [digital marketing and SEO](/services/digital-marketing), or read my [practical guide to Arabic SEO](/blog/arabic-seo-guide).`,
    },
    ar: {
      title: "مديد: اكتساب العملاء بحسب القناة، ومحتوى يبدأ من الأدلة",
      metaTitle: "دراسة حالة: تسويق منصة صحية سعودية",
      description:
        "لوحة لاكتساب العملاء بحسب القناة، واستراتيجية محتوى مبنية على 37 منشوراً مُقيّماً، وحملات عربية لمنصة سعودية للصحة الوقائية.",
      tags: ["لوحات البيانات", "استراتيجية المحتوى", "إعلانات ممولة", "محتوى عربي"],
      body: `مديد منصة للصحة الوقائية في السعودية. من يونيو إلى ديسمبر 2026 عملت على جانبَي نموها: قياس مصدر العملاء، وتحديد ما نقوله للعملاء القادمين.

## المشكلة

يعمل التسويق لمنصة صحية عبر عدة قنوات في الوقت نفسه. وسؤالان يحددان هل يُصرف المال في مكانه: أي قناة تجلب العملاء؟ وماذا يجب أن يقول المنشور القادم؟ من دون بيانات تكون الإجابة مجرد رأي.

## ما الذي بنيته

- **لوحة لاكتساب العملاء** تتابع العملاء بحسب القناة بإحصاءات يومية.
- **استراتيجية محتوى مبنية على 37 منشوراً عالي الأداء.** قيّمت كل منشور وربطته بزوايا العلامة، لتبدأ كل فكرة جديدة من شيء نجح فعلاً.
- **حملات للسوق السعودي ومحتوى عربي.** الشخص الذي يقرأ الأرقام هو نفسه من أدار الحملات.

## لماذا كان عملاً واحداً لا ثلاثة

لوحة البيانات وحدها تخبرك بما حدث، وخطة المحتوى وحدها تخمين. معاً يصبح للخطة سبب، وتوضح اللوحة هل كان السبب صحيحاً.

لا أنشر أرقام عملاء مديد هنا لأنها ملك للعميل.

إذا كنت تنفق على الإعلانات في السعودية أو الأردن دون أن تعرف أي قناة تعيد لك ما أنفقت، فاطّلع على خدمة [التسويق الرقمي والسيو](/ar/services/digital-marketing)، أو اقرأ [الدليل العملي للسيو العربي](/ar/blog/arabic-seo-guide).`,
    },
  },
  {
    slug: "ecompanio-ai-saas",
    service: "web-development",
    en: {
      title: "Ecompanio: an AI product from idea to launch",
      metaTitle: "AI SaaS Case Study: Ecompanio",
      description:
        "How I co-founded, built, and launched Ecompanio, an AI-powered SaaS that optimized CVs to get past applicant tracking systems, between March and June 2026.",
      tags: ["AI", "Prompt Engineering", "Python", "Figma"],
      body: `Many companies read CVs with software before a person sees them. These applicant tracking systems (ATS) can filter out a good candidate over how a CV is written. Ecompanio was an AI-powered product that optimized CVs to get past them. I co-founded it, then built and launched it between March and June 2026.

## The problem

Someone applying for a job rarely knows why they were rejected, or whether a person read their CV at all. Rewriting a CV for each application is slow, and knowing what the software looks for takes experience most applicants don't have.

## What I built

I took Ecompanio from product idea to live product:

- **Product and interface**, designed in Figma.
- **The AI behind it**, using Python and prompt engineering to optimize a CV for applicant tracking systems.
- **The launch**, as a working SaaS that people could use.

## What it means for your project

Building your own product teaches a different lesson from building for a client: you pay for every feature nobody needs. I bring that habit to client work. We agree what the first version must do, launch it, and add the rest once people use it.

If you have an idea for a website, a web app, or an AI tool, see how I approach [web development](/services/web-development) and [AI and workflow automation](/services/automation).`,
    },
    ar: {
      title: "Ecompanio: منتج ذكاء اصطناعي من الفكرة إلى الإطلاق",
      metaTitle: "دراسة حالة: منتج ذكاء اصطناعي",
      description:
        "كيف شاركت في تأسيس Ecompanio وبنيته وأطلقته: خدمة بالذكاء الاصطناعي حسّنت السير الذاتية لتجتاز أنظمة تتبع المتقدمين، بين مارس ويونيو 2026.",
      tags: ["ذكاء اصطناعي", "هندسة الأوامر", "Python", "Figma"],
      body: `تقرأ شركات كثيرة السير الذاتية ببرامج قبل أن يراها إنسان. وقد تستبعد أنظمة تتبع المتقدمين (ATS) مرشحاً جيداً بسبب طريقة كتابة سيرته. كان Ecompanio منتجاً بالذكاء الاصطناعي يحسّن السير الذاتية لتجتاز هذه الأنظمة. شاركت في تأسيسه، ثم بنيته وأطلقته بين مارس ويونيو 2026.

## المشكلة

نادراً ما يعرف المتقدم للوظيفة سبب رفضه، أو هل قرأ أحد سيرته أصلاً. وإعادة كتابة السيرة لكل وظيفة عمل بطيء، ومعرفة ما يبحث عنه البرنامج تحتاج إلى خبرة لا يملكها معظم المتقدمين.

## ما الذي بنيته

نقلت Ecompanio من فكرة إلى منتج يعمل:

- **المنتج والواجهة**، بتصميم على Figma.
- **الذكاء الاصطناعي خلفه**، باستخدام Python وهندسة الأوامر لتحسين السيرة بما يناسب أنظمة تتبع المتقدمين.
- **الإطلاق**، كخدمة عاملة يمكن للناس استخدامها.

## ماذا يعني ذلك لمشروعك

بناء منتجك الخاص يعلّمك درساً مختلفاً عن العمل لعميل: أنت من يدفع ثمن كل ميزة لا يحتاجها أحد. وأنقل هذه العادة إلى مشاريع العملاء: نتفق على ما يجب أن تفعله النسخة الأولى، ثم نطلقها، ثم نضيف الباقي بعد أن يستخدمها الناس.

إذا كانت لديك فكرة لموقع أو تطبيق ويب أو أداة ذكاء اصطناعي، فاطّلع على خدمة [تصميم وبرمجة المواقع](/ar/services/web-development) وخدمة [الأتمتة والذكاء الاصطناعي](/ar/services/automation).`,
    },
  },
];
