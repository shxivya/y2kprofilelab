'use client';
import { badges } from '@/data/badges';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function BadgePicker({ value = [], onChange, max = 4 }) {
  const toggle = (idOrObj) => {
    const id = typeof idOrObj === 'string' ? idOrObj : `custom-${idOrObj.label}`;
    const exists = value.some(item => (typeof item === 'string' ? item === idOrObj : `custom-${item.label}` === id));

    if (exists) {
      onChange(value.filter((x) => (typeof x === 'string' ? x !== idOrObj : `custom-${x.label}` !== id)));
    } else {
      if (value.length >= max) return;
      onChange([...value, idOrObj]);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/70 pixel-font">up to {max} badges</span>
        <span className="text-xs text-white/50">{value.length}/{max}</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {badges.map((b) => {
          const active = value.includes(b.id);
          const disabled = !active && value.length >= max;
          return (
            <motion.button
              key={b.id}
              whileHover={!disabled ? { scale: 1.02, y: -1 } : {}}
              whileTap={!disabled ? { scale: 0.97 } : {}}
              onClick={() => toggle(b.id)}
              disabled={disabled}
              className="relative flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs pixel-font transition-all"
              style={{
                background: active
                  ? `linear-gradient(90deg, ${b.color}44, ${b.color}22)`
                  : 'rgba(255,255,255,0.04)',
                border: active ? `1px solid ${b.color}` : '1px solid rgba(255,255,255,0.12)',
                boxShadow: active ? `0 0 12px ${b.color}66` : 'none',
                opacity: disabled ? 0.3 : 1,
                color: 'white',
              }}
            >
              <span className="text-base">{b.icon}</span>
              <span className="flex-1 truncate">{b.label}</span>
              {active && (
                <Check className="w-3.5 h-3.5 shrink-0" style={{ color: b.color }} />
              )}
            </motion.button>
          );
        })}
        {/* Custom Badges already in value */}
        {value.filter(x => typeof x !== 'string').map((cb, idx) => (
          <button
            key={`cb-${idx}`}
            onClick={() => toggle(cb)}
            className="relative flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs pixel-font transition-all"
            style={{
              background: `linear-gradient(90deg, ${cb.color}44, ${cb.color}22)`,
              border: `1px solid ${cb.color}`,
              boxShadow: `0 0 12px ${cb.color}66`,
              color: 'white',
            }}
          >
            <span className="text-base">{cb.icon}</span>
            <span className="flex-1 truncate">{cb.label}</span>
            <Check className="w-3.5 h-3.5 shrink-0" style={{ color: cb.color }} />
          </button>
        ))}
        {value.length < max && (
          <button
            onClick={() => {
              const label = prompt('Enter custom badge text:');
              if (label) {
                toggle({ label, icon: '✦', color: '#ffb8f2', id: `custom-${label}` });
              }
            }}
            className="relative flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg text-xs pixel-font bg-white/10 border border-white/20 hover:bg-white/20 text-white"
          >
            + Custom Badge
          </button>
        )}
      </div>
    </div>
  );
}
