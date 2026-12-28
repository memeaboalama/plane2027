import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Plus,
  Check,
  Trash2,
  Droplets,
  Moon,
  Dumbbell,
  Utensils,
  CalendarClock,
  Heart,
  Trophy,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import type { DayEntry, HabitDefinition, MoodType, PaperTexture, TaskPeriod, TaskPriority } from '../types';
import { addDays2027, formatArabicDate } from '../utils/date2027';
import { CreativeCanvas } from './CreativeCanvas';

interface DailyLivingPageProps {
  date: string;
  entry: DayEntry;
  habits: HabitDefinition[];
  paperTexture: PaperTexture;
  onSelectDate: (date: string) => void;
  onUpdateEntry: (updated: DayEntry) => void;
  onAddHabit?: (name: string, emoji?: string) => void;
  onEditHabit?: (id: string, name: string) => void;
  onDeleteHabit?: (id: string) => void;
}

const MOODS: { id: MoodType; label: string; emoji: string }[] = [
  { id: 'radiant', label: 'مشرق', emoji: '☀️' },
  { id: 'calm', label: 'هادئ', emoji: '🌿' },
  { id: 'focused', label: 'مركّز', emoji: '🎯' },
  { id: 'grateful', label: 'ممتن', emoji: '💛' },
  { id: 'inspired', label: 'ملهم', emoji: '✨' },
  { id: 'tired', label: 'متعب', emoji: '🌙' },
];

export const DailyLivingPage: React.FC<DailyLivingPageProps> = ({
  date,
  entry,
  habits,
  paperTexture,
  onSelectDate,
  onUpdateEntry,
  onAddHabit,
  onEditHabit,
  onDeleteHabit,
}) => {
  const [newTaskText, setNewTaskText] = useState('');
  const [newHabitName, setNewHabitName] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('medium');
  const [newTaskPeriod, setNewTaskPeriod] = useState<TaskPeriod>('morning');
  const [dayEndTime, setDayEndTime] = useState('22:30');
  const [newApptTitle, setNewApptTitle] = useState('');
  const [newApptTime, setNewApptTime] = useState('10:00');

  const info = formatArabicDate(date);
  const paperClass = `paper-${paperTexture}`;

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    onUpdateEntry({
      ...entry,
      tasks: [
        ...entry.tasks,
        {
          id: `t-${Date.now()}`,
          text: newTaskText.trim(),
          done: false,
          priority: newTaskPriority,
          period: newTaskPeriod,
        },
      ],
    });
    setNewTaskText('');
  };

  const addAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApptTitle.trim()) return;
    onUpdateEntry({
      ...entry,
      appointments: [
        ...entry.appointments,
        {
          id: `a-${Date.now()}`,
          time: newApptTime,
          title: newApptTitle.trim(),
          category: 'personal' as const,
        },
      ].sort((a, b) => a.time.localeCompare(b.time)),
    });
    setNewApptTitle('');
  };

  const completedTasks = entry.tasks.filter((t) => t.done).length;
  const taskProgress =
    entry.tasks.length > 0 ? Math.round((completedTasks / entry.tasks.length) * 100) : 0;

  const remainingTasks = entry.tasks.filter((t) => !t.done);
  const now = new Date();
  const [endH, endM] = dayEndTime.split(':').map(Number);
  const minsUntilEnd = endH * 60 + endM - (now.getHours() * 60 + now.getMinutes());
  const isNearDayEnd = minsUntilEnd <= 120 && minsUntilEnd >= -60;

  const smartMessage = isNearDayEnd && remainingTasks.length > 0
    ? `⏰ أوشك يومك على الانتهاء (${dayEndTime}).. تبقّت لك مهمة: "${remainingTasks[0].text}". خطوة صغيرة الآن تصنع فرقًا!`
    : taskProgress === 100 && entry.tasks.length > 0
    ? '🌟 ما شاء الله! أنجزت جميع مهامك اليوم — خذ وقتًا للراحة مع عائلتك أو لمن تحب.'
    : '💛 تذكير لطيف: نجاحك الحقيقي يبدأ بابتسامة لعائلتك، وخطوة هادئة نحو هدفك.';

  return (
    <div className="page-enter">
      {/* Striped Book Banner Header */}
      <div
        className="rounded-2xl border p-4 mb-4 flex flex-col gap-3 relative overflow-hidden"
        style={{
          borderColor: 'var(--border-soft)',
          background:
            'repeating-linear-gradient(90deg, var(--bg-card) 0px, var(--bg-card) 18px, var(--bg-page) 18px, var(--bg-page) 36px)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectDate(addDays2027(date, -1))}
              className="p-2 rounded-xl border hover:opacity-80 transition shadow-xs"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
              title="اليوم السابق"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div
              className="rounded-2xl border-2 px-4 py-2 shadow-xs"
              style={{ borderColor: 'var(--accent)', background: 'var(--bg-page)' }}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-2xl font-extrabold" style={{ color: 'var(--accent)' }}>
                  {info.dayName}
                </span>
                <span
                  className="text-[11px] px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  الأسبوع {info.weekNum}
                </span>
              </div>
              <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {info.dayNum} {info.monthName} 2027 • {info.chapterTitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectDate(addDays2027(date, 1))}
              className="p-2 rounded-xl border hover:opacity-80 transition shadow-xs"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
              title="اليوم التالي"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Circular Task Progress Ring */}
          <div
            className="w-16 h-16 rounded-full border-4 flex flex-col items-center justify-center shadow-xs shrink-0 mx-auto sm:mx-0"
            style={{
              borderColor: taskProgress > 0 ? 'var(--accent)' : 'var(--border-soft)',
              background: 'var(--bg-page)',
            }}
            title={`إنجاز المهام: ${completedTasks} من ${entry.tasks.length}`}
          >
            <span className="text-sm font-extrabold" style={{ color: 'var(--accent)' }}>
              {taskProgress}%
            </span>
            <span className="text-[9px]" style={{ color: 'var(--text-secondary)' }}>
              إنجاز
            </span>
          </div>
        </div>

        {/* Daily Intention */}
        <div
          className="flex items-center gap-2 rounded-xl border px-3 py-2"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            type="text"
            value={entry.intention}
            onChange={(e) => onUpdateEntry({ ...entry, intention: e.target.value })}
            placeholder="نية اليوم أو رسالتك لنفسك في هذه الصفحة..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* Smart Encouraging & Day-End Reminder Banner */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs"
          style={{ borderColor: 'var(--accent)', background: 'var(--accent-soft)', color: 'var(--text-primary)' }}
        >
          <span className="font-semibold">{smartMessage}</span>
          <label className="flex items-center gap-1.5 text-[11px] shrink-0">
            <span>نهاية يومي:</span>
            <input
              type="time"
              value={dayEndTime}
              onChange={(e) => setDayEndTime(e.target.value)}
              className="rounded-lg border px-1.5 py-0.5 bg-white text-xs outline-none"
              style={{ borderColor: 'var(--border-soft)' }}
            />
          </label>
        </div>
      </div>

      {/* Open Two-Page Book Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 relative">
        {/* RIGHT/FIRST PAGE IN RTL: Organization & Bio-Rhythm */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-5 ${paperClass}`}
          style={{ borderColor: 'var(--border-soft)' }}
        >
          {/* Mood Selector */}
          <section id="sec-mood">
            <h3 className="font-bold text-sm mb-2">الحالة النفسية اليوم</h3>
            <div className="flex flex-wrap items-center gap-1.5">
              {MOODS.map((m) => {
                const active = entry.mood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onUpdateEntry({ ...entry, mood: m.id })}
                    className="px-2.5 py-1 rounded-xl text-xs border flex items-center gap-1 transition-all"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--border-soft)',
                      background: active ? 'var(--accent-soft)' : 'var(--bg-card)',
                      fontWeight: active ? 700 : 400,
                    }}
                  >
                    <span>{m.emoji}</span>
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tasks */}
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="font-bold text-base flex items-center gap-2">
                <span>المهام والأولويات</span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {completedTasks}/{entry.tasks.length}
                </span>
              </h3>
            </div>

            <form onSubmit={addTask} className="flex gap-1.5 mb-3">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="أضف مهمة..."
                className="flex-1 min-w-0 rounded-xl border px-2.5 py-1.5 text-xs sm:text-sm outline-none"
                style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
              />
              <select
                value={newTaskPeriod}
                onChange={(e) => setNewTaskPeriod(e.target.value as TaskPeriod)}
                className="rounded-xl border px-2 py-1.5 text-xs outline-none"
                style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
              >
                <option value="morning">صباحًا</option>
                <option value="afternoon">ظهرًا</option>
                <option value="evening">مساءً</option>
              </select>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
                className="rounded-xl border px-2 py-1.5 text-xs outline-none"
                style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
              >
                <option value="high">عالية</option>
                <option value="medium">متوسطة</option>
                <option value="low">هادئة</option>
              </select>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl text-white text-sm flex items-center gap-1"
                style={{ background: 'var(--accent)' }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            <div className="space-y-1.5">
              {entry.tasks.length === 0 && (
                <p className="text-xs py-2" style={{ color: 'var(--text-secondary)' }}>
                  لا توجد مهام بعد — أضف أولوية واحدة تصنع فرقًا اليوم.
                </p>
              )}
              {[...entry.tasks]
                .sort((a, b) => {
                  const order = { morning: 0, afternoon: 1, evening: 2 };
                  return (order[a.period ?? 'morning'] ?? 0) - (order[b.period ?? 'morning'] ?? 0);
                })
                .map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition"
                  style={{
                    borderColor: 'var(--border-soft)',
                    background: 'var(--bg-card)',
                    opacity: task.done ? 0.65 : 1,
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateEntry({
                        ...entry,
                        tasks: entry.tasks.map((t) =>
                          t.id === task.id ? { ...t, done: !t.done } : t
                        ),
                      })
                    }
                    className="flex items-center gap-2.5 text-right flex-1"
                  >
                    <span
                      className="w-5 h-5 rounded-md border flex items-center justify-center shrink-0"
                      style={{
                        borderColor: task.done ? 'var(--accent)' : 'var(--text-secondary)',
                        background: task.done ? 'var(--accent)' : 'transparent',
                        color: '#fff',
                      }}
                    >
                      {task.done && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className={`text-sm ${task.done ? 'line-through' : ''}`}>
                      {task.text}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full"
                      style={{ background: 'var(--bg-page)', color: 'var(--text-secondary)' }}
                    >
                      {task.period === 'evening' ? 'مساءً' : task.period === 'afternoon' ? 'ظهرًا' : 'صباحًا'}
                    </span>
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-full"
                      style={{
                        background:
                          task.priority === 'high'
                            ? '#fee2e2'
                            : task.priority === 'medium'
                            ? '#fef3c7'
                            : '#e0f2fe',
                        color:
                          task.priority === 'high'
                            ? '#991b1b'
                            : task.priority === 'medium'
                            ? '#92400e'
                            : '#075985',
                      }}
                    >
                      {task.priority === 'high' ? 'عالية' : task.priority === 'medium' ? 'متوسطة' : 'هادئة'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateEntry({
                          ...entry,
                          tasks: entry.tasks.filter((t) => t.id !== task.id),
                        })
                      }
                      className="text-xs opacity-50 hover:opacity-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Appointments */}
          <section id="sec-appts">
            <h3 className="font-bold text-base flex items-center gap-2 mb-2.5">
              <CalendarClock className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>المواعيد واللقاءات</span>
            </h3>
            <form onSubmit={addAppointment} className="flex gap-2 mb-2.5">
              <input
                type="time"
                value={newApptTime}
                onChange={(e) => setNewApptTime(e.target.value)}
                className="rounded-xl border px-2 py-1.5 text-xs outline-none"
                style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
              />
              <input
                type="text"
                value={newApptTitle}
                onChange={(e) => setNewApptTitle(e.target.value)}
                placeholder="موعد أو جلسة..."
                className="flex-1 rounded-xl border px-3 py-1.5 text-sm outline-none"
                style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl text-white text-sm"
                style={{ background: 'var(--accent)' }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
            <div className="space-y-1.5">
              {entry.appointments.map((appt) => (
                <div
                  key={appt.id}
                  className="flex items-center justify-between rounded-xl border px-3 py-2 text-sm"
                  style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-lg"
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {appt.time}
                    </span>
                    <span>{appt.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateEntry({
                        ...entry,
                        appointments: entry.appointments.filter((a) => a.id !== appt.id),
                      })
                    }
                    className="opacity-50 hover:opacity-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Daily Habits */}
          <section id="sec-habits">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="font-bold text-base">العادات اليومية</h3>
              {onAddHabit && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newHabitName.trim()) return;
                    onAddHabit(newHabitName.trim());
                    setNewHabitName('');
                  }}
                  className="flex gap-1"
                >
                  <input
                    type="text"
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    placeholder="أضف عادة جديدة..."
                    className="w-32 sm:w-40 rounded-xl border px-3 py-1.5 text-xs sm:text-sm outline-none"
                    style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl text-white text-sm flex items-center"
                    style={{ background: 'var(--accent)' }}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {habits.map((h) => {
                const done = !!entry.habits[h.id];
                return (
                  <div
                    key={h.id}
                    className="flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-sm transition"
                    style={{
                      borderColor: done ? h.color : 'var(--border-soft)',
                      background: done ? 'var(--accent-soft)' : 'var(--bg-card)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateEntry({
                          ...entry,
                          habits: { ...entry.habits, [h.id]: !done },
                        })
                      }
                      className="flex items-center gap-2 text-right flex-1 min-w-0"
                    >
                      <span>{h.emoji}</span>
                      <span className="flex-1 truncate">{h.name}</span>
                      {done && <Check className="w-4 h-4 shrink-0" style={{ color: h.color }} />}
                    </button>
                    {onEditHabit && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = prompt('تعديل اسم العادة:', h.name);
                          if (next && next.trim()) onEditHabit(h.id, next.trim());
                        }}
                        className="text-xs opacity-50 hover:opacity-100 px-1"
                        title="تعديل"
                      >
                        ✏️
                      </button>
                    )}
                    {onDeleteHabit && (
                      <button
                        type="button"
                        onClick={() => onDeleteHabit(h.id)}
                        className="opacity-50 hover:opacity-100"
                        title="حذف"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Wellness: Water, Sleep, Workout, Meals */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Water */}
            <div
              id="sec-water"
              className="rounded-xl border p-3"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            >
              <div className="flex items-center justify-between text-sm font-semibold mb-2">
                <span className="flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-sky-600" />
                  الماء
                </span>
                <span>{entry.waterCups} / 8 أكواب</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      onUpdateEntry({
                        ...entry,
                        waterCups: entry.waterCups === idx + 1 ? idx : idx + 1,
                      })
                    }
                    className="w-7 h-7 rounded-lg border text-xs flex items-center justify-center transition"
                    style={{
                      borderColor: idx < entry.waterCups ? '#0284c7' : 'var(--border-soft)',
                      background: idx < entry.waterCups ? '#e0f2fe' : 'var(--bg-page)',
                      color: idx < entry.waterCups ? '#0369a1' : 'var(--text-secondary)',
                    }}
                  >
                    💧
                  </button>
                ))}
              </div>
            </div>

            {/* Sleep */}
            <div
              className="rounded-xl border p-3"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            >
              <div className="flex items-center justify-between text-sm font-semibold mb-2">
                <span className="flex items-center gap-1.5">
                  <Moon className="w-4 h-4 text-indigo-500" />
                  النوم
                </span>
                <span>{entry.sleepHours} ساعة</span>
              </div>
              <input
                type="range"
                min={3}
                max={12}
                step={0.5}
                value={entry.sleepHours}
                onChange={(e) =>
                  onUpdateEntry({ ...entry, sleepHours: parseFloat(e.target.value) })
                }
                className="w-full accent-amber-700"
              />
              <div className="flex items-center justify-between text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                <span>جودة النوم:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => onUpdateEntry({ ...entry, sleepQuality: star })}
                      className={star <= entry.sleepQuality ? 'opacity-100' : 'opacity-30'}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Workout */}
            <div
              className="rounded-xl border p-3 sm:col-span-2"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <Dumbbell className="w-4 h-4 text-emerald-600" />
                  الرياضة والحركة
                </span>
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={entry.workout.done}
                    onChange={(e) =>
                      onUpdateEntry({
                        ...entry,
                        workout: { ...entry.workout, done: e.target.checked },
                      })
                    }
                  />
                  <span>تمت اليوم</span>
                </label>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={entry.workout.type}
                  onChange={(e) =>
                    onUpdateEntry({
                      ...entry,
                      workout: { ...entry.workout, type: e.target.value },
                    })
                  }
                  placeholder="نوع النشاط (مشي، جري، مقاومة...)"
                  className="flex-1 rounded-lg border px-2.5 py-1 text-xs outline-none"
                  style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
                />
                <input
                  type="number"
                  min={0}
                  max={300}
                  value={entry.workout.minutes}
                  onChange={(e) =>
                    onUpdateEntry({
                      ...entry,
                      workout: { ...entry.workout, minutes: Number(e.target.value) },
                    })
                  }
                  className="w-20 rounded-lg border px-2 py-1 text-xs outline-none text-center"
                  style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
                />
                <span className="text-xs self-center" style={{ color: 'var(--text-secondary)' }}>
                  دقيقة
                </span>
              </div>
            </div>

            {/* Meals */}
            <div
              className="rounded-xl border p-3 sm:col-span-2"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            >
              <div className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                <Utensils className="w-4 h-4 text-amber-600" />
                <span>الوجبات والتغذية</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    ['breakfast', 'الإفطار'],
                    ['lunch', 'الغداء'],
                    ['dinner', 'العشاء'],
                    ['snacks', 'سناك / مشروبات'],
                  ] as const
                ).map(([key, label]) => (
                  <input
                    key={key}
                    type="text"
                    value={entry.meals[key]}
                    onChange={(e) =>
                      onUpdateEntry({
                        ...entry,
                        meals: { ...entry.meals, [key]: e.target.value },
                      })
                    }
                    placeholder={label}
                    className="rounded-lg border px-2.5 py-1.5 text-xs outline-none"
                    style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* LEFT/SECOND PAGE IN RTL: Soul, Journal, Gratitude & Creative Canvas */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-5 ${paperClass}`}
          style={{ borderColor: 'var(--border-soft)' }}
        >
          {/* Daily Win */}
          <section
            className="rounded-xl border p-3"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
          >
            <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
              <Trophy className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>أهم إنجاز اليوم</span>
            </div>
            <input
              type="text"
              value={entry.dailyWin}
              onChange={(e) => onUpdateEntry({ ...entry, dailyWin: e.target.value })}
              placeholder="ما الشيء الذي تفخر بإنجازه اليوم؟"
              className="w-full bg-transparent text-sm outline-none"
            />
          </section>

          {/* Journal */}
          <section id="sec-journal">
            <div className="flex items-center gap-2 text-sm font-bold mb-2">
              <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>اليوميات والخواطر</span>
            </div>
            <textarea
              rows={6}
              value={entry.journal}
              onChange={(e) => onUpdateEntry({ ...entry, journal: e.target.value })}
              placeholder="اكتب بحرية عن يومك، مشاعرك، أفكارك، أو أي لحظة تستحق التوثيق..."
              className="w-full rounded-xl border p-3 text-sm leading-7 outline-none resize-y"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            />
          </section>

          {/* Gratitude */}
          <section>
            <div className="flex items-center gap-2 text-sm font-bold mb-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>3 أشياء ممتن لها اليوم</span>
            </div>
            <div className="space-y-1.5">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-xl border px-3 py-1.5"
                  style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
                >
                  <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                    {idx + 1}.
                  </span>
                  <input
                    type="text"
                    value={entry.gratitude[idx]}
                    onChange={(e) => {
                      const next: [string, string, string] = [...entry.gratitude] as [
                        string,
                        string,
                        string
                      ];
                      next[idx] = e.target.value;
                      onUpdateEntry({ ...entry, gratitude: next });
                    }}
                    placeholder="أشكر الله على..."
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Creative Canvas */}
          <CreativeCanvas
            strokes={entry.strokes}
            stickers={entry.stickers}
            photos={entry.photos}
            onChangeStrokes={(strokes) => onUpdateEntry({ ...entry, strokes })}
            onChangeStickers={(stickers) => onUpdateEntry({ ...entry, stickers })}
            onChangePhotos={(photos) => onUpdateEntry({ ...entry, photos })}
          />
        </div>
      </div>

      {/* Bottom Quick Summary Icons */}
      <div className="grid grid-cols-5 gap-2 mt-4">
        {[
          { label: 'الماء', val: `${entry.waterCups}/8`, icon: '💧', target: 'sec-water' },
          { label: 'المزاج', val: MOODS.find((m) => m.id === entry.mood)?.label || '-', icon: MOODS.find((m) => m.id === entry.mood)?.emoji || '🌿', target: 'sec-mood' },
          { label: 'العادات', val: `${Object.values(entry.habits).filter(Boolean).length}/${habits.length}`, icon: '✅', target: 'sec-habits' },
          { label: 'المواعيد', val: `${entry.appointments.length}`, icon: '🔔', target: 'sec-appts' },
          { label: 'الملاحظات', val: entry.journal ? '✓' : '-', icon: '✏️', target: 'sec-journal' },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className="rounded-2xl border px-1 py-2 text-center shadow-xs transition hover:scale-105 cursor-pointer overflow-hidden"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--accent-soft)' }}
          >
            <div className="text-base">{item.icon}</div>
            <div className="text-[10px] font-bold mt-0.5 truncate">{item.label}</div>
            <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
              {item.val}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
