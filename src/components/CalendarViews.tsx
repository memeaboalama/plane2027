import React, { useState } from 'react';
import type { DayEntry } from '../types';
import {
  CHAPTER_TITLES_2027,
  DAYS_AR,
  formatDate2027,
  getDaysInMonth2027,
  getFirstDayOfMonth2027,
  getWeekDates2027,
  MONTHS_AR,
  parseDate2027,
} from '../utils/date2027';

interface CalendarViewsProps {
  selectedDate: string;
  days: Record<string, DayEntry>;
  onSelectDay: (date: string) => void;
}

const MOOD_EMOJI: Record<string, string> = {
  radiant: '☀️',
  calm: '🌿',
  focused: '🎯',
  grateful: '💛',
  inspired: '✨',
  tired: '🌙',
};

export const CalendarViews: React.FC<CalendarViewsProps> = ({
  selectedDate,
  days,
  onSelectDay,
}) => {
  const [mode, setMode] = useState<'week' | 'month' | 'year'>('month');
  const currentMonth = parseDate2027(selectedDate).getMonth();
  const [viewMonth, setViewMonth] = useState(currentMonth);

  const weekDates = getWeekDates2027(selectedDate);

  return (
    <div className="page-enter space-y-4">
      {/* Sub-navigation */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
      >
        <div>
          <h2 className="text-lg font-bold">تقويم 2027 التفاعلي</h2>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            انقر على أي يوم لفتح صفحته الحية مباشرة
          </p>
        </div>

        <div className="flex gap-1.5">
          {(
            [
              ['week', 'الأسبوعي (مرحلة)'],
              ['month', 'الشهري (فصل)'],
              ['year', 'السنوي (قصة 2027)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition"
              style={{
                borderColor: mode === id ? 'var(--accent)' : 'var(--border-soft)',
                background: mode === id ? 'var(--accent)' : 'var(--bg-page)',
                color: mode === id ? '#fff' : 'var(--text-primary)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* WEEKLY VIEW */}
      {mode === 'week' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {weekDates.map((dStr) => {
            const entry = days[dStr];
            const dObj = parseDate2027(dStr);
            const isSelected = dStr === selectedDate;
            const doneTasks = entry?.tasks.filter((t) => t.done).length ?? 0;
            const totalTasks = entry?.tasks.length ?? 0;

            return (
              <button
                key={dStr}
                type="button"
                onClick={() => onSelectDay(dStr)}
                className="rounded-2xl border p-3 text-right flex flex-col justify-between min-h-[160px] transition hover:scale-[1.02]"
                style={{
                  borderColor: isSelected ? 'var(--accent)' : 'var(--border-soft)',
                  background: isSelected ? 'var(--accent-soft)' : 'var(--bg-page)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                      {DAYS_AR[dObj.getDay()]}
                    </span>
                    {entry && <span>{MOOD_EMOJI[entry.mood]}</span>}
                  </div>
                  <div className="text-xl font-bold mb-2">
                    {dObj.getDate()} {MONTHS_AR[dObj.getMonth()]}
                  </div>
                  {entry?.intention && (
                    <p className="text-xs line-clamp-3 opacity-80">{entry.intention}</p>
                  )}
                </div>

                <div className="pt-2 border-t text-[11px] flex items-center justify-between" style={{ borderColor: 'var(--border-soft)', color: 'var(--text-secondary)' }}>
                  <span>المهام: {doneTasks}/{totalTasks}</span>
                  <span>💧 {entry?.waterCups ?? 0}</span>
                </div>
              </button>
            );
          })}
          </div>

          {/* Weekly Summary */}
          {(() => {
            const weekEntries = weekDates.map((d) => days[d]).filter(Boolean);
            const wTasksDone = weekEntries.reduce((a, e) => a + e.tasks.filter((t) => t.done).length, 0);
            const wWater = weekEntries.length ? (weekEntries.reduce((a, e) => a + e.waterCups, 0) / weekEntries.length).toFixed(1) : '0';
            const wSleep = weekEntries.length ? (weekEntries.reduce((a, e) => a + e.sleepHours, 0) / weekEntries.length).toFixed(1) : '0';
            return (
              <div className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}>
                <div>
                  <h4 className="font-bold text-sm">ملخص نهاية الأسبوع</h4>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    أيام مدونة: {weekEntries.length} من 7
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-semibold">
                  <span>✅ مهام منجزة: {wTasksDone}</span>
                  <span>💧 متوسط الماء: {wWater} كوب</span>
                  <span>🌙 متوسط النوم: {wSleep} ساعة</span>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* MONTHLY VIEW */}
      {mode === 'month' && (
        <div
          className="rounded-2xl border p-4"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-lg font-bold">
                {MONTHS_AR[viewMonth]} 2027
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {CHAPTER_TITLES_2027[viewMonth]}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {MONTHS_AR.map((m, idx) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMonth(idx)}
                  className="px-2 py-1 rounded-lg text-xs border"
                  style={{
                    borderColor: viewMonth === idx ? 'var(--accent)' : 'var(--border-soft)',
                    background: viewMonth === idx ? 'var(--accent-soft)' : 'var(--bg-card)',
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>
            {DAYS_AR.map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: getFirstDayOfMonth2027(viewMonth) }).map((_, i) => (
              <div key={`empty-${i}`} className="h-20 rounded-xl opacity-30" />
            ))}
            {Array.from({ length: getDaysInMonth2027(viewMonth) }).map((_, idx) => {
              const dayNum = idx + 1;
              const dStr = formatDate2027(viewMonth, dayNum);
              const entry = days[dStr];
              const isSelected = dStr === selectedDate;
              return (
                <button
                  key={dStr}
                  type="button"
                  onClick={() => onSelectDay(dStr)}
                  className="h-20 rounded-xl border p-1.5 text-right flex flex-col justify-between transition hover:border-amber-600"
                  style={{
                    borderColor: isSelected ? 'var(--accent)' : 'var(--border-soft)',
                    background: isSelected ? 'var(--accent-soft)' : 'var(--bg-card)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{dayNum}</span>
                    {entry && <span className="text-xs">{MOOD_EMOJI[entry.mood]}</span>}
                  </div>
                  {entry && (
                    <div className="text-[10px] truncate opacity-75">
                      {entry.tasks.length > 0 ? `${entry.tasks.filter((t) => t.done).length}/${entry.tasks.length} مهام` : entry.journal ? '✍️ مدون' : ''}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* YEARLY VIEW */}
      {mode === 'year' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MONTHS_AR.map((mName, mIdx) => {
            const totalDays = getDaysInMonth2027(mIdx);
            const firstDay = getFirstDayOfMonth2027(mIdx);
            return (
              <div
                key={mName}
                className="rounded-2xl border p-3.5"
                style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm">{mName}</span>
                  <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    {CHAPTER_TITLES_2027[mIdx]}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`e-${i}`} />
                  ))}
                  {Array.from({ length: totalDays }).map((_, idx) => {
                    const dStr = formatDate2027(mIdx, idx + 1);
                    const hasEntry = !!days[dStr];
                    const isSel = dStr === selectedDate;
                    return (
                      <button
                        key={dStr}
                        type="button"
                        onClick={() => onSelectDay(dStr)}
                        className="aspect-square rounded-md flex items-center justify-center transition hover:scale-110"
                        style={{
                          background: isSel
                            ? 'var(--accent)'
                            : hasEntry
                            ? 'var(--accent-soft)'
                            : 'var(--bg-card)',
                          color: isSel ? '#fff' : 'var(--text-primary)',
                        }}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
