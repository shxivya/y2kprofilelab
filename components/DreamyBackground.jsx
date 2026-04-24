'use client';
import { useMemo } from 'react';

export default function DreamyBackground({ theme }) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ 
        backgroundColor: '#0a0515',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='120'%3E%3Crect width='80' height='120' fill='%230a0515'/%3E%3Cpolygon points='40,0 80,60 40,120 0,60' fill='%23d1138a' opacity='0.8'/%3E%3Cpath d='M0,0 L80,120 M80,0 L0,120' stroke='%23ffb8f2' stroke-width='2' stroke-dasharray='4,4' opacity='0.6'/%3E%3C/svg%3E")`,
        backgroundSize: '80px 120px',
        backgroundPosition: 'center'
      }}
    />
  );
}
