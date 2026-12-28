import React, { useState } from 'react';
import { Plus, Pin, Trash2, Sparkles } from 'lucide-react';
import type { VisionItem } from '../types';

interface VisionBoardViewProps {
  items: VisionItem[];
  yearWord: string;
  onChangeItems: (items: VisionItem[]) => void;
}

const CARD_COLORS = ['#fef3c7', '#d1fae5', '#e0f2fe', '#ffe4e6', '#ede9fe'];

export const VisionBoardView: React.FC<VisionBoardViewProps> = ({
  items,
  yearWord,
  onChangeItems,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<VisionItem['category']>('career');

  const addVision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onChangeItems([
      {
        id: `v-${Date.now()}`,
        title: title.trim(),
        description: description.trim(),
        category,
        color: CARD_COLORS[items.length % CARD_COLORS.length],
        pinned: false,
      },
      ...items,
    ]);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="page-enter space-y-5">
      <div
        className="rounded-2xl border p-5 text-center"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
      >
        <div className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full mb-2" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
          <Sparkles className="w-3.5 h-3.5" />
          <span>كلمة عام 2027</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{yearWord || 'الاتزان والنمو'}</h2>
        <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
          لوحة الأحلام والرؤية المستقبلية — ما تراه بوضوح، تقترب منه كل يوم
        </p>
      </div>

      <form
        onSubmit={addVision}
        className="rounded-2xl border p-4 grid grid-cols-1 sm:grid-cols-4 gap-2"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="حلم أو رؤية لـ 2027..."
          className="rounded-xl border px-3 py-2 text-sm outline-none"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="وصف مختصر يلهمك..."
          className="rounded-xl border px-3 py-2 text-sm outline-none"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as VisionItem['category'])}
          className="rounded-xl border px-3 py-2 text-sm outline-none"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}
        >
          <option value="career">العمل والإبداع</option>
          <option value="health">الصحة والحيوية</option>
          <option value="travel">السفر والاستكشاف</option>
          <option value="relationships">العلاقات</option>
          <option value="spiritual">الروحانيات</option>
          <option value="finance">المال والوفرة</option>
        </select>
        <button
          type="submit"
          className="rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5 py-2"
          style={{ background: 'var(--accent)' }}
        >
          <Plus className="w-4 h-4" />
          <span>إضافة للوحة</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border p-4 flex flex-col justify-between min-h-[150px] transition hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--border-soft)',
              background: item.color,
              color: '#1e293b',
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold opacity-70">{item.category}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeItems(
                        items.map((v) => (v.id === item.id ? { ...v, pinned: !v.pinned } : v))
                      )
                    }
                    className={item.pinned ? 'opacity-100' : 'opacity-40 hover:opacity-80'}
                  >
                    <Pin className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeItems(items.filter((v) => v.id !== item.id))}
                    className="opacity-40 hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1">{item.title}</h3>
              <p className="text-xs leading-6 opacity-80">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
