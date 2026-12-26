import type { Post } from "@/content/posts";

export const whatToAutomate: Post = {
  slug: "what-to-automate-first",
  date: "2026-12-26",
  service: "automation",
  en: {
    title: "What Should Your Business Automate First?",
    metaTitle: "What to Automate First in a Business",
    description:
      "A simple way to choose your first automation: score the tasks your team repeats, avoid the ones that need judgment, and test before you trust the result.",
    tags: ["automation", "Power Automate", "AI", "operations"],
    body: `The first automation decides whether there will be a second. If it saves people time in the first month, they will bring you ideas. If it breaks, they will go back to email and stay there.

So don't start with the most impressive idea. Start with the most boring one.

## Find what repeats

For one week, ask everyone to write down each task they do more than once. You're looking for things like:

- Asking a manager to approve something, then asking again.
- Copying numbers from one system into another.
- Preparing the same report every Sunday.
- Reminding people about a deadline.
- Sending the same reply to the same question.

## Score each task

Give every task one point for each "yes":

1. Does it happen at least once a week?
2. Can you write its rules on half a page?
3. Is the information already digital?
4. Does something bad happen when it's late?
5. Would a mistake be easy to notice and undo?

Four or five points is a strong first candidate. Two or fewer means leave it alone for now.

Question five is there on purpose. Your first automation should be one where a mistake is annoying, not expensive.

## Good first candidates

**Approvals.** The rules are clear, the delay is visible, and everyone feels the improvement. At Gargash Group I automated a four-stage approval for employee car rentals. Before that kind of flow, a request can wait in someone's inbox without anybody knowing. After it, you can see where it is.

**Reminders.** They are simple to build and hard to argue with. A task system that reminds people before the due date removes an unpleasant job from a manager.

**Recurring reports.** If the numbers come from the same place each time, preparing them shouldn't need a person. Reading them still should.

## What not to automate yet

- **A process nobody agrees on.** Automation makes it faster, not better. Agree on the steps first.
- **Work that is mostly judgment,** such as pricing a special deal or answering an angry customer.
- **Something you do twice a year.** Building it takes longer than doing it.
- **A task that shouldn't exist.** Before you automate a report, ask who reads it.

## Where AI fits

Normal automation follows rules. AI helps where the input is messy: sorting incoming messages, summarizing a long document, or drafting a reply.

AI can also be wrong while sounding certain. Use it to prepare work for a person, not to make the final decision, until you've watched it for long enough to know its mistakes. Decide early which data it may see.

## What you need to begin

Often less than you think. If your company uses Microsoft 365, check whether your plan already covers Power Automate for common tasks. Paid connectors and heavier use can need extra licenses, so confirm before you design around one.

## Run it next to the old way

1. Build the simplest version.
2. Run it beside the manual process for two weeks.
3. Write down every exception it didn't handle.
4. Fix those that happened more than once. Leave the rest to a person.
5. Turn off the old way, and name someone who owns the new one.

The last step is the one people forget. A flow without an owner breaks quietly.

If you have a list and can't choose, [send it to me](/contact) and I'll tell you which one I'd start with. You can also see [how I build automations](/services/automation), or read [the Gargash case study](/work/gargash-power-bi-dashboard).`,
  },
  ar: {
    title: "ما الذي يجب أن يؤتمته عملك أولاً؟",
    metaTitle: "من أين تبدأ أتمتة عملك؟",
    description:
      "طريقة بسيطة لاختيار أول أتمتة: قيّم المهام التي يكررها فريقك، وتجنّب ما يحتاج إلى تقدير شخصي، واختبر قبل أن تثق بالنتيجة.",
    tags: ["أتمتة", "Power Automate", "ذكاء اصطناعي", "عمليات"],
    body: `أول أتمتة هي التي تقرر هل ستكون هناك ثانية. إذا وفّرت وقت الناس في الشهر الأول فسيأتونك بالأفكار، وإذا تعطلت فسيعودون إلى البريد الإلكتروني ويبقون هناك.

لذلك لا تبدأ بأكثر الأفكار إبهاراً. ابدأ بأكثرها مللاً.

## ابحث عمّا يتكرر

اطلب من الجميع خلال أسبوع أن يكتبوا كل مهمة ينفذونها أكثر من مرة. أنت تبحث عن أمور مثل:

- طلب موافقة من المدير، ثم طلبها مرة أخرى.
- نسخ أرقام من نظام إلى آخر.
- إعداد التقرير نفسه كل يوم أحد.
- تذكير الناس بموعد نهائي.
- إرسال الرد نفسه على السؤال نفسه.

## قيّم كل مهمة

أعطِ كل مهمة نقطة عن كل إجابة بنعم:

1. هل تحدث مرة في الأسبوع على الأقل؟
2. هل يمكنك كتابة قواعدها في نصف صفحة؟
3. هل معلوماتها رقمية أصلاً؟
4. هل يحدث شيء سيئ عندما تتأخر؟
5. هل يسهل ملاحظة الخطأ فيها والتراجع عنه؟

أربع نقاط أو خمس تعني مرشحاً قوياً للبداية. ونقطتان أو أقل تعني أن تتركها الآن.

السؤال الخامس مقصود. يجب أن تكون أول أتمتة في مكان يكون الخطأ فيه مزعجاً لا مكلفاً.

## مرشحون جيدون للبداية

**الموافقات.** قواعدها واضحة، وتأخيرها ظاهر، والجميع يشعر بالتحسن. في مجموعة قرقاش أتمتُّ موافقة من أربع مراحل لاستئجار سيارات الموظفين. قبل هذا النوع من المسارات قد ينتظر الطلب في بريد أحدهم دون أن يعلم أحد، وبعده ترى أين وصل.

**التذكيرات.** سهلة البناء ولا يختلف عليها أحد. نظام مهام يذكّر الناس قبل الموعد يزيح عن المدير عملاً غير محبوب.

**التقارير الدورية.** إذا كانت الأرقام تأتي من المكان نفسه كل مرة، فلا يجب أن يحتاج إعدادها إلى شخص. أما قراءتها فنعم.

## ما لا يجب أتمتته الآن

- **إجراء لا يتفق عليه أحد.** الأتمتة تجعله أسرع لا أفضل. اتفقوا على الخطوات أولاً.
- **عمل يقوم معظمه على التقدير،** مثل تسعير صفقة خاصة أو الرد على عميل غاضب.
- **شيء تفعله مرتين في السنة.** بناؤه أطول من تنفيذه.
- **مهمة لا يجب أن توجد.** قبل أن تؤتمت تقريراً اسأل من يقرؤه.

## أين يفيد الذكاء الاصطناعي

الأتمتة العادية تتبع قواعد. ويفيد الذكاء الاصطناعي حيث تكون المدخلات غير منظمة: فرز الرسائل الواردة أو تلخيص مستند طويل أو صياغة رد.

وقد يخطئ الذكاء الاصطناعي وهو يبدو واثقاً. استخدمه لتجهيز العمل لشخص يراجعه، لا لاتخاذ القرار النهائي، إلى أن تراقبه مدة تكفي لتعرف أخطاءه. وحدد مبكراً ما البيانات التي يُسمح له برؤيتها.

## ما الذي تحتاجه لتبدأ

أقل مما تظن غالباً. إذا كانت شركتك تستخدم Microsoft 365 فتحقق هل تشمل خطتك Power Automate للمهام الشائعة. قد تحتاج بعض الموصلات المدفوعة والاستخدام الكثيف إلى تراخيص إضافية، فتأكد قبل أن تصمم على أساسها.

## شغّلها إلى جانب الطريقة القديمة

1. ابنِ أبسط نسخة.
2. شغّلها إلى جانب الطريقة اليدوية أسبوعين.
3. اكتب كل حالة استثنائية لم تتعامل معها.
4. عالج ما تكرر منها، واترك الباقي لشخص.
5. أوقف الطريقة القديمة، وحدد شخصاً مسؤولاً عن الجديدة.

الخطوة الأخيرة هي التي ينساها الناس. المسار الذي لا مالك له يتعطل بصمت.

إذا كانت لديك قائمة ولا تستطيع الاختيار، [فأرسلها إليّ](/ar/contact) وسأخبرك بأيها أبدأ. ويمكنك الاطلاع على [كيف أبني الأتمتة](/ar/services/automation) أو قراءة [دراسة حالة قرقاش](/ar/work/gargash-power-bi-dashboard).`,
  },
};
