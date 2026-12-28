// Blog posts and case studies (read only at build time).
// `draft: true` keeps an article off the live site. To publish one: check the text,
// remove every [bracketed note], set draft to false and give it a date (YYYY-MM-DD).
// Blocks: a string is a paragraph, { h } a heading, { list } a numbered list.
import { existsSync, readFileSync } from 'node:fs'

const t = (en, ar) => ({ en, ar })

const published = [
  {
    section: 'blog', slug: 'seven-questions-before-ai-agent-price', draft: false, date: '2026-12-28',
    title: t('7 questions before you ask the price of an AI agent', '7 أسئلة قبل أن تسأل عن سعر وكيل الذكاء الاصطناعي'),
    summary: t('Answer these and any good software company can give you a real estimate instead of a guess', 'أجب عنها وستحصل على تقدير حقيقي من أي شركة برمجيات جيدة بدل التخمين'),
    body: {
      en: [
        '“How much for an AI agent?” My honest answer is “it depends”. But it depends on only seven things, and you can answer all of them before the first meeting.',
        { h: 'Which one task should it do first?' },
        'Not a department and not “everything”. One task, such as answering the calls that ask about opening hours and bookings. A narrow first task can be priced, built and tested.',
        { h: 'Who does that task today, and how long does it take?' },
        'This is your baseline. Without it nobody can tell you later whether the agent saved anything.',
        { h: 'Where is the information?' },
        'In an ERP, in Excel, in WhatsApp, or in someone’s head? This is often the hardest question. An agent can only work with information it can reach.',
        { h: 'What can it do alone, and what needs approval?' },
        'Reading and drafting are different from sending, paying or deleting. Decide where a person has to say yes.',
        { h: 'Which systems must it connect to?' },
        'Every connection adds work: access, testing and someone to call when it changes.',
        { h: 'What happens when it gets something wrong?' },
        'It will, sometimes. Who notices, how is it undone, and how does the customer reach a human?',
        { h: 'How will you know it worked?' },
        'Pick one number before you build: minutes per task, missed calls, or errors per week.',
        'Seven answers give you a real estimate. “Everything” gives you a guess. Use the questions with any vendor, or with your own team.',
      ],
      ar: [
        '«كم تكلفة وكيل الذكاء الاصطناعي؟» الجواب الصادق: يعتمد. لكنه يعتمد على سبعة أمور فقط، ويمكنك الإجابة عنها كلها قبل أول اجتماع',
        { h: 'ما المهمة الواحدة التي يبدأ بها؟' },
        'ليست إدارة كاملة وليست «كل شيء». مهمة واحدة، مثل الرد على مكالمات مواعيد العمل والحجوزات. المهمة المحددة يمكن تسعيرها وبناؤها واختبارها',
        { h: 'من يقوم بها اليوم، وكم تستغرق؟' },
        'هذه نقطة المقارنة. بدونها لن يعرف أحد لاحقًا إن كان الوكيل وفّر شيئًا',
        { h: 'أين المعلومات؟' },
        'في نظام ERP، أم في Excel، أم في واتساب، أم في رأس أحد الموظفين؟ غالبًا هذا أصعب سؤال، فالوكيل لا يعمل إلا بما يستطيع الوصول إليه',
        { h: 'ما الذي ينفذه وحده، وما الذي يحتاج موافقة؟' },
        'القراءة وكتابة المسودات شيء، والإرسال والدفع والحذف شيء آخر. حدد أين يجب أن يوافق إنسان',
        { h: 'بأي أنظمة يجب أن يرتبط؟' },
        'كل ربط يضيف عملًا: صلاحيات واختبارًا ومسؤولًا تتصل به عند أي تغيير',
        { h: 'ماذا يحدث حين يخطئ؟' },
        'سيخطئ أحيانًا. من يلاحظ، وكيف يُصحح الخطأ، وكيف يصل العميل إلى موظف؟',
        { h: 'كيف ستعرف أنه نجح؟' },
        'اختر رقمًا واحدًا قبل البناء: دقائق كل مهمة، أو المكالمات الفائتة، أو الأخطاء أسبوعيًا',
        'سبع إجابات تعطيك تقديرًا حقيقيًا، و«كل شيء» تعطيك تخمينًا. استخدم الأسئلة مع أي مورّد أو مع فريقك',
      ],
    },
  },
  {
    section: 'blog', slug: 'three-lines-before-you-talk-to-a-software-company', draft: false, date: '2026-12-28',
    title: t('Write three lines before you talk to a software company', 'اكتب ثلاثة أسطر قبل أن تحدّث أي شركة برمجيات'),
    summary: t('No mind reading needed: three short answers can save weeks of back and forth', 'لا حاجة لقراءة الأفكار: ثلاث إجابات قصيرة توفر أسابيع من الأخذ والرد'),
    body: {
      en: [
        'Many software conversations start with “we want a system” and a wish for it to do everything. The team then guesses, you correct the guess, and weeks pass.',
        'You can skip most of that. Before the first call, write three lines:',
        { list: ['The one task that wastes the most time', 'Who does it today, and how', 'What “done” looks like'] },
        { h: 'An example' },
        '“Making quotations wastes the most time. A salesperson copies prices from a spreadsheet into Word and asks a manager over WhatsApp to approve. Done means an approved quotation reaches the customer the same day.”',
        'This is a made-up example, but notice what it gives a software team: a user, a process, the tools in use and a test for success.',
        { h: 'What it does not replace' },
        'Three lines are a start, not a specification. Proper discovery still matters before anyone promises a price and a date.',
      ],
      ar: [
        'تبدأ كثير من محادثات البرمجيات بعبارة «نريد نظامًا» ورغبة في أن يفعل كل شيء. فيخمن الفريق، وتصحح التخمين، وتمر الأسابيع',
        'يمكنك تجاوز معظم ذلك. قبل أول اتصال اكتب ثلاثة أسطر:',
        { list: ['المهمة التي تضيع أكثر الوقت', 'من يقوم بها اليوم، وكيف', 'كيف تبدو النتيجة حين تنجح'] },
        { h: 'مثال' },
        '«إعداد عروض الأسعار يضيع أكثر الوقت. موظف المبيعات ينسخ الأسعار من جدول إلى Word ويطلب موافقة المدير عبر واتساب. النجاح أن يصل العرض المعتمد إلى العميل في اليوم نفسه»',
        'هذا مثال افتراضي، لكن لاحظ ما يعطيه للفريق: مستخدمًا، وإجراءً، وأدوات مستخدمة، ومقياسًا للنجاح',
        { h: 'ما لا يغني عنه' },
        'الأسطر الثلاثة بداية وليست وثيقة متطلبات. دراسة المتطلبات تبقى ضرورية قبل أن يعدك أحد بسعر وموعد',
      ],
    },
  },
  {
    section: 'blog', slug: 'too-many-clicks', draft: false, date: '2026-12-28',
    title: t('One thing we got wrong: too many clicks', 'خطأ وقعنا فيه: نقرات كثيرة'),
    summary: t('What watching people use our CRM changed about how we write requirements', 'ماذا غيّرت مشاهدة المستخدمين في طريقتنا في كتابة المتطلبات'),
    body: {
      en: [
        'We build SEER, a CRM for businesses in Saudi Arabia. Then we watched people use it for their daily work. Everyday tasks took too many steps.',
        'You do not see that in a meeting. You see it when you sit next to someone and watch.',
        { h: 'What we changed' },
        'Now we sit with the users before we write the requirements.',
        { h: 'Try it for one hour' },
        { list: ['Sit next to one person who will use the system', 'Pick the task they repeat most', 'Count every click, from start to finish'] },
        'That number will tell you more than a long feature list.',
      ],
      ar: [
        'نبني SEER، وهو نظام CRM للمنشآت في السعودية. ثم شاهدنا الناس يستخدمونه في عملهم اليومي، فوجدنا المهام المعتادة تحتاج خطوات كثيرة',
        'لا يظهر هذا في الاجتماعات، بل حين تجلس بجانب المستخدم وتراقب',
        { h: 'ما الذي غيّرناه' },
        'صرنا نجلس مع المستخدمين قبل أن نكتب المتطلبات',
        { h: 'جرّبها ساعة واحدة' },
        { list: ['اجلس بجانب شخص سيستخدم النظام', 'اختر المهمة التي يكررها أكثر', 'عدّ كل نقرة من البداية إلى النهاية'] },
        'هذا الرقم سيخبرك أكثر من قائمة طويلة من المزايا',
      ],
    },
  },
]

// Unpublished work lives in drafts.local.json, which git ignores (this repository is public).
const localFile = 'src/content/drafts.local.json'
const local = existsSync(localFile) ? JSON.parse(readFileSync(localFile, 'utf8')) : []
export const articles = [...published, ...local]

export const sections = {
  blog: { title: t('Blog', 'المدونة'), intro: t('AI, ERP and business software in plain language', 'الذكاء الاصطناعي وأنظمة ERP وبرمجيات الأعمال بلغة بسيطة') },
  'case-studies': { title: t('Case studies', 'دراسات حالة'), intro: t('What we built, what went wrong and what we changed', 'ماذا بنينا، وأين أخطأنا، وما الذي غيّرناه') },
}

export const visible = drafts => articles.filter(a => drafts || !a.draft)
