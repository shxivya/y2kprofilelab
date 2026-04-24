'use client';

export default function RainbowMarquee({ text, speed = 25 }) {
  const colors = ['#ff0000', '#ff8800', '#ffff00', '#00ff00', '#0088ff', '#8800ff', '#ff00aa'];

  return (
    <div className="overflow-hidden border-y-2 border-dashed border-white/20 py-2 bg-black/40">
      <div
        className="flex whitespace-nowrap"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex px-8">
            {text.split('').map((char, i) => (
              <span
                key={`${k}-${i}`}
                className="rainbow-char text-lg font-bold"
                style={{
                  animationDelay: `${(i * 0.1) % 3}s`,
                  fontFamily: "'Basis33', monospace",
                  textShadow: '1px 1px 0 rgba(0,0,0,0.5)',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
