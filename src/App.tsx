import { useState } from 'react';
import GreetingCard from './components/GreetingCard';
import MemoryEnvelopes from './components/MemoryEnvelopes';
import BirthdayCake from './components/BirthdayCake';
import FloatingElements from './components/FloatingElements';
import MusicPlayer from './components/MusicPlayer';
import { useSound } from './hooks/useSound';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [act, setAct] = useState<1 | 2 | 3>(1);
  const { playSparkle } = useSound();

  return (
    <div className="min-h-screen bg-cream overflow-hidden relative font-serif" dir="rtl">
      {/* Floating Elements - Always visible */}
      <FloatingElements />

      {/* Music Player - Always visible */}
      <MusicPlayer />

      <AnimatePresence mode="wait">
        {act === 1 && (
          <motion.div
            key="act1"
            className="absolute inset-0 z-30"
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
          >
            <GreetingCard onOpen={() => {
              playSparkle();
              setAct(2);
            }} />
          </motion.div>
        )}

        {act === 2 && (
          <motion.div
            key="act2"
            className="absolute inset-0 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            transition={{ duration: 1 }}
          >
            <MemoryEnvelopes onComplete={() => setAct(3)} />
          </motion.div>
        )}

        {act === 3 && (
          <motion.div
            key="act3"
            className="absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <BirthdayCake onComplete={() => { }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Act indicator */}
      <motion.div
        className="fixed bottom-4 left-4 text-xs text-burgundy/30 pointer-events-none font-serif z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="flex items-center gap-2">
          {[1, 2, 3].map((num) => (
            <span
              key={num}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${act === num ? 'bg-gold w-6' : 'bg-burgundy/20'
                }`}
            />
          ))}
        </span>
      </motion.div>
    </div>
  );
}

export default App;
