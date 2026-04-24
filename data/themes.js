// Y2K Profile Lab themes
export const themes = [
  {
    id: 'cyber-fairy',
    name: 'Cyber Fairy',
    emoji: '🧚',
    bg: '#ffb8f2',
    cardBg: '#fcebf9',
    glow: 'none',
    border: '#ff8cf5',
    accent: '#ff5ed8',
    accentSoft: '#ffc6f0',
    text: '#2a0f3f',
    muted: '#6d4a8a',
    font: "'Press Start 2P', 'Pixelify Sans', monospace",
    cursive: "'Dancing Script', 'Caveat', cursive"
  },
  {
    id: 'coquette',
    name: 'Coquette',
    emoji: '🎀',
    bg: '#ffd1dc',
    cardBg: '#fff0f5',
    glow: 'none',
    border: '#ff9ec3',
    accent: '#e5407a',
    accentSoft: '#ffd6e3',
    text: '#5a1432',
    muted: '#a24c72',
    font: "'Press Start 2P', 'Pixelify Sans', monospace",
    cursive: "'Dancing Script', 'Caveat', cursive"
  },
  {
    id: 'soft-emo',
    name: 'Soft Emo',
    emoji: '🖤',
    bg: '#2a1541',
    cardBg: '#281441',
    glow: 'none',
    border: '#b478ff',
    accent: '#e4a0ff',
    accentSoft: '#4a2a6a',
    text: '#f5e6ff',
    muted: '#c9a8e0',
    font: "'Press Start 2P', 'Pixelify Sans', monospace",
    cursive: "'Dancing Script', 'Caveat', cursive"
  },
  {
    id: 'webcore',
    name: 'Webcore',
    emoji: '💾',
    bg: '#2b367d',
    cardBg: '#2b3581',
    glow: 'none',
    border: '#00e0ff',
    accent: '#00e6ff',
    accentSoft: '#1a1a5a',
    text: '#e6faff',
    muted: '#9bc7ff',
    font: "'Press Start 2P', 'VT323', monospace",
    cursive: "'Dancing Script', cursive"
  },
  {
    id: 'y2k-angel',
    name: 'Y2K Angel',
    emoji: '👼',
    bg: '#e0f7ff',
    cardBg: '#fdfaf0',
    glow: 'none',
    border: '#b8e6ff',
    accent: '#d4a017',
    accentSoft: '#fff0b8',
    text: '#3a2a0f',
    muted: '#8a7042',
    font: "'Press Start 2P', 'Pixelify Sans', monospace",
    cursive: "'Dancing Script', 'Caveat', cursive"
  }
];

export const getTheme = (id) => themes.find(t => t.id === id) || themes[0];

