// Every fact on the site lives here, in English and Arabic.
// Edit this file to update the portfolio; the components only lay it out.
const t = (en, ar) => ({ en, ar })

export const links = {
  email: 'maruf@b-it.co',
  linkedin: 'https://www.linkedin.com/in/mezanur-rahman-maruf/',
  github: 'https://github.com/Mezanur007',
  company: 'https://b-it.co/',
}

export const cv = '/Mezanur-Maruf-CV.pdf'

export const ui = {
  name: t('Mezanur Maruf', 'ميزانور معروف'),
  role: t('Co-Founder & CTO at BI Technology, Riyadh', 'الشريك المؤسس والمدير التقني في B-IT، الرياض'),
  headline: t('I explain AI, ERP and business software in plain language', 'أشرح الذكاء الاصطناعي وأنظمة ERP وبرمجيات الأعمال بلغة بسيطة'),
  intro: t(
    'I lead technology and engineering at BI Technology, where we build the software businesses run on every day',
    'أقود التقنية والهندسة في B-IT، حيث نبني البرمجيات التي تعتمد عليها الشركات كل يوم',
  ),
  seeWork: t('See my work', 'شاهد أعمالي'),
  connect: t('Connect', 'تواصل معي'),
  nav: {
    about: t('About', 'نبذة'),
    products: t('Products', 'المنتجات'),
    work: t('Work', 'الأعمال'),
    writing: t('Writing', 'كتاباتي'),
    experience: t('Experience', 'الخبرة'),
    contact: t('Contact', 'تواصل'),
  },
  headings: {
    about: t('About', 'نبذة عني'),
    products: t('What I build', 'ما أبنيه'),
    work: t('Selected work', 'أعمال مختارة'),
    writing: t('Writing', 'كتاباتي'),
    openSource: t('Open source', 'المصادر المفتوحة'),
    experience: t('Experience', 'الخبرة'),
    education: t('Education', 'التعليم'),
    skills: t('Skills', 'المهارات'),
    contact: t('Say hello', 'يسعدني تواصلك'),
  },
  workNote: t('Client work is described without client names', 'أعمال العملاء موصوفة بدون ذكر أسمائهم'),
  visit: t('Visit', 'زيارة الموقع'),
  internal: t('Internal product', 'منتج داخلي'),
  readPost: t('Read on LinkedIn', 'اقرأ على لينكدإن'),
  follow: t('Follow me on LinkedIn', 'تابعني على لينكدإن'),
  contactText: t(
    'Building a product, choosing an ERP or CRM, or wondering whether AI fits your work? Write to me',
    'تبني منتجًا، أو تختار نظام ERP أو CRM، أو تتساءل هل يناسب الذكاء الاصطناعي عملك؟ راسلني',
  ),
  email: t('Email', 'البريد'),
  downloadCv: t('Download CV', 'تحميل السيرة الذاتية'),
  play: t('Play', 'ألعاب'),
  present: t('Present', 'حتى الآن'),
  skip: t('Skip to content', 'انتقل إلى المحتوى'),
  theme: t('Switch light or dark', 'تبديل الوضع الفاتح أو الداكن'),
  otherLang: t('العربية', 'English'),
}

export const about = [
  t(
    'I write about AI and business software in plain language: what works, what fails, and what to ask before you spend money',
    'أكتب عن الذكاء الاصطناعي وبرمجيات الأعمال بلغة بسيطة: ما الذي ينجح، وما الذي يفشل، وما الذي تسأل عنه قبل أن تدفع',
  ),
  t(
    'Most of what I share comes from real projects, including our own products and what we learn while building them',
    'معظم ما أشاركه يأتي من مشاريع حقيقية، ومنها منتجاتنا وما نتعلمه أثناء بنائها',
  ),
  t(
    'Before co-founding BI Technology I worked in operations, technical project management and network security, across Bangladesh and Saudi Arabia',
    'قبل تأسيس B-IT عملت في العمليات وإدارة المشاريع التقنية وأمن الشبكات، في بنغلاديش والسعودية',
  ),
]

// BI Technology's public figures. They are the company's, not one person's.
export const company = {
  label: t('BI Technology since 2025', 'B-IT منذ 2025'),
  figures: [
    { value: '110+', label: t('projects', 'مشروع') },
    { value: '80+', label: t('clients', 'عميل') },
  ],
}

export const products = [
  {
    name: 'BITEX',
    kind: t('ERP', 'نظام ERP'),
    text: t(
      'Connects finance, sales, purchasing, inventory, HR and payroll, with Saudi e-invoicing',
      'يربط المالية والمبيعات والمشتريات والمخزون والموارد البشرية والرواتب، مع الفوترة الإلكترونية السعودية',
    ),
    image: '/img/bitex.webp',
    height: 600,
    url: 'https://bitex-erp.com/',
  },
  {
    name: 'SEER',
    kind: t('CRM', 'نظام CRM'),
    text: t(
      'Follows the customer from the first enquiry to support, with invoices, HR and projects alongside',
      'يتابع العميل من أول استفسار حتى الدعم، ومعه الفواتير والموارد البشرية والمشاريع',
    ),
    image: '/img/seer.webp',
    height: 600,
    url: 'https://seer-sa.com/en',
  },
  {
    name: 'Seller SA',
    kind: t('Café ordering and POS', 'طلبات ونقاط بيع للمقاهي'),
    text: t(
      'A café’s own website and app for orders, loyalty and a cashier screen, run from one dashboard',
      'موقع وتطبيق خاص بالمقهى للطلبات والولاء وشاشة للكاشير، من لوحة تحكم واحدة',
    ),
    image: '/img/seller.webp',
    height: 540,
    url: 'https://seller-sa.com/en',
  },
  {
    name: 'SILA',
    kind: t('Sales lead tracker', 'متابعة العملاء المحتملين'),
    text: t(
      'Arabic and English lead follow-up, accountability, dashboards and reports for a sales team',
      'متابعة العملاء المحتملين بالعربية والإنجليزية، مع المساءلة ولوحات المتابعة والتقارير لفريق المبيعات',
    ),
  },
]

export const work = [
  { field: t('Healthcare', 'الصحة'), title: t('Hospital information system', 'نظام معلومات مستشفيات'), text: t('A SaaS platform for running hospital operations', 'منصة SaaS لإدارة عمليات المستشفى'), stack: 'React · NestJS · PostgreSQL' },
  { field: t('Healthcare', 'الصحة'), title: t('Clinic apps', 'تطبيقات العيادات'), text: t('Backend, web front end and mobile app for a clinic', 'الخادم وواجهة الويب وتطبيق الجوال لعيادة'), stack: 'Web · Mobile' },
  { field: t('Hospitality', 'الضيافة'), title: t('Multi-branch hotel management', 'إدارة فنادق متعددة الفروع'), text: t('One web platform and mobile app for several hotel branches', 'منصة ويب وتطبيق جوال لعدة فروع فندقية'), stack: 'Web · Mobile' },
  { field: t('Education', 'التعليم'), title: t('School management', 'إدارة المدارس'), text: t('Management system for schools, institutes and academies', 'نظام إدارة للمدارس والمعاهد والأكاديميات'), stack: 'PHP' },
  { field: t('Real estate', 'العقار'), title: t('Property website and admin', 'موقع عقاري ولوحة إدارة'), text: t('A bilingual real estate website with its own administration dashboard', 'موقع عقاري بلغتين مع لوحة إدارة خاصة'), stack: 'TypeScript' },
  { field: t('AI', 'الذكاء الاصطناعي'), title: t('Restaurant calling agent', 'وكيل مكالمات للمطاعم'), text: t('Real-time voice agent that handles calls and hands them to staff in a clear form', 'وكيل صوتي فوري يستقبل المكالمات ويسلمها للفريق بشكل واضح'), stack: 'Voice AI · TypeScript' },
]

export const posts = [
  {
    title: t('When the client wants AI agents that do “everything”', 'حين يريد العميل وكلاء ذكاء اصطناعي يفعلون «كل شيء»'),
    text: t('A little humour about requirements, budgets and mind reading', 'شيء من الفكاهة عن المتطلبات والميزانيات وقراءة الأفكار'),
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7541773202520461313/',
  },
  {
    title: t('AI makes building easy. Getting people to use it is the hard part', 'الذكاء الاصطناعي سهّل البناء، والصعب أن يستخدمه الناس'),
    text: t('Four questions to ask before you build', 'أربعة أسئلة قبل أن تبدأ البناء'),
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7525827457074286592/',
  },
  {
    title: t('“How much, and when?” before any scope', '«كم التكلفة ومتى التسليم؟» قبل تحديد النطاق'),
    text: t('Why discovery is insurance for your investment', 'لماذا تعد دراسة المتطلبات تأمينًا لاستثمارك'),
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7514652093497081857/',
  },
]

export const openSource = [
  { name: 'Senior Engineering Board', text: t('A public skill for tough, adversarial engineering reviews', 'مهارة عامة لمراجعات هندسية صارمة وناقدة'), url: 'https://github.com/Mezanur007/codex-senior-engineering-board' },
  { name: 'tldr-pages', text: t('Merged the try-rs command page', 'إضافة صفحة الأمر try-rs وتم دمجها'), url: 'https://github.com/tldr-pages/tldr/pull/22732' },
  { name: 'calling-agent', text: t('The public side of my voice agent work', 'الجزء العام من عملي على الوكيل الصوتي'), url: 'https://github.com/Mezanur007/calling-agent' },
]

// Dates are "YYYY-MM"; the length of each role is worked out from them.
export const experience = [
  {
    from: '2025-03', to: null,
    role: t('Co-Founder & CTO', 'الشريك المؤسس والمدير التقني'),
    org: t('BI Technology', 'B-IT'),
    place: t('Riyadh, Saudi Arabia', 'الرياض، السعودية'),
    text: t('I lead technology strategy, product architecture and the engineering team', 'أقود الاستراتيجية التقنية ومعمارية المنتجات والفريق الهندسي'),
  },
  { from: '2022-11', to: '2025-08', role: t('Operation', 'العمليات'), org: t('Alghanim Industries, Food and Beverage', 'صناعات الغانم، قطاع الأغذية والمشروبات'), place: t('Riyadh, Saudi Arabia', 'الرياض، السعودية') },
  { from: '2022-05', to: '2022-10', role: t('Career break', 'استراحة مهنية'), place: t('Riyadh, Saudi Arabia', 'الرياض، السعودية') },
  { from: '2021-11', to: '2022-04', role: t('Technical Project Manager', 'مدير مشاريع تقنية'), org: t('JoulesLabs', 'JoulesLabs'), place: t('Dhaka, Bangladesh', 'دكا، بنغلاديش') },
  { from: '2021-11', to: '2022-04', role: t('Technical Project Manager', 'مدير مشاريع تقنية'), org: t('Crowdfundly', 'Crowdfundly'), place: t('Dhaka, Bangladesh', 'دكا، بنغلاديش') },
  { from: '2021-09', to: '2021-10', role: t('Customer Service Officer', 'موظف خدمة عملاء'), org: t('bKash Limited', 'bKash'), place: t('Dhaka, Bangladesh', 'دكا، بنغلاديش') },
  { from: '2021-03', to: '2021-08', role: t('Project Manager', 'مدير مشاريع'), org: t('SR Soft', 'SR Soft'), place: t('Dhaka, Bangladesh', 'دكا، بنغلاديش') },
  { from: '2020-03', to: '2021-03', role: t('Network Security Analyst', 'محلل أمن شبكات'), org: t('Backdoor Private Ltd.', 'Backdoor Private Ltd.'), place: t('Dhaka, Bangladesh', 'دكا، بنغلاديش') },
]

export const education = {
  degree: t('BSc, Computer Science', 'بكالوريوس علوم الحاسب'),
  school: t('Bangladesh University of Business & Technology (BUBT)', 'جامعة بنغلاديش للأعمال والتكنولوجيا (BUBT)'),
  years: '2016 – 2020',
}

export const skills = [
  { group: t('Product and architecture', 'المنتج والمعمارية'), items: [t('SaaS', 'SaaS'), t('ERP and CRM', 'ERP و CRM'), t('Software architecture', 'معمارية البرمجيات'), t('AI solutions', 'حلول الذكاء الاصطناعي')] },
  { group: t('Technology', 'التقنيات'), items: ['TypeScript', 'Vue', 'Next.js', 'React Native', 'Laravel', 'Python', 'PostgreSQL', 'Docker'].map(s => t(s, s)) },
  { group: t('Leadership', 'القيادة'), items: [t('Team leadership', 'قيادة الفرق'), t('Project management', 'إدارة المشاريع'), t('Strategic partnerships', 'الشراكات الاستراتيجية'), t('Business development', 'تطوير الأعمال')] },
  { group: t('Security and IT', 'الأمن وتقنية المعلومات'), items: [t('Cybersecurity', 'الأمن السيبراني'), t('Network security', 'أمن الشبكات'), t('IT service management', 'إدارة خدمات تقنية المعلومات')] },
]

// LinkedIn counts both the first and the last month, so this does too.
export function duration({ from, to }, lang, now = new Date()) {
  const [fy, fm] = from.split('-').map(Number)
  const [ty, tm] = to ? to.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const total = (ty - fy) * 12 + (tm - fm) + 1
  const y = Math.floor(total / 12)
  const m = total % 12
  if (lang === 'ar') {
    const years = y === 0 ? '' : y === 1 ? 'سنة' : y === 2 ? 'سنتان' : `${y} ${y < 11 ? 'سنوات' : 'سنة'}`
    const months = m === 0 ? '' : m === 1 ? 'شهر' : m === 2 ? 'شهران' : `${m} ${m < 11 ? 'أشهر' : 'شهرًا'}`
    return [years, months].filter(Boolean).join(' و')
  }
  return [y && `${y} ${y === 1 ? 'yr' : 'yrs'}`, m && `${m} ${m === 1 ? 'mo' : 'mos'}`].filter(Boolean).join(' ')
}

export function period(job, lang) {
  const fmt = ym => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en-GB', { month: 'short', year: 'numeric' })
    .format(new Date(`${ym}-15`))
  return `${fmt(job.from)} – ${job.to ? fmt(job.to) : ui.present[lang]}`
}

// The layers shown in the 3D system stack, top to bottom.
export const stack = [
  { id: 'ui', name: t('Interfaces', 'الواجهات'), text: t('Web apps, mobile apps and dashboards in Arabic and English', 'تطبيقات ويب وجوال ولوحات تحكم بالعربية والإنجليزية'), tech: ['Vue', 'Next.js', 'React Native', 'TypeScript'] },
  { id: 'ai', name: t('AI and agents', 'الذكاء الاصطناعي والوكلاء'), text: t('Voice agents and assistants that do a job inside the workflow, with a person in control', 'وكلاء صوتيون ومساعدات تنجز عملًا داخل سير العمل، والقرار يبقى للإنسان'), tech: ['Voice agents', 'LLM APIs', 'Automation', 'Python'] },
  { id: 'api', name: t('Services and APIs', 'الخدمات وواجهات البرمجة'), text: t('Multi-tenant services, roles and permissions, integrations and Saudi e-invoicing', 'خدمات متعددة المستأجرين وصلاحيات وتكاملات والفوترة الإلكترونية السعودية'), tech: ['Laravel', 'NestJS', 'Frappe', 'ZATCA'] },
  { id: 'data', name: t('Data', 'البيانات'), text: t('Clean data models, tenant isolation, reporting and backups that are tested', 'نماذج بيانات واضحة وعزل بين العملاء وتقارير ونسخ احتياطية مختبرة'), tech: ['PostgreSQL', 'MySQL', 'Reporting', 'Backups'] },
  { id: 'infra', name: t('Infrastructure and security', 'البنية التحتية والأمن'), text: t('Automated deployment, monitoring, access control and network security', 'نشر آلي ومراقبة وتحكم في الوصول وأمن الشبكات'), tech: ['Docker', 'CI/CD', 'Linux', 'Network security'] },
]

export const tech = {
  stackTitle: t('How I build', 'كيف أبني'),
  stackHint: t('Pick a layer', 'اختر طبقة'),
  terminalHint: t('Type a command, or tap one', 'اكتب أمرًا أو اضغط على أحدها'),
  command: t('Search or jump to', 'ابحث أو انتقل'),
  repo: t('Repository', 'المستودع'),
}

// Page titles and descriptions for search engines and link previews.
export const site = 'https://maruf.b-it.co'
export const seo = {
  en: {
    path: '/',
    title: 'Mezanur Rahman Maruf | CTO in Riyadh · AI, ERP and SaaS',
    description: 'Mezanur Maruf is Co-Founder and CTO of BI Technology in Riyadh, building ERP, CRM, SaaS and AI software: BITEX, SEER and Seller SA.',
  },
  ar: {
    path: '/ar',
    title: 'ميزانور معروف | المدير التقني في الرياض · الذكاء الاصطناعي وERP',
    description: 'ميزانور معروف، الشريك المؤسس والمدير التقني في B-IT بالرياض. يبني أنظمة ERP وCRM ومنصات SaaS وحلول الذكاء الاصطناعي: BITEX وSEER وSeller SA',
  },
}

export const sectionNames = { blog: t('Blog', 'المدونة'), 'case-studies': t('Case studies', 'دراسات حالة') }

// Direct answers for visitors, search engines and AI assistants.
export const faqTitle = t('Quick answers', 'إجابات سريعة')
export const faq = [
  {
    q: t('Who is Mezanur Rahman Maruf?', 'من ميزانور معروف؟'),
    a: t('Mezanur Rahman Maruf, also known as Mezanur Maruf, is the Co-Founder and CTO of BI Technology, a software and AI company in Riyadh, Saudi Arabia.', 'ميزانور معروف (Mezanur Rahman Maruf): الشريك المؤسس والمدير التقني في B-IT، شركة برمجيات وذكاء اصطناعي في الرياض بالمملكة العربية السعودية.'),
  },
  {
    q: t('What does Mezanur Maruf build?', 'ما المنتجات التي يعمل عليها ميزانور معروف؟'),
    a: t('BITEX (ERP), SEER (CRM), Seller SA (ordering and point of sale for cafés) and SILA (an internal sales lead tracker), along with AI agents and business software.', 'BITEX (نظام ERP)، وSEER (نظام CRM)، وSeller SA (طلبات ونقاط بيع للمقاهي)، وSILA (أداة داخلية لمتابعة العملاء المحتملين)، إضافة إلى وكلاء الذكاء الاصطناعي وبرمجيات الأعمال.'),
  },
  {
    q: t('What topics does Mezanur Maruf write about?', 'ما المواضيع التي يكتب عنها ميزانور معروف؟'),
    a: t('AI, ERP and business software in plain language: what works, what fails and what to ask before spending money. The articles and case studies are on maruf.b-it.co.', 'الذكاء الاصطناعي وأنظمة ERP وبرمجيات الأعمال بلغة بسيطة: ما ينجح، وما يفشل، وما ينبغي السؤال عنه قبل الدفع. المقالات ودراسات الحالة منشورة على maruf.b-it.co.'),
  },
  {
    q: t('What is Mezanur Maruf’s background?', 'ما خلفية ميزانور معروف؟'),
    a: t('A BSc in Computer Science from Bangladesh University of Business & Technology, then work in network security, project management, technical project management and operations before co-founding BI Technology in 2025.', 'بكالوريوس علوم الحاسوب من جامعة بنغلاديش للأعمال والتكنولوجيا، ثم العمل في أمن الشبكات وإدارة المشاريع والإدارة التقنية للمشاريع والعمليات، قبل المشاركة في تأسيس B-IT عام 2025.'),
  },
  {
    q: t('How can I contact Mezanur Maruf?', 'كيف يمكن التواصل مع ميزانور معروف؟'),
    a: t('By email at maruf@b-it.co, or on LinkedIn at linkedin.com/in/mezanur-rahman-maruf.', 'عبر البريد maruf@b-it.co أو على LinkedIn: linkedin.com/in/mezanur-rahman-maruf'),
  },
]
