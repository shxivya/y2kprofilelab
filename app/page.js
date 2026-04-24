'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from '@/components/LandingPage';
import ProfileEditor from '@/components/ProfileEditor';

export default function App() {
  const [view, setView] = useState('landing');

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <LandingPage onStart={() => setView('editor')} />
        </motion.div>
      ) : (
        <motion.div
          key="editor"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <ProfileEditor onBack={() => setView('landing')} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
