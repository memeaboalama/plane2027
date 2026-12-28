import React from 'react';
import { BarChart3, Droplets, Moon, CheckCircle2, Flame } from 'lucide-react';
import type { DayEntry, HabitDefinition, TwelveWeekGoal } from '../types';

interface AnalyticsViewProps {
  days: Record<string, DayEntry>;
  habits: HabitDefinition[];
  goals: TwelveWeekGoal[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ days, habits, goals }) => {
  const entries = Object.values(days);
  const totalDaysLogged = entries.length;
  const totalTasksDone = entries.reduce(
    (acc, d) => acc + d.tasks.filter((t) => t.done).length,
    0
  );
  const avgWater =
    totalDaysLogged > 0
      ? (entries.reduce((acc, d) => acc + d.waterCups, 0) / totalDaysLogged).toFixed(1)
      : '0';
  const avgSleep =
    totalDaysLogged > 0
      ? (entries.reduce((acc, d) => acc + d.sleepHours, 0) / totalDaysLogged).toFixed(1)
      : '0';

  const moodCounts = entries.reduce<Record<string, number>>((acc, d) => {
    acc[d.mood] = (acc[d.mood] || 0) + 1;
    return acc;
  }, {});

  const moodLabels: Record<string, { label: string; emoji: string; color: string }> = {
    radiant: { label: 'مشرق', emoji: '☀️', color: '#f59e0b' },
    calm: { label: 'هادئ', emoji: '🌿', color: '#10b981' },
    focused: { label: 'مركّز', emoji: '🎯', color: '#3b82f6' },
    grateful: { label: 'ممتن', emoji: '💛', color: '#eab308' },
    inspired: { label: 'ملهم', emoji: '✨', color: '#8b5cf6' },
    tired: { label: 'متعب', emoji: '🌙', color: '#64748b' },
  };

  return (
    <div className="page-enter space-y-5">
      <div
        className="rounded-2xl border p-4 flex items-center gap-3"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
      >
        <BarChart3 className="w-6 h-6" style={{ color: 'var(--accent)' }} />
        <div>
          <h2 className="text-lg font-bold">إحصائيات رحلتك في 2027</h2>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            مرآة بصرية لتقدمك، عاداتك، وتوازنك اليومي
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div
          className="rounded-2xl border p-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
            <Flame className="w-4 h-4 text-amber-600" />
            <span>صفحات مكتوبة</span>
          </div>
          <div className="text-2xl font-bold">{totalDaysLogged} يوم</div>
        </div>

        <div
          className="rounded-2xl border p-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>مهام منجزة</span>
          </div>
          <div className="text-2xl font-bold">{totalTasksDone} مهمة</div>
        </div>

        <div
          className="rounded-2xl border p-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
            <Droplets className="w-4 h-4 text-sky-600" />
            <span>متوسط الماء</span>
          </div>
          <div className="text-2xl font-bold">{avgWater} كوب</div>
        </div>

        <div
          className="rounded-2xl border p-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div className="flex items-center gap-2 text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
            <Moon className="w-4 h-4 text-indigo-500" />
            <span>متوسط النوم</span>
          </div>
          <div className="text-2xl font-bold">{avgSleep} ساعة</div>
        </div>
      </div>

      {/* Mood Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div
          className="rounded-2xl border p-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <h3 className="font-bold text-sm mb-3">خريطة المزاج</h3>
          <div className="space-y-2.5">
            {Object.entries(moodLabels).map(([id, meta]) => {
              const count = moodCounts[id] || 0;
              const pct = totalDaysLogged > 0 ? Math.round((count / totalDaysLogged) * 100) : 0;
              return (
                <div key={id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>
                      {meta.emoji} {meta.label}
                    </span>
                    <span>
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-card)' }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: meta.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Habits & 12-Week Progress */}
        <div
          className="rounded-2xl border p-4 space-y-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div>
            <h3 className="font-bold text-sm mb-3">التزام العادات</h3>
            <div className="space-y-2">
              {habits.map((h) => {
                const doneCount = entries.filter((d) => d.habits[h.id]).length;
                const pct = totalDaysLogged > 0 ? Math.round((doneCount / totalDaysLogged) * 100) : 0;
                return (
                  <div key={h.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>
                        {h.emoji} {h.name}
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-card)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, background: h.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t" style={{ borderColor: 'var(--border-soft)' }}>
            <h3 className="font-bold text-sm mb-2">تقدم أهداف الـ 12 أسبوعًا</h3>
            <div className="space-y-2">
              {goals.map((g) => (
                <div key={g.id} className="flex items-center justify-between text-xs">
                  <span className="truncate flex-1 ml-2">{g.title}</span>
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>
                    {g.progress}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
