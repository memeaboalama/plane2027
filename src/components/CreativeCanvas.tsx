import React, { useRef, useState, useEffect } from 'react';
import { PenTool, Eraser, Undo2, Sparkles, ImagePlus, X } from 'lucide-react';
import type { PhotoMemory, StickerItem, Stroke } from '../types';

interface CreativeCanvasProps {
  strokes: Stroke[];
  stickers: StickerItem[];
  photos: PhotoMemory[];
  onChangeStrokes: (strokes: Stroke[]) => void;
  onChangeStickers: (stickers: StickerItem[]) => void;
  onChangePhotos: (photos: PhotoMemory[]) => void;
}

const PEN_COLORS = ['#2c241e', '#b45309', '#2f6f4e', '#0369a1', '#9f1239', '#7c3aed'];
const STICKER_PALETTE = ['✨', '🌿', '☕', '📖', '🎯', '💛', '🌙', '☀️', '🌸', '🏆', '🎨', '🦋'];

export const CreativeCanvas: React.FC<CreativeCanvasProps> = ({
  strokes,
  stickers,
  photos,
  onChangeStrokes,
  onChangeStickers,
  onChangePhotos,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState(PEN_COLORS[0]);
  const [penWidth] = useState(2.5);
  const [tool, setTool] = useState<'pen' | 'highlighter'>('pen');
  const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
  const [draggingStickerId, setDraggingStickerId] = useState<string | null>(null);
  const [draggingPhotoId, setDraggingPhotoId] = useState<string | null>(null);
  const [showStickers, setShowStickers] = useState(false);

  // Redraw strokes whenever strokes or currentStroke changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const drawStroke = (s: Stroke) => {
      if (s.points.length < 2) return;
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = s.width > 8 ? 0.35 : 1;
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
      ctx.restore();
    };

    strokes.forEach(drawStroke);
    if (currentStroke) drawStroke(currentStroke);
  }, [strokes, currentStroke]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pos = getPointerPos(e);
    setIsDrawing(true);
    setCurrentStroke({
      points: [pos],
      color: penColor,
      width: tool === 'highlighter' ? 14 : penWidth,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentStroke) return;
    const pos = getPointerPos(e);
    setCurrentStroke({
      ...currentStroke,
      points: [...currentStroke.points, pos],
    });
  };

  const handlePointerUp = () => {
    if (!isDrawing || !currentStroke) return;
    setIsDrawing(false);
    if (currentStroke.points.length > 1) {
      onChangeStrokes([...strokes, currentStroke]);
    }
    setCurrentStroke(null);
  };

  const addSticker = (emoji: string) => {
    const newSticker: StickerItem = {
      id: `stk-${Date.now()}`,
      emoji,
      x: 25 + Math.random() * 50,
      y: 25 + Math.random() * 50,
      scale: 1.1,
      rotation: Math.round((Math.random() - 0.5) * 20),
    };
    onChangeStickers([...stickers, newSticker]);
    setShowStickers(false);
  };

  const handleContainerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
    if (draggingStickerId) {
      onChangeStickers(
        stickers.map((s) => (s.id === draggingStickerId ? { ...s, x, y } : s))
      );
    }
    if (draggingPhotoId) {
      onChangePhotos(
        photos.map((p) => (p.id === draggingPhotoId ? { ...p, x, y } : p))
      );
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangePhotos([
          ...photos,
          {
            id: `ph-${Date.now()}`,
            dataUrl: reader.result,
            caption: 'ذكرى من يومي',
            x: 30 + Math.random() * 40,
            y: 35 + Math.random() * 30,
            rotation: Math.round((Math.random() - 0.5) * 16),
          },
        ]);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="rounded-2xl border p-3.5" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 text-sm font-semibold">
          <PenTool className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <span>مساحة تشبهك (رسم، صور، استكرات)</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PEN_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setPenColor(c);
                setTool('pen');
              }}
              className="w-5 h-5 rounded-full border transition-transform"
              style={{
                background: c,
                borderColor: penColor === c && tool === 'pen' ? 'var(--text-primary)' : 'transparent',
                transform: penColor === c && tool === 'pen' ? 'scale(1.2)' : 'scale(1)',
              }}
              title="لون القلم"
            />
          ))}

          <button
            type="button"
            onClick={() => setTool(tool === 'highlighter' ? 'pen' : 'highlighter')}
            className="px-2 py-1 rounded-lg text-xs border"
            style={{
              borderColor: 'var(--border-soft)',
              background: tool === 'highlighter' ? 'var(--accent-soft)' : 'var(--bg-page)',
            }}
            title="قلم تحديد"
          >
            تظليل
          </button>

          <button
            type="button"
            onClick={() => setShowStickers(!showStickers)}
            className="px-2 py-1 rounded-lg text-xs border flex items-center gap-1"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>استكر</span>
          </button>

          <label
            className="px-2 py-1 rounded-lg text-xs border flex items-center gap-1 cursor-pointer"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
          >
            <ImagePlus className="w-3.5 h-3.5" />
            <span>صورة</span>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>

          <button
            type="button"
            onClick={() => onChangeStrokes(strokes.slice(0, -1))}
            disabled={strokes.length === 0}
            className="p-1.5 rounded-lg border disabled:opacity-40"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
            title="تراجع"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeStrokes([])}
            disabled={strokes.length === 0}
            className="p-1.5 rounded-lg border disabled:opacity-40"
            style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
            title="مسح الرسم"
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showStickers && (
        <div
          className="flex flex-wrap gap-2 p-2 mb-2 rounded-xl border"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
        >
          {STICKER_PALETTE.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => addSticker(emoji)}
              className="text-xl hover:scale-125 transition-transform p-1"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      <div
        ref={containerRef}
        onPointerMove={handleContainerPointerMove}
        onPointerUp={() => {
          setDraggingStickerId(null);
          setDraggingPhotoId(null);
        }}
        className="relative w-full h-64 rounded-xl border overflow-hidden select-none touch-none"
        style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
      >
        <canvas
          ref={canvasRef}
          width={600}
          height={240}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="w-full h-full cursor-crosshair"
        />

        {stickers.map((s) => (
          <div
            key={s.id}
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingStickerId(s.id);
            }}
            onDoubleClick={() => onChangeStickers(stickers.filter((item) => item.id !== s.id))}
            title="اسحب للتحريك • نقر مزدوج للحذف"
            className="absolute cursor-grab active:cursor-grabbing select-none text-2xl transition-transform hover:scale-125"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              transform: `translate(-50%, -50%) rotate(${s.rotation}deg) scale(${s.scale})`,
            }}
          >
            {s.emoji}
          </div>
        ))}

        {photos.map((ph) => (
          <div
            key={ph.id}
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingPhotoId(ph.id);
            }}
            className="absolute w-28 p-1.5 rounded-lg bg-white shadow-md border cursor-grab active:cursor-grabbing group"
            style={{
              left: `${ph.x ?? 50}%`,
              top: `${ph.y ?? 50}%`,
              transform: `translate(-50%, -50%) rotate(${ph.rotation ?? 0}deg)`,
              borderColor: 'var(--border-soft)',
            }}
          >
            <div
              className="w-10 h-2.5 mx-auto -mt-3 mb-1 rounded-xs opacity-85"
              style={{ background: '#fde047' }}
            />
            <img src={ph.dataUrl} alt={ph.caption} className="w-full h-20 object-cover rounded-sm pointer-events-none" />
            <div className="flex items-center justify-between gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangePhotos(
                    photos.map((p) => (p.id === ph.id ? { ...p, rotation: (p.rotation ?? 0) - 8 } : p))
                  );
                }}
                className="text-[10px] px-1 rounded bg-black/10"
                title="تدوير يسار"
              >
                ↺
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangePhotos(
                    photos.map((p) => (p.id === ph.id ? { ...p, rotation: (p.rotation ?? 0) + 8 } : p))
                  );
                }}
                className="text-[10px] px-1 rounded bg-black/10"
                title="تدوير يمين"
              >
                ↻
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangePhotos(photos.filter((p) => p.id !== ph.id));
                }}
                className="text-[10px] px-1 rounded bg-rose-500 text-white"
                title="حذف"
              >
                ×
              </button>
            </div>
          </div>
        ))}

        {strokes.length === 0 && stickers.length === 0 && photos.length === 0 && (
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs opacity-50"
            style={{ color: 'var(--text-secondary)' }}
          >
            ارسم بحرية أو أضف استكرات وحرّكها هنا ✨
          </div>
        )}
      </div>

      {photos.length > 0 && (
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {photos.map((ph) => (
            <div
              key={ph.id}
              className="relative group rounded-xl overflow-hidden border p-1"
              style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-page)' }}
            >
              <img src={ph.dataUrl} alt={ph.caption} className="w-full h-24 object-cover rounded-lg" />
              <button
                type="button"
                onClick={() => onChangePhotos(photos.filter((p) => p.id !== ph.id))}
                className="absolute top-2 left-2 p-1 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                title="حذف الصورة"
              >
                <X className="w-3 h-3" />
              </button>
              <input
                type="text"
                value={ph.caption}
                onChange={(e) =>
                  onChangePhotos(
                    photos.map((p) => (p.id === ph.id ? { ...p, caption: e.target.value } : p))
                  )
                }
                className="w-full mt-1 text-xs bg-transparent text-center outline-none"
                style={{ color: 'var(--text-secondary)' }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
