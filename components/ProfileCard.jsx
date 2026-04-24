'use client';
import { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { badges as allBadges } from '@/data/badges';

const ProfileCard = forwardRef(({ theme, data, mini = false }, ref) => {
  const selectedBadges = (data.badges || [])
    .map((item) => {
      if (typeof item === 'string') {
        return allBadges.find((b) => b.id === item);
      }
      return item; // It's a custom badge object
    })
    .filter(Boolean);

  const isDark = ['soft-emo', 'webcore'].includes(theme.id);

  return (
    <div
      ref={ref}
      className="relative"
      style={{
        width: mini ? 320 : 440,
        maxWidth: '100%',
      }}
    >
      {/* Holographic animated border wrapper */}
      <div
        className="relative rounded-[8px] p-[3px] holo-border"
        style={{
          background: theme.border,
          boxShadow: theme.glow,
        }}
      >
        <div
          className="relative rounded-[6px] overflow-hidden scanlines"
          style={{
            background: theme.cardBg,
            color: theme.text,
          }}
        >


          {/* XP Browser Title Bar */}
          <div className="xp-title-bar">
            <div className="flex items-center gap-1.5">
              <span className="text-sm">🌐</span>
              <span>{data.username || 'your.name'}&apos;s profile - Internet Explorer</span>
            </div>
            <div className="xp-title-buttons">
              <button className="xp-title-btn xp-title-btn-min">_</button>
              <button className="xp-title-btn xp-title-btn-max">□</button>
              <button className="xp-title-btn xp-title-btn-close">✕</button>
            </div>
          </div>

          {/* XP URL Bar */}
          <div className="xp-url-bar">
            <button className="xp-nav-btn">◀</button>
            <button className="xp-nav-btn">▶</button>
            <button className="xp-nav-btn">🔄</button>
            <span className="text-[10px] text-[#333]">Address</span>
            <div className="xp-url-input">
              http://geocities.com/~{data.username || 'fairy'}/profile.html
            </div>
            <button className="xp-nav-btn">▶</button>
          </div>

          {/* Avatar + username */}
          <div className="relative px-5 pt-5 pb-3">
            <div className="flex items-center gap-4">
              <div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                style={{
                  background: theme.accentSoft,
                  border: `2px solid ${theme.accent}`,
                }}
              >
                <span className="relative z-10">{data.avatar || '🧚'}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className="text-xl md:text-2xl font-black truncate"
                  style={{
                    color: theme.text,
                  }}
                >
                  {data.username || 'your.name'}
                </div>
                {/* AIM-style status removed */}
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm opacity-70" style={{ color: theme.muted }}>
                    {data.zodiac || '✦ pisces'}
                  </span>
                </div>
              </div>
            </div>

            {/* Status */}
            <div
              className="mt-4 p-3 rounded-xl text-sm italic"
              style={{
                background: `${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.5)'}`,
                border: `1px dashed ${theme.accent}66`,
                color: theme.text,
              }}
            >
              “{data.status || 'lost in the static...'}”
            </div>

            {/* Mood */}
            <div className="flex items-center gap-2 mt-3">
              <span className="text-sm opacity-70" style={{ color: theme.muted }}>mood:</span>
              <span
                className="inline-block px-2.5 py-1 rounded-full text-sm font-semibold"
                style={{
                  background: `${theme.accent}33`,
                  color: theme.accent,
                  border: `1px solid ${theme.accent}`,
                }}
              >
                ✦ {data.mood || 'dreamy'}
              </span>
            </div>
          </div>

          {/* Now playing widget */}
          <div className="px-5 pb-3">
            <div
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{
                background: `${theme.accent}22`,
                border: `1px solid ${theme.accent}22`,
              }}
            >
              <div
                className="relative w-12 h-12 rounded-full shrink-0 flex items-center justify-center"
                style={{
                  background: theme.accent,
                }}
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ background: theme.text, opacity: 0.9 }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm opacity-70" style={{ color: theme.muted }}>
                  ♪ now playing
                </div>
                <div
                  className="text-sm truncate"
                  style={{ color: theme.text }}
                >
                  {data.song || 'untitled track.mp3'}
                </div>
              </div>
            </div>
          </div>

          {/* Stickers */}
          {data.stickers?.length > 0 && (
            <div className="px-5 pb-2">
              <div className="text-[15px] opacity-70 mb-1.5" style={{ color: theme.muted }}>
                ✦ stickers
              </div>
              <div className="flex flex-wrap gap-1.5">
                <AnimatePresence>
                  {data.stickers.map((s, i) => (
                    <motion.span
                      key={`${s}-${i}`}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20, delay: i * 0.03 }}
                      className="inline-block text-2xl"
                    >
                      {s}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Personal Info: Human Touch */}
          {!mini && (
            <div className="px-5 pb-4 space-y-4">
              {/* Interests section */}
              <div
                className="p-3 rounded-xl border"
                style={{
                  background: `${theme.accent}11`,
                  borderColor: `${theme.accent}33`,
                }}
              >
                <div className="text-[15px] opacity-70 mb-2" style={{ color: theme.muted }}>
                  ✦ interests / hobbies
                </div>
                <div className="text-sm leading-relaxed opacity-90" style={{ color: theme.text }}>
                  {data.interests || 'coding in the dark, collecting vintage tech, listening to breakcore, dreaming of the old web...'}
                </div>
              </div>


            </div>
          )}

          {/* Badges */}
          {selectedBadges.length > 0 && (
            <div className="px-5 pb-4">
              <div className="text-[15px] opacity-70 mb-2" style={{ color: theme.muted }}>
                ✦ badges
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {selectedBadges.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center gap-1.5 px-2 py-1 rounded-md border text-[12px]"
                    style={{
                      background: `${b.color}22`,
                      borderColor: b.color,
                      color: isDark ? '#fff' : '#1a0f29',
                    }}
                  >
                    <span className="text-sm">{b.icon}</span>
                    <span className="truncate">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* XP Status Bar Footer */}
          <div className="xp-status-bar">
            <div className="flex items-center gap-2">
              <span>✦ Done</span>
            </div>
            <div className="flex items-center gap-3">
              <span style={{ fontSize: '10px' }}>My Computer</span>
              <div className="xp-loading-bar" style={{ width: '80px', height: '12px' }}>
                <div className="xp-loading-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProfileCard.displayName = 'ProfileCard';
export default ProfileCard;
