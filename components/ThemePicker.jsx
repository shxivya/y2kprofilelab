'use client';
import { themes } from '@/data/themes';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function ThemePicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {themes.map((t) => {
        const active = value === t.id;
        return (
          <motion.button
            key={t.id}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(t.id)}
            className="relative rounded-xl p-0.5 group"
            style={{
              backgroundImage: t.border,
              backgroundSize: '300% 300%',
              boxShadow: active ? `0 0 20px ${t.accent}aa, ${t.glow}` : 'none',
            }}
          >
            <div
              className="rounded-[10px] p-2 flex flex-col items-center gap-1 min-h-[74px] justify-center"
              style={{
                background: t.bg,
              }}
            >
              <div className="text-2xl">{t.emoji}</div>
              <div
                className="text-[8px] pixel-font font-bold text-center leading-tight"
                style={{ color: t.text }}
              >
                {t.name}
              </div>
              {active && (
                <div
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: t.accent, boxShadow: `0 0 10px ${t.accent}` }}
                >
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
