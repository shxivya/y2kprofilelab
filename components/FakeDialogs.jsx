'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const dialogData = [
  {
    icon: '⚠️',
    title: 'Warning',
    message: 'Are you sure you want to delete all feelings?',
    buttons: ['Yes', 'No'],
    delay: 2000,
  },
  {
    icon: '❌',
    title: 'Error',
    message: 'error: too much beauty detected on this page.',
    buttons: ['Whatever', 'Format C:\\'],
    delay: 8000,
  },
  {
    icon: '💌',
    title: 'Inbox',
    message: 'You have 1 new message from xXdarkangel99Xx: "ur page is so cute!!"',
    buttons: ['OK'],
    delay: 15000,
  },
  {
    icon: 'ℹ️',
    title: 'System Information',
    message: 'reminder: you are worth it ok and also pink is life ♥',
    buttons: ['Confirm'],
    delay: 22000,
  },
];

export default function FakeDialogs() {
  const [dialogs, setDialogs] = useState([]);
  const [dismissed, setDismissed] = useState(new Set());

  useEffect(() => {
    const timers = dialogData.map((d, i) =>
      setTimeout(() => {
        setDialogs((prev) => [...prev, { ...d, id: i }]);
      }, d.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const dismiss = (id) => {
    setDismissed((prev) => new Set([...prev, id]));
  };

  const positions = [
    { top: '15%', right: '8%' },
    { top: '25%', left: '5%' },
    { bottom: '20%', right: '12%' },
    { bottom: '30%', left: '8%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      <AnimatePresence>
        {dialogs
          .filter((d) => !dismissed.has(d.id))
          .map((d) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="xp-dialog fixed pointer-events-auto"
              style={positions[d.id % positions.length]}
            >
              <div className="xp-title-bar">
                <span>{d.title}</span>
                <div className="xp-title-buttons">
                  <button className="xp-title-btn xp-title-btn-close" onClick={() => dismiss(d.id)}>✕</button>
                </div>
              </div>
              <div className="xp-dialog-body">
                <div className="xp-dialog-icon">{d.icon}</div>
                <div>{d.message}</div>
              </div>
              <div className="xp-dialog-actions">
                {d.buttons.map((b) => (
                  <button key={b} className="xp-button-classic" onClick={() => dismiss(d.id)}>
                    {b}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
