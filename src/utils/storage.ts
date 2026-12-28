import type { DayEntry, PlannerData } from '../types';

const STORAGE_KEY = 'my2027_living_planner_v1';

export function createEmptyDay(date: string): DayEntry {
  return {
    date,
    intention: '',
    mood: 'calm',
    tasks: [],
    appointments: [],
    habits: {},
    waterCups: 0,
    sleepHours: 7.5,
    sleepQuality: 4,
    workout: { done: false, type: '', minutes: 0 },
    meals: { breakfast: '', lunch: '', dinner: '', snacks: '' },
    journal: '',
    gratitude: ['', '', ''],
    dailyWin: '',
    strokes: [],
    stickers: [],
    photos: [],
  };
}

export function getInitialPlannerData(): PlannerData {
  return {
    settings: {
      userName: 'صديقي',
      yearWord: 'الاتزان والنمو',
      theme: 'burgundy',
      font: 'cairo',
      paperTexture: 'dotted',
    },
    habits: [
      { id: 'h1', name: 'قراءة 20 دقيقة', emoji: '📖', color: '#b45309' },
      { id: 'h2', name: 'تأمل وهدوء', emoji: '🧘', color: '#2f6f4e' },
      { id: 'h3', name: 'حركة أو مشي', emoji: '🚶', color: '#0369a1' },
      { id: 'h4', name: 'تدوين اليوميات', emoji: '✍️', color: '#9f1239' },
    ],
    days: {
      '2027-01-01': {
        date: '2027-01-01',
        intention: 'أبدأ عام 2027 بقلب هادئ وخطوات واضحة نحو ما يهمني حقًا.',
        mood: 'inspired',
        tasks: [
          { id: 't1', text: 'تحديد أهم 3 أهداف للربع الأول (12 أسبوعًا)', done: true, priority: 'high', time: '09:30' },
          { id: 't2', text: 'ترتيب مساحة العمل والبدء بعقل صافٍ', done: false, priority: 'medium', time: '11:00' },
          { id: 't3', text: 'قراءة فصل من كتابي الحالي', done: false, priority: 'low', time: '20:30' },
        ],
        appointments: [
          { id: 'a1', time: '10:00', title: 'جلسة تخطيط العام الجديد', location: 'المكتب المنزلي', category: 'creative' },
          { id: 'a2', time: '17:00', title: 'مشي مسائي في الهواء الطلق', location: 'الحديقة', category: 'health' },
        ],
        habits: { h1: true, h2: true, h3: false, h4: true },
        waterCups: 6,
        sleepHours: 8,
        sleepQuality: 5,
        workout: { done: true, type: 'مشي سريع وتمدد', minutes: 35 },
        meals: {
          breakfast: 'شوفان بالتمر والمكسرات + قهوة مختصة',
          lunch: 'سمك مشوي مع سلطة خضراء',
          dinner: 'شوربة عدس دافئة',
          snacks: 'تفاح ولوز',
        },
        journal:
          'اليوم هو الصفحة الأولى من كتاب 2027. لا أريد سباقًا محمومًا، بل أريد حضورًا حقيقيًا في كل يوم أعيشه. هذا الدفتر سيكون رفيقي لتوثيق اللحظات الصغيرة قبل الكبيرة.',
        gratitude: [
          'بداية سنة جديدة بصحة وعافية',
          'هدوء الصباح وفنجان القهوة',
          'وجود أحلام تستحق السعي',
        ],
        dailyWin: 'صممت رؤيتي للربع الأول بوضوح وهدوء.',
        strokes: [],
        stickers: [
          { id: 's1', emoji: '✨', x: 82, y: 18, scale: 1.2, rotation: -10 },
          { id: 's2', emoji: '🌿', x: 16, y: 76, scale: 1.1, rotation: 8 },
        ],
        photos: [],
      },
    },
    goals12Week: [
      {
        id: 'g1',
        cycle: 1,
        title: 'بناء روتين صحي متوازن (نوم + رياضة + ماء)',
        category: 'الصحة والحيوية',
        progress: 25,
        milestones: [
          { week: 1, text: 'تثبيت وقت النوم قبل 11:30 مساءً', done: true },
          { week: 2, text: 'شرب 8 أكواب ماء يوميًا لمدة 5 أيام', done: false },
          { week: 3, text: 'إتمام 3 جلسات رياضة أسبوعيًا', done: false },
          { week: 4, text: 'مراجعة مستوى الطاقة والنوم', done: false },
        ],
      },
      {
        id: 'g2',
        cycle: 1,
        title: 'إطلاق مشروعي الإبداعي الشخصي',
        category: 'العمل والإبداع',
        progress: 15,
        milestones: [
          { week: 1, text: 'كتابة الفكرة والجمهور المستهدف', done: true },
          { week: 2, text: 'تصميم النموذج الأولي', done: false },
          { week: 3, text: 'اختبار الفكرة مع 5 أشخاص', done: false },
        ],
      },
    ],
    visionBoard: [
      {
        id: 'v1',
        title: 'رحلة استكشافية هادئة',
        category: 'travel',
        description: 'زيارة مكان جديد يجمع بين الطبيعة والتاريخ والكتابة.',
        color: '#fef3c7',
        pinned: true,
      },
      {
        id: 'v2',
        title: 'عقل صافٍ وجسد نشيط',
        category: 'health',
        description: 'الاستمتاع بالحركة اليومية والنوم العميق دون إرهاق.',
        color: '#d1fae5',
        pinned: true,
      },
      {
        id: 'v3',
        title: 'أثر إبداعي ملموس',
        category: 'career',
        description: 'إنجاز مشروع أفتخر به يخدم الناس ويمنحني حرية أكبر.',
        color: '#e0f2fe',
        pinned: false,
      },
    ],
  };
}

export function loadPlannerData(): PlannerData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialPlannerData();
    const parsed = JSON.parse(raw) as PlannerData;
    return {
      ...getInitialPlannerData(),
      ...parsed,
    };
  } catch {
    return getInitialPlannerData();
  }
}

export function savePlannerData(data: PlannerData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save planner data:', e);
  }
}

export function exportPlannerJson(data: PlannerData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `MY-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
