import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
    // Reserved for future use
}

const MusicPlayer: React.FC<MusicPlayerProps> = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [showPrompt, setShowPrompt] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Create audio context for generating birthday tune
    const playBirthdayTune = () => {
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            if (!AudioContext) return;

            const ctx = new AudioContext();

            // Happy Birthday melody notes (simplified)
            const notes = [
                { freq: 264, duration: 0.25 }, // C
                { freq: 264, duration: 0.25 }, // C
                { freq: 297, duration: 0.5 },  // D
                { freq: 264, duration: 0.5 },  // C
                { freq: 352, duration: 0.5 },  // F
                { freq: 330, duration: 1 },    // E

                { freq: 264, duration: 0.25 }, // C
                { freq: 264, duration: 0.25 }, // C
                { freq: 297, duration: 0.5 },  // D
                { freq: 264, duration: 0.5 },  // C
                { freq: 396, duration: 0.5 },  // G
                { freq: 352, duration: 1 },    // F

                { freq: 264, duration: 0.25 }, // C
                { freq: 264, duration: 0.25 }, // C
                { freq: 528, duration: 0.5 },  // C (high)
                { freq: 440, duration: 0.5 },  // A
                { freq: 352, duration: 0.5 },  // F
                { freq: 330, duration: 0.5 },  // E
                { freq: 297, duration: 1 },    // D
            ];

            let startTime = ctx.currentTime;

            notes.forEach((note) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = 'sine';
                osc.frequency.value = note.freq;

                gain.gain.setValueAtTime(0, startTime);
                gain.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
                gain.gain.linearRampToValueAtTime(0.1, startTime + note.duration * 0.8);
                gain.gain.linearRampToValueAtTime(0, startTime + note.duration);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(startTime);
                osc.stop(startTime + note.duration);

                startTime += note.duration;
            });

            // Store reference for stopping
            audioRef.current = { close: () => ctx.close() } as any;

            // Auto-stop after melody
            setTimeout(() => {
                setIsPlaying(false);
            }, startTime * 1000);

        } catch (e) {
            console.error("Audio error", e);
        }
    };

    const toggleMusic = () => {
        if (isPlaying) {
            if (audioRef.current) {
                (audioRef.current as any).close?.();
            }
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            playBirthdayTune();
        }
        setShowPrompt(false);
    };

    useEffect(() => {
        // Hide prompt after 5 seconds
        const timer = setTimeout(() => setShowPrompt(false), 5000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed top-4 right-4 z-50">
            {/* Music button */}
            <motion.button
                onClick={toggleMusic}
                className="relative w-12 h-12 rounded-full flex items-center justify-center transition-all"
                style={{
                    background: 'linear-gradient(145deg, rgba(139,0,54,0.8) 0%, rgba(139,0,54,0.6) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={isPlaying ? {
                    boxShadow: ['0 0 10px rgba(212,175,55,0.3)', '0 0 20px rgba(212,175,55,0.6)', '0 0 10px rgba(212,175,55,0.3)']
                } : {}}
                transition={isPlaying ? { duration: 1, repeat: Infinity } : {}}
            >
                {isPlaying ? (
                    <Volume2 className="w-5 h-5 text-gold" />
                ) : (
                    <VolumeX className="w-5 h-5 text-cream/70" />
                )}

                {/* Playing indicator */}
                <AnimatePresence>
                    {isPlaying && (
                        <motion.div
                            className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full"
                            initial={{ scale: 0 }}
                            animate={{ scale: [1, 1.2, 1] }}
                            exit={{ scale: 0 }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                        />
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Prompt tooltip */}
            <AnimatePresence>
                {showPrompt && (
                    <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="absolute top-1/2 right-16 -translate-y-1/2 whitespace-nowrap"
                    >
                        <div
                            className="px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                            style={{
                                background: 'rgba(139,0,54,0.9)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(212,175,55,0.3)'
                            }}
                        >
                            <Music className="w-4 h-4 text-gold" />
                            <span className="text-cream font-serif">تشغيل الموسيقى؟</span>
                        </div>
                        {/* Arrow */}
                        <div
                            className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0"
                            style={{
                                borderTop: '6px solid transparent',
                                borderBottom: '6px solid transparent',
                                borderLeft: '8px solid rgba(139,0,54,0.9)'
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MusicPlayer;
