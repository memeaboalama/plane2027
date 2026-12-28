export const MONTHS_AR = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

export const DAYS_AR = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

export const CHAPTER_TITLES_2027 = [
  'فصل البدايات الهادئة',
  'فصل البناء والتركيز',
  'فصل التفتح والنمو',
  'فصل الانطلاق',
  'فصل الإبداع',
  'فصل النضج',
  'فصل الحصاد الأول',
  'فصل التأمل والتوازن',
  'فصل العودة القوية',
  'فصل الإنجاز العميق',
  'فصل الامتنان',
  'فصل الختام المضيء',
];

export function formatDate2027(monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `2027-${m}-${d}`;
}

export function parseDate2027(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function getDaysInMonth2027(monthIndex: number): number {
  return new Date(2027, monthIndex + 1, 0).getDate();
}

export function getFirstDayOfMonth2027(monthIndex: number): number {
  return new Date(2027, monthIndex, 1).getDay();
}

export function addDays2027(dateStr: string, delta: number): string {
  const d = parseDate2027(dateStr);
  d.setDate(d.getDate() + delta);
  // Clamp to 2027
  if (d.getFullYear() < 2027) return '2027-01-01';
  if (d.getFullYear() > 2027) return '2027-12-31';
  return formatDate2027(d.getMonth(), d.getDate());
}

export function getWeekOfYear2027(dateStr: string): number {
  const d = parseDate2027(dateStr);
  const start = new Date(2027, 0, 1);
  const diff = Math.floor((d.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.min(52, Math.floor(diff / 7) + 1);
}

export function getWeekDates2027(dateStr: string): string[] {
  const d = parseDate2027(dateStr);
  const dayOfWeek = d.getDay(); // 0 = Sun
  const start = new Date(d);
  start.setDate(d.getDate() - dayOfWeek);
  const result: string[] = [];
  for (let i = 0; i < 7; i++) {
    const cur = new Date(start);
    cur.setDate(start.getDate() + i);
    if (cur.getFullYear() === 2027) {
      result.push(formatDate2027(cur.getMonth(), cur.getDate()));
    }
  }
  return result;
}

export function formatArabicDate(dateStr: string): {
  dayName: string;
  dayNum: number;
  monthName: string;
  monthIndex: number;
  weekNum: number;
  chapterTitle: string;
} {
  const d = parseDate2027(dateStr);
  const monthIndex = d.getMonth();
  return {
    dayName: DAYS_AR[d.getDay()],
    dayNum: d.getDate(),
    monthName: MONTHS_AR[monthIndex],
    monthIndex,
    weekNum: getWeekOfYear2027(dateStr),
    chapterTitle: CHAPTER_TITLES_2027[monthIndex],
  };
}
