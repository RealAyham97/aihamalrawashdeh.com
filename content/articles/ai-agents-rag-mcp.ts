import type { Post } from "@/content/posts";

export const agentsRagMcp: Post = {
  slug: "ai-agents-rag-mcp",
  date: "2026-12-28",
  service: "automation",
  en: {
    title: "AI Agents, RAG and MCP, Explained for Business Owners",
    metaTitle: "AI Agents, RAG and MCP Explained",
    description:
      "What AI agents, RAG and MCP mean in plain words, when each one helps a business, when simple automation is enough, and how to start without a big risk.",
    tags: ["AI agents", "RAG", "MCP", "automation"],
    body: `Three terms come up whenever someone sells AI to a business: agents, RAG, and MCP. They sound like three products. They are really answers to three questions: what can the AI do, what does it know, and what can it reach?

## Agents: what the AI can do

A chatbot answers. An agent acts. You give it a goal, some tools, and some rules, and it decides which step comes next.

Say a customer writes, "Can I move my appointment to Thursday?" A chatbot explains how to reschedule. An agent checks the calendar, offers the free times, and moves the booking once the customer agrees.

The same approach serves different jobs:

- Answering customers, and passing the hard questions to a person.
- Sorting new leads and asking the questions you always ask first.
- Preparing a quote or a report for someone to approve.

## RAG: what the AI knows

An AI model knows a lot about the world and nothing about your return policy. If you ask anyway, it may invent one.

RAG stands for retrieval-augmented generation. Before answering, the system searches your own documents, finds the relevant passages, and writes the answer from them. It can also show the source, so a person can check.

It suits a business with answers buried in files: policies, manuals, price lists, contracts. It won't fix files that are out of date or contradict each other. Clean those first.

## MCP: what the AI can reach

MCP stands for Model Context Protocol. It is an open standard for connecting AI tools to other systems, such as a calendar, a database, or a CRM.

Without a standard, each connection is built separately for each AI tool. With one, a connection can be reused by any tool that supports it. You also decide what each connection allows. Reading orders is one permission. Changing them is another.

## What training an agent means

It rarely means building a new AI model. For most businesses, training an agent looks more like training a new employee:

1. Write down its job, and what it must never do.
2. Give it the documents and examples it should work from.
3. Test it on real questions, including the awkward ones.
4. Correct the instructions where it went wrong, then test again.

## When you don't need any of this

If you can write the steps down and they rarely change, use normal automation. It costs less, and it does the same thing every time. An approval that always goes to the same three people doesn't need an agent.

An agent makes sense when requests arrive in people's own words and the next step depends on what they say.

## How to start safely

- **Pick one job,** not a whole department.
- **Let it read before it writes.** Give it permission to change things only after you trust its answers.
- **Keep a person on the important steps:** money, contracts, and anything a customer can't undo.
- **Agree on the data first.** Decide what the AI may see before anything is connected.
- **Watch the running cost.** You pay for AI by use, so a busy agent costs more than a quiet one.

If you're not sure which of these you need, [tell me about the task](/contact) and I'll say so if simple automation is enough. You can also see [how I build automations and agents](/services/automation), or read [what to automate first](/blog/what-to-automate-first).`,
  },
  ar: {
    title: "وكلاء الذكاء الاصطناعي وRAG وMCP: شرح لأصحاب الأعمال",
    metaTitle: "شرح وكلاء الذكاء الاصطناعي وRAG وMCP",
    description:
      "ما معنى وكلاء الذكاء الاصطناعي وRAG وMCP بكلام بسيط، ومتى يفيد كل منها عملك، ومتى تكفي الأتمتة العادية، وكيف تبدأ دون مخاطرة كبيرة.",
    tags: ["وكلاء الذكاء الاصطناعي", "RAG", "MCP", "أتمتة"],
    body: `ثلاثة مصطلحات تتكرر كلما عرض أحد الذكاء الاصطناعي على شركة: الوكلاء وRAG وMCP. تبدو كأنها ثلاثة منتجات، لكنها في الحقيقة إجابات عن ثلاثة أسئلة: ماذا يستطيع الذكاء الاصطناعي أن يفعل؟ وماذا يعرف؟ وإلى ماذا يصل؟

## الوكلاء: ما يستطيع الذكاء الاصطناعي فعله

روبوت المحادثة يجيب، أما الوكيل فينفّذ. تعطيه هدفاً وأدوات وقواعد، وهو يقرر الخطوة التالية.

لنفترض أن عميلاً كتب: "هل يمكنني نقل موعدي إلى الخميس؟" يشرح له روبوت المحادثة طريقة تغيير الموعد. أما الوكيل فيراجع التقويم ويعرض الأوقات المتاحة وينقل الحجز بعد موافقة العميل.

والطريقة نفسها تخدم مهام مختلفة:

- الرد على العملاء، وتحويل الأسئلة الصعبة إلى شخص.
- فرز العملاء المحتملين وطرح الأسئلة التي تبدأ بها دائماً.
- تجهيز عرض سعر أو تقرير ليوافق عليه شخص.

## RAG: ما يعرفه الذكاء الاصطناعي

يعرف نموذج الذكاء الاصطناعي الكثير عن العالم، ولا يعرف شيئاً عن سياسة الإرجاع لديك. وإذا سألته عنها فقد يخترع واحدة.

‏RAG اختصار لعبارة retrieval-augmented generation، أي التوليد المعزّز بالاسترجاع. قبل أن يجيب، يبحث النظام في مستنداتك ويجد المقاطع المناسبة ويكتب الإجابة منها. ويمكنه أيضاً عرض المصدر ليتحقق منه شخص.

يناسب ذلك الشركات التي تختبئ إجاباتها في الملفات: السياسات والأدلة وقوائم الأسعار والعقود. لكنه لا يصلح ملفات قديمة أو متناقضة، فرتّبها أولاً.

## MCP: ما يصل إليه الذكاء الاصطناعي

‏MCP اختصار لعبارة Model Context Protocol. وهو معيار مفتوح لربط أدوات الذكاء الاصطناعي بأنظمة أخرى، مثل التقويم أو قاعدة البيانات أو نظام إدارة العملاء.

من دون معيار، يُبنى كل ربط على حدة لكل أداة. ومع وجوده يمكن لأي أداة تدعمه أن تستخدم الربط نفسه. وأنت من يحدد ما يسمح به كل ربط: قراءة الطلبات صلاحية، وتعديلها صلاحية أخرى.

## ماذا يعني تدريب الوكيل

نادراً ما يعني بناء نموذج جديد. تدريب الوكيل في معظم الشركات أشبه بتدريب موظف جديد:

1. اكتب مهمته، وما لا يجوز له فعله أبداً.
2. أعطه المستندات والأمثلة التي يعمل منها.
3. اختبره بأسئلة حقيقية، ومنها الأسئلة المحرجة.
4. صحّح التعليمات حيث أخطأ، ثم اختبره من جديد.

## متى لا تحتاج إلى أي من هذا

إذا كان بإمكانك كتابة الخطوات وكانت نادراً ما تتغير، فاستخدم الأتمتة العادية. تكلفتها أقل، وتنفذ الشيء نفسه في كل مرة. والموافقة التي تمر دائماً على الأشخاص الثلاثة أنفسهم لا تحتاج إلى وكيل.

يفيد الوكيل عندما تصل الطلبات بكلام الناس العادي وتعتمد الخطوة التالية على ما يقولونه.

## كيف تبدأ بأمان

- **اختر مهمة واحدة،** لا قسماً كاملاً.
- **دعه يقرأ قبل أن يكتب.** لا تمنحه صلاحية التعديل إلا بعد أن تثق بإجاباته.
- **أبقِ شخصاً على الخطوات المهمة:** المال والعقود وكل ما لا يستطيع العميل التراجع عنه.
- **اتفقوا على البيانات أولاً.** حدد ما يجوز للذكاء الاصطناعي رؤيته قبل ربط أي شيء.
- **راقب تكلفة التشغيل.** تدفع مقابل الذكاء الاصطناعي بحسب الاستخدام، فالوكيل المشغول يكلف أكثر من الهادئ.

إذا لم تكن متأكداً مما تحتاجه، [فأخبرني عن المهمة](/ar/contact) وسأقول لك إن كانت الأتمتة البسيطة تكفي. ويمكنك الاطلاع على [كيف أبني الأتمتة والوكلاء](/ar/services/automation) أو قراءة [ما الذي يجب أن يؤتمته عملك أولاً](/ar/blog/what-to-automate-first).`,
  },
};
