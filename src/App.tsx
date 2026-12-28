import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Target,
  Sparkles,
  BarChart3,
  Palette,
  Bookmark,
  Camera,
} from 'lucide-react';
import type { DayEntry, PlannerData } from './types';
import {
  createEmptyDay,
  getInitialPlannerData,
  loadPlannerData,
  savePlannerData,
} from './utils/storage';
import { DailyLivingPage } from './components/DailyLivingPage';
import { CalendarViews } from './components/CalendarViews';
import { TwelveWeekView } from './components/TwelveWeekView';
import { VisionBoardView } from './components/VisionBoardView';
import { AnalyticsView } from './components/AnalyticsView';
import { StudioSettingsView } from './components/StudioSettingsView';
import { PhotoGalleryView } from './components/PhotoGalleryView';

type TabId = 'today' | 'calendar' | 'goals12' | 'vision' | 'gallery' | 'analytics' | 'studio';

export function App() {
  const [data, setData] = useState<PlannerData>(() => loadPlannerData());
  const [isBookOpen, setIsBookOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [selectedDate, setSelectedDate] = useState<string>('2027-01-01');

  useEffect(() => {
    savePlannerData(data);
  }, [data]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', data.settings.theme);
    document.documentElement.setAttribute('data-font', data.settings.font);
  }, [data.settings.theme, data.settings.font]);

  const currentDayEntry: DayEntry =
    data.days[selectedDate] ?? createEmptyDay(selectedDate);

  const updateDayEntry = (updated: DayEntry) => {
    setData((prev) => ({
      ...prev,
      days: {
        ...prev.days,
        [updated.date]: updated,
      },
    }));
  };

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'today', label: 'صفحة اليوم', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'calendar', label: 'التقويم', icon: <CalendarDays className="w-4 h-4" /> },
    { id: 'goals12', label: '12 أسبوعًا', icon: <Target className="w-4 h-4" /> },
    { id: 'vision', label: 'لوحة الأحلام', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'gallery', label: 'معرض الصور', icon: <Camera className="w-4 h-4" /> },
    { id: 'analytics', label: 'الإحصائيات', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'studio', label: 'تخصيص الكتاب', icon: <Palette className="w-4 h-4" /> },
  ];

  if (!isBookOpen) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{
          background: 'linear-gradient(135deg, var(--bg-desk) 0%, var(--accent-soft) 50%, var(--bg-desk) 100%)',
        }}
      >
        <div className="relative flex flex-col items-center">
          <div
            className="w-72 sm:w-80 h-96 rounded-3xl shadow-2xl border relative overflow-hidden flex flex-col items-center justify-center p-6"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border-soft)' }}
          >
            {/* Burgundy Spine on Right */}
            <div
              className="absolute inset-y-0 right-0 w-10 flex flex-col items-center justify-around py-4"
              style={{ background: 'var(--accent)' }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-2.5 rounded-full -mr-4 border"
                  style={{
                    background: 'linear-gradient(135deg, #fde68a 0%, #d97706 60%, #92400e 100%)',
                    borderColor: '#78350f',
                  }}
                />
              ))}
            </div>

            <div className="pr-6 text-center">
              <div className="text-6xl font-extrabold leading-none" style={{ color: 'var(--accent)' }}>
                20
                <br />
                27
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBookOpen(true)}
            className="mt-6 px-8 py-2.5 rounded-full text-sm font-bold shadow-lg transition hover:scale-105 cursor-pointer"
            style={{ background: 'var(--bg-page)', color: 'var(--accent)', border: '2px solid var(--accent)' }}
          >
            افتح المخطط
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-4 px-2 sm:px-5 lg:px-8">
      <div className="max-w-7xl mx-auto relative">
        {/* Gold Spiral Rings */}
        <div className="flex justify-around px-8 sm:px-16 -mb-3 relative z-20 pointer-events-none">
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className="w-3 sm:w-3.5 h-7 rounded-full border-2 shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #fde68a 0%, #d97706 50%, #92400e 100%)',
                borderColor: '#78350f',
              }}
            />
          ))}
        </div>

        <div className="book-shell rounded-3xl overflow-hidden relative flex">
          {/* Labeled Side Tabs (Desktop/Tablet) */}
          <div className="hidden md:flex flex-col gap-2 py-8 px-1.5 border-l" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}>
            {navItems.map((item, idx) => {
              const tabColors = ['#7c1d2e', '#fef08a', '#fed7aa', '#bfdbfe', '#fbcfe8', '#ddd6fe', '#e2e8f0'];
              const isDarkTab = idx === 0;
              const active = activeTab === item.id;
              if (!isBookOpen) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{
          background: 'linear-gradient(135deg, var(--bg-desk) 0%, var(--accent-soft) 50%, var(--bg-desk) 100%)',
        }}
      >
        <div className="relative flex flex-col items-center">
          <div
            className="w-72 sm:w-80 h-96 rounded-3xl shadow-2xl border relative overflow-hidden flex flex-col items-center justify-center p-6"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border-soft)' }}
          >
            {/* Burgundy Spine on Right */}
            <div
              className="absolute inset-y-0 right-0 w-10 flex flex-col items-center justify-around py-4"
              style={{ background: 'var(--accent)' }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-2.5 rounded-full -mr-4 border"
                  style={{
                    background: 'linear-gradient(135deg, #fde68a 0%, #d97706 60%, #92400e 100%)',
                    borderColor: '#78350f',
                  }}
                />
              ))}
            </div>

            <div className="pr-6 text-center">
              <div className="text-6xl font-extrabold leading-none" style={{ color: 'var(--accent)' }}>
                20
                <br />
                27
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBookOpen(true)}
            className="mt-6 px-8 py-2.5 rounded-full text-sm font-bold shadow-lg transition hover:scale-105 cursor-pointer"
            style={{ background: 'var(--bg-page)', color: 'var(--accent)', border: '2px solid var(--accent)' }}
          >
            افتح المخطط
          </button>
        </div>
      </div>
    );
  }

  return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  title={item.label}
                  className="px-2 py-2.5 rounded-r-xl flex flex-col items-center justify-center gap-1 transition-all shadow-xs text-[10px] font-bold w-16 text-center leading-tight"
                  style={{
                    background: tabColors[idx % tabColors.length],
                    color: isDarkTab ? '#ffffff' : '#2d141c',
                    transform: active ? 'translateX(-4px) scale(1.05)' : 'none',
                    opacity: active ? 1 : 0.82,
                    border: active ? '2px solid var(--accent)' : '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 min-w-0">
        {/* Top Book Spine / Ribbon Header */}
        <header
          className="border-b px-4 sm:px-6 py-3.5 pt-5 flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm"
              style={{ background: 'var(--accent)' }}
            >
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
                MY 2027
              </h1>
              <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                كتابي
              </p>
            </div>
          </div>

          <div className="text-xs font-semibold px-3 py-1.5 rounded-xl" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            ✨ 2027 — كل يوم صفحة من حياتك
          </div>
        </header>

        {/* Main Book Content */}
        <main className="p-3 sm:p-5 lg:p-6 pb-24 md:pb-6">
          {activeTab === 'today' && (
            <DailyLivingPage
              date={selectedDate}
              entry={currentDayEntry}
              habits={data.habits}
              paperTexture={data.settings.paperTexture}
              onSelectDate={setSelectedDate}
              onUpdateEntry={updateDayEntry}
              onAddHabit={(name, emoji) =>
                setData((prev) => ({
                  ...prev,
                  habits: [
                    ...prev.habits,
                    { id: `h-${Date.now()}`, name, emoji: emoji || '✨', color: '#7c1d2e' },
                  ],
                }))
              }
              onEditHabit={(id, name) =>
                setData((prev) => ({
                  ...prev,
                  habits: prev.habits.map((h) => (h.id === id ? { ...h, name } : h)),
                }))
              }
              onDeleteHabit={(id) =>
                setData((prev) => ({
                  ...prev,
                  habits: prev.habits.filter((h) => h.id !== id),
                }))
              }
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarViews
              selectedDate={selectedDate}
              days={data.days}
              onSelectDay={(d) => {
                setSelectedDate(d);
                setActiveTab('today');
              }}
            />
          )}

          {activeTab === 'goals12' && (
            <TwelveWeekView
              goals={data.goals12Week}
              onChangeGoals={(goals12Week) => setData((prev) => ({ ...prev, goals12Week }))}
            />
          )}

          {activeTab === 'vision' && (
            <VisionBoardView
              items={data.visionBoard}
              yearWord={data.settings.yearWord}
              onChangeItems={(visionBoard) => setData((prev) => ({ ...prev, visionBoard }))}
            />
          )}

          {activeTab === 'gallery' && (
            <PhotoGalleryView
              days={data.days}
              onOpenDay={(d) => {
                setSelectedDate(d);
                setActiveTab('today');
              }}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView
              days={data.days}
              habits={data.habits}
              goals={data.goals12Week}
            />
          )}

          {activeTab === 'studio' && (
            <StudioSettingsView
              data={data}
              onUpdateSettings={(settings) => setData((prev) => ({ ...prev, settings }))}
              onImportData={(imported) => setData(imported)}
              onResetData={() => setData(getInitialPlannerData())}
            />
          )}
        </main>
          </div>
        </div>
      </div>

      {/* Fixed Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t px-2 py-1.5 flex items-center gap-1.5 overflow-x-auto shadow-lg"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
      >
        {navItems.map((item) => {
          const active = activeTab === item.id;
          if (!isBookOpen) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{
          background: 'linear-gradient(135deg, var(--bg-desk) 0%, var(--accent-soft) 50%, var(--bg-desk) 100%)',
        }}
      >
        <div className="relative flex flex-col items-center">
          <div
            className="w-72 sm:w-80 h-96 rounded-3xl shadow-2xl border relative overflow-hidden flex flex-col items-center justify-center p-6"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border-soft)' }}
          >
            {/* Burgundy Spine on Right */}
            <div
              className="absolute inset-y-0 right-0 w-10 flex flex-col items-center justify-around py-4"
              style={{ background: 'var(--accent)' }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-2.5 rounded-full -mr-4 border"
                  style={{
                    background: 'linear-gradient(135deg, #fde68a 0%, #d97706 60%, #92400e 100%)',
                    borderColor: '#78350f',
                  }}
                />
              ))}
            </div>

            <div className="pr-6 text-center">
              <div className="text-6xl font-extrabold leading-none" style={{ color: 'var(--accent)' }}>
                20
                <br />
                27
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBookOpen(true)}
            className="mt-6 px-8 py-2.5 rounded-full text-sm font-bold shadow-lg transition hover:scale-105 cursor-pointer"
            style={{ background: 'var(--bg-page)', color: 'var(--accent)', border: '2px solid var(--accent)' }}
          >
            افتح المخطط
          </button>
        </div>
      </div>
    );
  }

  return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-semibold transition shrink-0 whitespace-nowrap"
              style={{
                color: active ? 'var(--accent)' : 'var(--text-secondary)',
                background: active ? 'var(--accent-soft)' : 'transparent',
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
