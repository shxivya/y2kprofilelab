'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Stars, Heart } from 'lucide-react';
import ProfileCard from './ProfileCard';
import VisitorCounter from './ui/VisitorCounter';
import RainbowMarquee from './RainbowMarquee';
import Guestbook from './Guestbook';
import { getTheme } from '@/data/themes';

const demoCards = [
  {
    theme: getTheme('cyber-fairy'),
    data: {
      username: 'fairy.exe',
      avatar: '🧚',
      status: 'loading my heart...',
      mood: 'dreamy',
      zodiac: '✦ 2003 era',
      song: 'Lovefool - The Cardigans',
      stickers: ['🌸', '✨', '🦋', '💿'],
      badges: ['b1', 'b2', 'b8'],
    }
  },
  {
    theme: getTheme('soft-emo'),
    data: {
      username: 'moonchild',
      avatar: '🌙',
      status: 'cry.mp3 on repeat',
      mood: 'melancholic',
      zodiac: '♓ Pisces',
      song: 'Mr. Brightside - The Killers',
      stickers: ['🌙', '⭐', '💌', '🫧'],
      badges: ['b3', 'b5', 'b11'],
    }
  },
  {
    theme: getTheme('coquette'),
    data: {
      username: 'berry_angel',
      avatar: '🎀',
      status: 'bows & bruises',
      mood: 'romantic',
      zodiac: '♋ Cancer',
      song: 'Cherry - Lana Del Rey',
      stickers: ['🎀', '🍒', '💖', '🌷'],
      badges: ['b7', 'b10', 'b2'],
    }
  }
];

export default function LandingPage({ onStart }) {
  const [showAbout, setShowAbout] = useState(false);
  const heroTheme = getTheme('cyber-fairy');

  return (
    <div className="relative min-h-screen overflow-hidden tiled-hearts">

      {/* Top Right About Button */}
      <div className="fixed top-[130px] right-4 z-50">
        <button
          onClick={() => setShowAbout(true)}
          className="xp-button-classic px-2 py-0.5 text-[12px] font-bold flex items-center gap-1"
          style={{ fontFamily: 'Tahoma, sans-serif' }}
        >
          <span>About ✦</span>
        </button>
      </div>

      <AnimatePresence>
        {showAbout && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-md pointer-events-auto"
            >
              <div className="xp-window shadow-2xl">
                <div className="xp-title-bar">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">ℹ️</span>
                    <span>About ✦</span>
                  </div>
                  <div className="xp-title-buttons">
                    <button onClick={() => setShowAbout(false)} className="xp-title-btn xp-title-btn-close">✕</button>
                  </div>
                </div>
                <div className="p-6 bg-[#f0f0f0] text-[#000] font-tahoma space-y-4">
                  <div className="flex gap-4">
                    <div className="text-4xl">💾</div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg">Y2K Profile Lab v1.0</h3>
                      <p className="text-xs opacity-70">Build your dreamy internet identity ~</p>
                    </div>
                  </div>

                  <div className="border-t border-gray-400 pt-4 text-xs leading-relaxed space-y-3">
                    <p>
                      I made Y2K Profile Lab for fun because I missed when the internet felt more personal and creative.
                    </p>
                    <p>
                      This little project is inspired by old internet culture, messy profiles, and the weird charm of early online spaces.
                    </p>
                    <div className="p-2 bg-gray-200 border border-gray-400 rounded-sm italic">
                      "who were you before the algorithm decided?"
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setShowAbout(false)}
                      className="xp-button-classic px-6 py-1"
                    >
                      OK
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Under Construction Banner */}
      <div
        className="under-construction relative z-20"
        style={{
          fontFamily: "'Basis33', monospace",
          letterSpacing: '2px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        🚧 THIS SITE IS EVOLVING 🚧 more features will be added soon 🚧
      </div>

      {/* Rainbow Marquee */}
      <RainbowMarquee text="✦ welcome to the y2k profile lab ♡ who were you before the algorithm ♡ mp3.angels online ✧ webcore forever ✧ loading nostalgia.exe ☆ build your internet self ☆ " />

      {/* Hero */}
      <section className="relative z-10 px-6 pt-16 pb-20 md:pt-24 md:pb-28 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full glass-dark text-lg md:text-sm text-white/90"
            style={{
              fontFamily: "'Basis33', monospace",
              letterSpacing: '1px',
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            dreamy internet identity creator
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-8"
            style={{
              fontFamily: "'Hevilla', cursive",
              color: '#ffffff',
              textShadow: '3px 3px 0px #ff00de, -3px -3px 0px #00d4ff',
            }}
          >
            <span className="inline-block">
              Y2K Profile Lab
            </span>
          </h1>

          <p className="text-xl md:text-3xl text-white/90 mb-3" style={{ fontFamily: "'Basis33', monospace", textShadow: '2px 2px 0px #000' }}>
            build your dreamy internet identity ~
          </p>
          <p className="text-sm md:text-lg text-white/80 mb-10 italic font-tahoma">
            who were you before the algorithm decided?
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="xp-button-classic px-8 py-4 font-bold text-lg"
            style={{
              fontSize: '16px',
              boxShadow: '2px 2px 0px #000',
              fontFamily: 'Tahoma, sans-serif'
            }}
          >
            [ ENTER PROFILE LAB ]
          </motion.button>

          <p className="mt-6 text-xs text-white/75 pixel-font">no login required ✦ 100% free to use</p>
        </motion.div>

        {/* Static preview cards */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {demoCards.map((c, i) => (
            <div
              key={i}
              className="flex justify-center"
            >
              <div className="scale-[0.85] md:scale-90">
                <ProfileCard theme={c.theme} data={c.data} mini />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature strip */}
      <section className="relative z-10 px-6 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { t: '5 dream themes', s: 'cyber fairy → y2k angel' },
            { t: 'customisable cards', s: 'nostalgic feeling' },
            { t: 'stickers & badges', s: 'old web vibes' },
            { t: 'export as PNG', s: 'post-worthy' },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-dark rounded-2xl p-4 text-center"
            >
              <div
                className="text-white font-semibold text-xs md:text-sm"
                style={{
                  fontFamily: "'Basis33', monospace",
                  letterSpacing: '1px',
                }}
              >
                {f.t}
              </div>

              <div
                className="text-white/60 text-xs mt-1.5"
                style={{
                  fontFamily: "'Basis33', monospace",
                }}
              >
                {f.s}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Guestbook */}
      <section className="relative z-10 px-6 pb-16 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Guestbook />
        </motion.div>
      </section>

      {/* Bottom rainbow marquee */}
      <RainbowMarquee text="♥ made with nostalgia ♥ ✦ est. y2k profile lab 2026 ✦ ✧ you are loved online ✧ ★ mp3 angels welcome ★ ♡ sign my guestbook ♡ " speed={35} />

      <footer className="relative z-10 px-6 py-12 flex flex-col items-center gap-8 bg-black/40 tiled-stars">
        <VisitorCounter />
        <div className="text-[14px] pixel-font text-white/70 flex flex-col items-center gap-2">
          <span>optimized for 800x600 resolution</span>
          <div className="flex gap-4 font-tahoma text-white/80">
            <a href="#" className="underline hover:text-white transition-colors">guestbook</a>
            <span>|</span>
            <a href="#" className="underline hover:text-white transition-colors">webring</a>
            <span>|</span>
            <a href="#" className="underline hover:text-white transition-colors">links</a>
            <span>|</span>
            <a href="#" className="underline hover:text-white transition-colors">sitemap</a>
          </div>
          <span className="mt-2 text-white/60">© 2026 shaivya. all rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
