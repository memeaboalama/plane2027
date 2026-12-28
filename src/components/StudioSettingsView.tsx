import React from 'react';
import { Palette, Download, Upload, RotateCcw } from 'lucide-react';
import type { FontId, PaperTexture, PlannerData, PlannerSettings, ThemeId } from '../types';
import { exportPlannerJson } from '../utils/storage';

interface StudioSettingsViewProps {
  data: PlannerData;
  onUpdateSettings: (settings: PlannerSettings) => void;
  onImportData: (data: PlannerData) => void;
  onResetData: () => void;
}

const THEMES: { id: ThemeId; label: string; preview: string }[] = [
  { id: 'parchment', label: 'ورق دافئ', preview: '#fdfaf3' },
  { id: 'midnight', label: 'حبر الليل', preview: '#1e293b' },
  { id: 'sage', label: 'حديقة الميرمية', preview: '#eaf0e8' },
  { id: 'rosewood', label: 'خشب الورد', preview: '#f6eaed' },
  { id: 'ocean', label: 'أزرق المحيط', preview: '#e6f0f7' },
  { id: 'burgundy', label: 'الدفتر المخملي (عنابي)', preview: '#7c1d2e' },
];

const FONTS: { id: FontId; label: string }[] = [
  { id: 'cairo', label: 'Cairo (عصري وواضح)' },
  { id: 'amiri', label: 'Amiri (أدبي وكلاسيكي)' },
  { id: 'tajawal', label: 'Tajawal (خفيف وأنيق)' },
];

const TEXTURES: { id: PaperTexture; label: string }[] = [
  { id: 'dotted', label: 'منقط (Bullet Journal)' },
  { id: 'lined', label: 'مسطر (دفتر تقليدي)' },
  { id: 'grid', label: 'شبكي (هندسي)' },
  { id: 'plain', label: 'سادة (ورق نقي)' },
];

export const StudioSettingsView: React.FC<StudioSettingsViewProps> = ({
  data,
  onUpdateSettings,
  onImportData,
  onResetData,
}) => {
  const { settings } = data;

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PlannerData;
        if (parsed && parsed.settings && parsed.days) {
          onImportData(parsed);
          alert('تمت استعادة نسختك الاحتياطية بنجاح!');
        }
      } catch {
        alert('ملف غير صالح.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="page-enter space-y-5">
      <div
        className="rounded-2xl border p-4 flex items-center gap-3"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
      >
        <Palette className="w-6 h-6" style={{ color: 'var(--accent)' }} />
        <div>
          <h2 className="text-lg font-bold">استوديو تخصيص الدفتر والنسخ الاحتياطي</h2>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            صمّم مظهر كتابك بما يناسب ذوقك، واحفظ بياناتك محليًا بأمان تام
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Identity */}
        <div
          className="rounded-2xl border p-4 space-y-3"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <h3 className="font-bold text-sm">هوية الكتاب</h3>
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--text-secondary)' }}>
              اسمك على الغلاف
            </label>
            <input
              type="text"
              value={settings.userName}
              onChange={(e) => onUpdateSettings({ ...settings, userName: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            />
          </div>
          <div>
            <label className="text-xs block mb-1" style={{ color: 'var(--text-secondary)' }}>
              كلمة عام 2027
            </label>
            <input
              type="text"
              value={settings.yearWord}
              onChange={(e) => onUpdateSettings({ ...settings, yearWord: e.target.value })}
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            />
          </div>
        </div>

        {/* Theme */}
        <div
          className="rounded-2xl border p-4 space-y-3"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <h3 className="font-bold text-sm">لوحة الألوان</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: t.id })}
                className="rounded-xl border p-2.5 flex items-center gap-2 text-xs font-semibold"
                style={{
                  borderColor: settings.theme === t.id ? 'var(--accent)' : 'var(--border-soft)',
                  background: settings.theme === t.id ? 'var(--accent-soft)' : 'var(--bg-card)',
                }}
              >
                <span
                  className="w-4 h-4 rounded-full border shrink-0"
                  style={{ background: t.preview, borderColor: 'var(--border-soft)' }}
                />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Font & Paper */}
        <div
          className="rounded-2xl border p-4 space-y-3"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <h3 className="font-bold text-sm">الخط ونوع الورق</h3>
          <div className="space-y-2">
            <label className="text-xs block" style={{ color: 'var(--text-secondary)' }}>
              الخط العربي
            </label>
            <div className="flex flex-wrap gap-2">
              {FONTS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, font: f.id })}
                  className="px-3 py-1.5 rounded-xl border text-xs"
                  style={{
                    borderColor: settings.font === f.id ? 'var(--accent)' : 'var(--border-soft)',
                    background: settings.font === f.id ? 'var(--accent-soft)' : 'var(--bg-card)',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-xs block" style={{ color: 'var(--text-secondary)' }}>
              نمط الصفحات
            </label>
            <div className="flex flex-wrap gap-2">
              {TEXTURES.map((tx) => (
                <button
                  key={tx.id}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, paperTexture: tx.id })}
                  className="px-3 py-1.5 rounded-xl border text-xs"
                  style={{
                    borderColor:
                      settings.paperTexture === tx.id ? 'var(--accent)' : 'var(--border-soft)',
                    background:
                      settings.paperTexture === tx.id ? 'var(--accent-soft)' : 'var(--bg-card)',
                  }}
                >
                  {tx.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Backup & Privacy */}
        <div
          className="rounded-2xl border p-4 space-y-3"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <h3 className="font-bold text-sm">الخصوصية والنسخ الاحتياطي</h3>
          <p className="text-xs leading-6" style={{ color: 'var(--text-secondary)' }}>
            جميع بياناتك محفوظة محليًا على جهازك فقط ولا يتم إرسالها لأي خادم خارجي. يمكنك تصدير نسخة احتياطية بصيغة JSON واستعادتها في أي وقت.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => exportPlannerJson(data)}
              className="px-3 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5"
              style={{ background: 'var(--accent)' }}
            >
              <Download className="w-4 h-4" />
              <span>تصدير نسخة احتياطية</span>
            </button>

            <label
              className="px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            >
              <Upload className="w-4 h-4" />
              <span>استعادة نسخة</span>
              <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
            </label>

            <button
              type="button"
              onClick={() => {
                if (confirm('هل تريد إعادة ضبط الدفتر للبيانات الافتراضية؟')) onResetData();
              }}
              className="px-3 py-2 rounded-xl border text-xs flex items-center gap-1.5 text-rose-600"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة ضبط</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
