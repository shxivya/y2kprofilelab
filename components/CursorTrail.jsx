'use client';
import { useState, useEffect, useCallback } from 'react';

export default function CursorTrail() {
  const [particles, setParticles] = useState([]);

  const handleMouseMove = useCallback((e) => {
    const id = Date.now() + Math.random();
    const symbols = ['✦', '♥', '✧', '⋆', '☆', '·'];
    const colors = ['#ff8cf5', '#8cf0ff', '#ffb8f2', '#ffd700', '#ff5ed8', '#00e6ff'];
    const newParticle = {
      id,
      x: e.clientX + (Math.random() - 0.5) * 20,
      y: e.clientY + (Math.random() - 0.5) * 20,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 8 + Math.random() * 14,
    };

    setParticles((prev) => [...prev.slice(-18), newParticle]);
  }, []);

  useEffect(() => {
    let throttle = false;
    const handler = (e) => {
      if (throttle) return;
      throttle = true;
      requestAnimationFrame(() => {
        handleMouseMove(e);
        throttle = false;
      });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [handleMouseMove]);

  // Cleanup old particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) => prev.filter((p) => Date.now() - p.id < 800));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]">
      {particles.map((p) => {
        const age = Date.now() - p.id;
        const opacity = Math.max(0, 1 - age / 800);
        const scale = 0.5 + opacity * 0.5;
        const drift = age * 0.03;
        return (
          <span
            key={p.id}
            style={{
              position: 'fixed',
              left: p.x,
              top: p.y - drift,
              fontSize: p.size,
              color: p.color,
              opacity,
              transform: `scale(${scale}) rotate(${age * 0.2}deg)`,
              transition: 'none',
              pointerEvents: 'none',
              textShadow: `0 0 6px ${p.color}`,
            }}
          >
            {p.symbol}
          </span>
        );
      })}
    </div>
  );
}
