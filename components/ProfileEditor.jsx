'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Loader2, Shuffle, Sparkles } from 'lucide-react';
import ProfileCard from './ProfileCard';
import ThemePicker from './ThemePicker';
import StickerPicker from './StickerPicker';
import BadgePicker from './BadgePicker';
import DreamyBackground from './DreamyBackground';
import { getTheme } from '@/data/themes';
import { moods, zodiacs, avatarEmojis } from '@/data/badges';

const randomUsernames = [
  'fairy.exe', 'xXmoonchildXx', 'strawberry_angel', 'velvet.static',
  'cyb3r_bunny', 'lonely_pixel', 'glitter_ghost', 'neon_wings',
  'dial.up.heart', 'ribbon.404', 'cd.rom.dreams', 'silk_angel_2003'
];
const randomStatuses = [
  'loading my heart...', 'offline but in your thoughts', 'bows & bruises',
  'cry.mp3 on repeat', 'do not disturb the fairy', 'thinking about 2004',
  'lost in the static...', 'everything hurts but cutely', 'online since forever'
];
const randomSongs = [
  'Lovefool — The Cardigans', 'Cherry — Lana Del Rey',
  'Mr. Brightside — The Killers', 'What You Waiting For? — Gwen Stefani',
  'Butterfly — Crazy Town', 'Toxic — Britney Spears',
  'Teenage Dirtbag — Wheatus', 'Angel — Shaggy'
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function ProfileEditor({ onBack }) {
  const [data, setData] = useState({
    username: 'fairy.exe',
    avatar: '🧚',
    status: 'loading my heart...',
    mood: 'dreamy',
    zodiac: '♓ Pisces',
    song: 'Lovefool — The Cardigans',
    interests: 'coding in the dark, collecting vintage tech, listening to breakcore, dreaming of the old web...',
    stickers: ['🌸', '✨', '🦋', '💿'],
    badges: ['b1', 'b2', 'b8'],
    themeId: 'cyber-fairy',
  });
  const [exporting, setExporting] = useState(false);
  const cardRef = useRef(null);
  const theme = getTheme(data.themeId);

  const update = (patch) => setData((d) => ({ ...d, ...patch }));

  const randomize = () => {
    const themeIds = ['cyber-fairy', 'coquette', 'soft-emo', 'webcore', 'y2k-angel'];
    update({
      username: pick(randomUsernames),
      avatar: pick(avatarEmojis),
      status: pick(randomStatuses),
      mood: pick(moods),
      zodiac: pick(zodiacs),
      song: pick(randomSongs),
      interests: pick([
        'writing in my livejournal, changing my profile layout, burning mix cds',
        'making graphics in paint shop pro, playing flash games, downloading mp3s',
        'collecting blinkies, chatting on AIM, taking webcam selfies',
        'customizing my myspace, taking polaroids, hanging out at the mall'
      ]),
      themeId: pick(themeIds),
      stickers: ['🌸', '✨', '🌙', '💌', '🦋'].sort(() => Math.random() - 0.5).slice(0, 4),
      badges: ['b1','b2','b3','b4','b5','b6','b7','b8','b9','b10','b11','b12']
        .sort(() => Math.random() - 0.5).slice(0, 3),
    });
  };

  const handleExport = async () => {
    if (!cardRef.current || exporting) return;
    setExporting(true);
    try {
      const { toPng } = await import('html-to-image');
      // Wait a frame to ensure animations are settled
      await new Promise((r) => requestAnimationFrame(r));
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        style: { transform: 'scale(1)' }
      });
      const link = document.createElement('a');
      link.download = `y2k-profile-${data.username || 'card'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error('Export failed:', e);
      alert('Export failed — try again ✦');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="relative min-h-screen">

      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors pixel-font"
          >
            <ArrowLeft className="w-4 h-4" /> back
          </button>
          <div className="text-sm md:text-base font-bold text-white pixel-font tracking-wide">
            Y2K Profile Lab ✦
          </div>
          <button
            onClick={randomize}
            className="flex items-center gap-1.5 text-xs md:text-sm text-white/80 hover:text-white transition-colors pixel-font"
          >
            <Shuffle className="w-3.5 h-3.5" /> random
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 md:gap-10">
          {/* Editor panel */}
          <div className="space-y-5 order-2 lg:order-1">
            {/* Identity */}
            <Panel title="✦ identity">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Field label="username">
                  <input
                    value={data.username}
                    onChange={(e) => update({ username: e.target.value })}
                    maxLength={24}
                    placeholder="your.name"
                    className="w-full bg-black/90 border border-white/20 rounded-sm px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pink-400"
                  />
                </Field>
                <Field label="avatar">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap gap-1">
                      {avatarEmojis.map((e) => (
                        <button
                          key={e}
                          onClick={() => update({ avatar: e })}
                          className="w-8 h-8 rounded-md flex items-center justify-center text-lg transition"
                          style={{
                            background: data.avatar === e ? 'rgba(255,94,216,0.3)' : 'rgba(255,255,255,0.06)',
                            border: data.avatar === e ? '1px solid rgba(255,180,240,0.8)' : '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          {e}
                        </button>
                      ))}
                      <button
                        onClick={() => {
                          const custom = prompt('Enter custom emoji/text for avatar:');
                          if (custom) update({ avatar: custom });
                        }}
                        className="w-8 h-8 rounded-md flex items-center justify-center text-lg transition bg-white/10 border border-white/20 hover:bg-white/20"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </Field>
                <Field label="status message" full>
                  <input
                    value={data.status}
                    onChange={(e) => update({ status: e.target.value })}
                    maxLength={60}
                    placeholder="what's on your mind?"
                    className="w-full bg-black/90 border border-white/20 rounded-sm px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pink-400"
                  />
                </Field>
                <Field label="mood">
                  <select
                    value={data.mood}
                    onChange={(e) => {
                      if (e.target.value === "__custom__") {
                        const customMood = prompt("enter your custom mood ✦");

                        if (customMood) {
                          update({ mood: customMood });
                        }
                      } else {
                        update({ mood: e.target.value });
                      }
                    }}
                    className="w-full bg-black/90 border border-white/20 rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-400"
                  >
                    {moods.map((m) => (
                      <option
                        key={m}
                        value={m}
                        className="bg-[#1a0f29]"
                      >
                        {m}
                      </option>
                    ))}

                    <option
                      value="__custom__"
                      className="bg-[#1a0f29]"
                    >
                      + custom mood
                    </option>
                  </select>
                </Field>
                <Field label="zodiac / era">
                  <select
                    value={data.zodiac}
                    onChange={(e) => {
                      if (e.target.value === "__custom__") {
                        const customEra = prompt("enter your custom era ✦");

                        if (customEra) {
                          update({ zodiac: customEra });
                        }
                      } else {
                        update({ zodiac: e.target.value });
                      }
                    }}
                    className="w-full bg-black/90 border border-white/20 rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-400"
                  >
                    {zodiacs.map((z) => (
                      <option
                        key={z}
                        value={z}
                        className="bg-[#1a0f29]"
                      >
                        {z}
                      </option>
                    ))}

                    <option
                      value="__custom__"
                      className="bg-[#1a0f29]"
                    >
                      + custom era
                    </option>
                  </select>
                </Field>
                <Field label="favorite song" full>
                  <input
                    value={data.song}
                    onChange={(e) => update({ song: e.target.value })}
                    maxLength={50}
                    placeholder="title — artist"
                    className="w-full bg-black/90 border border-white/20 rounded-sm px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pink-400"
                  />
                </Field>
                <Field label="interests / hobbies" full>
                  <textarea
                    value={data.interests}
                    onChange={(e) => update({ interests: e.target.value })}
                    maxLength={150}
                    rows={2}
                    placeholder="what do you like to do?"
                    className="w-full bg-black/70 border border-white/20 rounded-sm px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pink-400 resize-none"
                  />
                </Field>
              </div>
            </Panel>

            {/* Theme */}
            <Panel title="✦ theme">
              <ThemePicker value={data.themeId} onChange={(id) => update({ themeId: id })} />
            </Panel>

            {/* Stickers */}
            <Panel title="✦ stickers">
              <StickerPicker value={data.stickers} onChange={(s) => update({ stickers: s })} />
            </Panel>

            {/* Badges */}
            <Panel title="✦ badges">
              <BadgePicker value={data.badges} onChange={(b) => update({ badges: b })} />
            </Panel>
          </div>

          {/* Preview */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <div className="flex flex-col items-center">
                <div className="text-xs text-white/60 pixel-font mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> live preview
                </div>
                <motion.div
                  key={data.themeId}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <ProfileCard ref={cardRef} theme={theme} data={data} />
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleExport}
                  disabled={exporting}
                  className="mt-6 xp-button-classic px-7 py-3.5 font-bold text-lg disabled:opacity-70 flex items-center gap-2 justify-center"
                  style={{ fontSize: '16px', boxShadow: '2px 2px 0px #000', fontFamily: 'Tahoma, sans-serif' }}
                >
                  {exporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin relative" />
                      <span className="relative">exporting...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 relative" />
                      <span className="relative tracking-wide">Download Card ✦</span>
                    </>
                  )}
                </motion.button>
                <p className="text-lg text-white/80 mt-3" style={{ fontFamily: "'Basis33', monospace" }}>saves as high-res PNG</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <div className="border-2 border-white/20 bg-black/80 p-4 md:p-5">
      <div className="text-sm font-bold text-white pixel-font mb-3 tracking-wide">{title}</div>
      {children}
    </div>
  );
}

function Field({ label, children, full }) {
  return (
    <div className={full ? 'md:col-span-2' : ''}>
      <div className="text-[10px] pixel-font text-white/60 mb-1 uppercase tracking-wider">{label}</div>
      {children}
    </div>
  );
}
