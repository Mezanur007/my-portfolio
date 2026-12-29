// The Life gallery. Files live in public/life/: <file>.webp, <file>-s.webp (small) and, for videos, <file>.mp4.
// Only the owner's team, events and journeys: nobody else's face without their permission.
const t = (en, ar) => ({ en, ar })

export const life = {
  title: t('Life', 'لحظات'),
  intro: t('Work, team and the moments in between', 'العمل والفريق وما بينهما من لحظات'),
  more: t('See more', 'شاهد المزيد'),
  close: t('Close', 'إغلاق'),
}

export const gallery = [
  { id: 'events', title: t('Events and talks', 'الفعاليات واللقاءات'), items: [
    { file: 'talk', w: 960, h: 781, text: t('Explaining how to work on a real project', 'أشرح كيف يكون العمل على مشروع حقيقي') },
    { file: 'leap-sign', w: 960, h: 1280, text: t('LEAP, the technology event', 'معرض LEAP التقني') },
    { file: 'robot-football', w: 576, h: 1024, video: true, text: t('Robots playing football at LEAP', 'روبوتات تلعب كرة القدم في LEAP') },
  ] },
  { id: 'meetings', title: t('Team meetings', 'اجتماعات الفريق'), items: [
    { file: 'learning-loop', w: 960, h: 720, text: t('Monthly team growth meeting', 'اجتماع تطوير الفريق الشهري') },
    { file: 'teamwork-room', w: 960, h: 1280, text: t('In the teamwork room', 'في غرفة العمل الجماعي') },
    { file: 'working-session', w: 960, h: 720, text: t('A working session', 'جلسة عمل') },
  ] },
  { id: 'outings', title: t('Team outings', 'طلعات الفريق'), items: [
    { file: 'food-court', w: 960, h: 720, text: t('Dinner with the team', 'عشاء مع الفريق') },
    { file: 'lunch-table', w: 960, h: 720, text: t('Team lunch', 'غداء الفريق') },
    { file: 'lunch-laughs', w: 960, h: 720, text: t('Before the food arrived', 'قبل وصول الطعام') },
  ] },
  { id: 'celebrations', title: t('Celebrations', 'الاحتفالات'), items: [
    { file: 'year-one', w: 576, h: 1018, video: true, text: t('Marking one year of BI Technology', 'احتفالنا بمرور عام على B-IT') },
    { file: 'cake-cutting', w: 576, h: 1024, video: true, text: t('Cutting the cake together', 'نقطع الكيك معًا') },
    { file: 'cake', w: 960, h: 1058, text: t('Cake and candles', 'الكيك والشموع') },
  ] },
  { id: 'journeys', title: t('Journeys', 'الرحلات'), items: [
    { file: 'seafront', w: 960, h: 720, text: t('On the Jeddah seafront', 'على واجهة جدة البحرية') },
    { file: 'red-sea', w: 960, h: 720, text: t('The Red Sea at Jeddah', 'البحر الأحمر في جدة') },
  ] },
]

// six photos shown on the home page
const all = gallery.flatMap(g => g.items)
export const teaser = ['talk', 'food-court', 'learning-loop', 'lunch-table', 'seafront', 'red-sea'].map(f => all.find(i => i.file === f))
