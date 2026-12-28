import React, { useState } from 'react';
import { Plus, Check, Trash2, Target } from 'lucide-react';
import type { TwelveWeekGoal } from '../types';

interface TwelveWeekViewProps {
  goals: TwelveWeekGoal[];
  onChangeGoals: (goals: TwelveWeekGoal[]) => void;
}

const CYCLES = [
  { id: 1 as const, label: 'الدورة 1 (الأسابيع 1 - 12)', subtitle: 'يناير - مارس 2027' },
  { id: 2 as const, label: 'الدورة 2 (الأسابيع 13 - 24)', subtitle: 'أبريل - يونيو 2027' },
  { id: 3 as const, label: 'الدورة 3 (الأسابيع 25 - 36)', subtitle: 'يوليو - سبتمبر 2027' },
  { id: 4 as const, label: 'الدورة 4 (الأسابيع 37 - 48)', subtitle: 'أكتوبر - ديسمبر 2027' },
];

export const TwelveWeekView: React.FC<TwelveWeekViewProps> = ({ goals, onChangeGoals }) => {
  const [activeCycle, setActiveCycle] = useState<1 | 2 | 3 | 4>(1);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('النمو الشخصي');

  const cycleGoals = goals.filter((g) => g.cycle === activeCycle);

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onChangeGoals([
      ...goals,
      {
        id: `g-${Date.now()}`,
        cycle: activeCycle,
        title: newTitle.trim(),
        category: newCategory,
        progress: 0,
        milestones: [
          { week: 1, text: 'الخطوة الأولى في الأسبوع الأول', done: false },
          { week: 4, text: 'مراجعة منتصف المرحلة', done: false },
        ],
      },
    ]);
    setNewTitle('');
  };

  return (
    <div className="page-enter space-y-4">
      <div
        className="rounded-2xl border p-4"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Target className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <h2 className="text-lg font-bold">نظام الـ 12 أسبوعًا لتحقيق الأهداف</h2>
        </div>
        <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
          قسّم عام 2027 إلى 4 دورات مركّزة؛ كل دورة 12 أسبوعًا تمنحك وضوحًا وزخمًا حقيقيًا.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {CYCLES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCycle(c.id)}
              className="rounded-xl border p-2.5 text-right transition"
              style={{
                borderColor: activeCycle === c.id ? 'var(--accent)' : 'var(--border-soft)',
                background: activeCycle === c.id ? 'var(--accent-soft)' : 'var(--bg-page)',
              }}
            >
              <div className="text-xs font-bold">{c.label}</div>
              <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                {c.subtitle}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Add Goal */}
      <form
        onSubmit={addGoal}
        className="flex flex-wrap gap-2 rounded-2xl border p-3"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="أضف هدفًا جديدًا لهذه الدورة (12 أسبوعًا)..."
          className="flex-1 min-w-[200px] rounded-xl border px-3 py-2 text-sm outline-none"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
        />
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="المجال"
          className="w-36 rounded-xl border px-3 py-2 text-sm outline-none"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl text-white text-sm flex items-center gap-1.5"
          style={{ background: 'var(--accent)' }}
        >
          <Plus className="w-4 h-4" />
          <span>إضافة هدف</span>
        </button>
      </form>

      {/* Goals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cycleGoals.length === 0 && (
          <p className="text-sm p-4" style={{ color: 'var(--text-secondary)' }}>
            لا توجد أهداف في هذه الدورة بعد. ابدأ بإضافة هدف واحد ملهم!
          </p>
        )}
        {cycleGoals.map((goal) => (
          <div
            key={goal.id}
            className="rounded-2xl border p-4 space-y-3"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className="text-[11px] px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {goal.category}
                </span>
                <h3 className="font-bold text-base mt-1">{goal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => onChangeGoals(goals.filter((g) => g.id !== goal.id))}
                className="opacity-50 hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>نسبة الإنجاز</span>
                <span className="font-bold">{goal.progress}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={goal.progress}
                onChange={(e) =>
                  onChangeGoals(
                    goals.map((g) =>
                      g.id === goal.id ? { ...g, progress: Number(e.target.value) } : g
                    )
                  )
                }
                className="w-full accent-amber-700"
              />
            </div>

            <div className="space-y-1.5">
              {goal.milestones.map((m, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    onChangeGoals(
                      goals.map((g) =>
                        g.id === goal.id
                          ? {
                              ...g,
                              milestones: g.milestones.map((ms, i) =>
                                i === idx ? { ...ms, done: !ms.done } : ms
                              ),
                            }
                          : g
                      )
                    )
                  }
                  className="w-full flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs text-right"
                  style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
                >
                  <span
                    className="w-4 h-4 rounded border flex items-center justify-center shrink-0"
                    style={{
                      borderColor: m.done ? 'var(--accent)' : 'var(--text-secondary)',
                      background: m.done ? 'var(--accent)' : 'transparent',
                      color: '#fff',
                    }}
                  >
                    {m.done && <Check className="w-3 h-3" />}
                  </span>
                  <span className="font-bold opacity-70">أسبوع {m.week}:</span>
                  <span className={m.done ? 'line-through opacity-60' : ''}>{m.text}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
