'use client';
import { stickers } from '@/data/stickers';
import { motion } from 'framer-motion';

export default function StickerPicker({ value = [], onChange }) {
  const toggle = (emoji) => {
    const exists = value.includes(emoji);
    if (exists) {
      onChange(value.filter((s) => s !== emoji));
    } else {
      if (value.length >= 10) return;
      onChange([...value, emoji]);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/70 pixel-font">pick up to 10</span>
        <span className="text-xs text-white/50">{value.length}/10</span>
      </div>
      <div className="grid grid-cols-8 md:grid-cols-10 gap-1.5">
        {stickers.map((s) => {
          const active = value.includes(s.emoji);
          return (
            <motion.button
              key={s.id}
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              onClick={() => toggle(s.emoji)}
              className="aspect-square rounded-lg flex items-center justify-center text-xl transition-all"
              style={{
                background: active
                  ? 'linear-gradient(135deg, rgba(255,94,216,0.35), rgba(140,92,255,0.35))'
                  : 'rgba(255,255,255,0.06)',
                border: active ? '1px solid rgba(255,180,240,0.6)' : '1px solid rgba(255,255,255,0.1)',
                boxShadow: active ? '0 0 12px rgba(255,94,216,0.5)' : 'none',
              }}
            >
              {s.emoji}
            </motion.button>
          );
        })}
        <button
          onClick={() => {
            const custom = prompt('Enter custom emoji for sticker:');
            if (custom) toggle(custom);
          }}
          className="aspect-square rounded-lg flex items-center justify-center text-xl transition-all bg-white/10 border border-white/20 hover:bg-white/20"
        >
          +
        </button>
      </div>
    </div>
  );
}
