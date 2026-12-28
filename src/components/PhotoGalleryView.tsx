import React, { useState } from 'react';
import { Camera, Calendar, ExternalLink } from 'lucide-react';
import type { DayEntry } from '../types';
import { formatArabicDate, MONTHS_AR } from '../utils/date2027';

interface PhotoGalleryViewProps {
  days: Record<string, DayEntry>;
  onOpenDay: (date: string) => void;
}

export const PhotoGalleryView: React.FC<PhotoGalleryViewProps> = ({ days, onOpenDay }) => {
  const [filterMonth, setFilterMonth] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');

  const allPhotos = Object.values(days)
    .flatMap((day) =>
      day.photos.map((photo) => ({
        ...photo,
        date: day.date,
      }))
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const filteredPhotos = allPhotos.filter((item) => {
    if (filterDate && item.date !== filterDate) return false;
    if (filterMonth !== 'all') {
      const monthPart = item.date.split('-')[1];
      if (monthPart !== filterMonth) return false;
    }
    return true;
  });

  return (
    <div className="page-enter space-y-5">
      <div
        className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
      >
        <div className="flex items-center gap-3">
          <Camera className="w-6 h-6" style={{ color: 'var(--accent)' }} />
          <div>
            <h2 className="text-lg font-bold">معرض الذكريات والصور</h2>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              جميع صورك الملتقطة في صفحات 2027، مرتبة كبطاقات ذكريات بشريط لاصق
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filterMonth}
            onChange={(e) => {
              setFilterMonth(e.target.value);
              setFilterDate('');
            }}
            className="rounded-xl border px-3 py-1.5 text-xs outline-none"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
          >
            <option value="all">كل الشهور</option>
            {MONTHS_AR.map((m, idx) => (
              <option key={m} value={String(idx + 1).padStart(2, '0')}>
                {m}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}>
            <Calendar className="w-3.5 h-3.5 opacity-60" />
            <input
              type="date"
              min="2027-01-01"
              max="2027-12-31"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="bg-transparent outline-none text-xs"
            />
          </div>

          {(filterMonth !== 'all' || filterDate) && (
            <button
              type="button"
              onClick={() => {
                setFilterMonth('all');
                setFilterDate('');
              }}
              className="text-xs px-2.5 py-1.5 rounded-xl border"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
            >
              عرض الكل
            </button>
          )}
        </div>
      </div>

      {filteredPhotos.length === 0 ? (
        <div
          className="rounded-2xl border p-10 text-center space-y-2"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          <p className="text-sm font-semibold">لا توجد صور مطابقة للفلتر حاليًا 📸</p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            يمكنك إضافة صور ذكرياتك من داخل "صفحة اليوم ← المرسم الحر والملصقات ← صورة".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {filteredPhotos.map((item) => {
            const info = formatArabicDate(item.date);
            return (
              <div
                key={item.id}
                className="relative rounded-2xl border p-3 shadow-sm transition hover:-translate-y-1"
                style={{
                  borderColor: 'var(--border-soft)',
                  background: '#ffffff',
                  color: '#2d141c',
                }}
              >
                {/* Washi Tape */}
                <div
                  className="w-20 h-4 mx-auto -mt-5 mb-2 rounded-sm opacity-85 shadow-xs"
                  style={{
                    background: 'repeating-linear-gradient(45deg, #fde047, #fde047 6px, #fef08a 6px, #fef08a 12px)',
                    transform: 'rotate(-2deg)',
                  }}
                />

                <img
                  src={item.dataUrl}
                  alt={item.caption}
                  className="w-full h-48 object-cover rounded-xl mb-3"
                />

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-sm">{item.caption || 'ذكرى جميلة'}</p>
                    <p className="text-[11px] opacity-70">
                      {info.dayName}، {info.dayNum} {info.monthName} 2027
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDay(item.date)}
                    className="px-2.5 py-1 rounded-xl text-[11px] text-white flex items-center gap-1 shrink-0"
                    style={{ background: 'var(--accent)' }}
                  >
                    <span>افتح اليوم</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
