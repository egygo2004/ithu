import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mic, MicOff, MousePointer2 } from 'lucide-react';
import Sparkles from './Sparkles';

interface BirthdayCakeProps {
    onComplete: () => void;
}

const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onComplete }) => {
    const [candlesBlown, setCandlesBlown] = useState(false);
    const [micPermission, setMicPermission] = useState<boolean | null>(null);
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const dataArrayRef = useRef<Uint8Array | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const frameRef = useRef<number>(0);
    const [showSmoke, setShowSmoke] = useState(false);

    // Helper component for flames
    const CandleFlame = ({ isBlown, showSmoke, delay }: { isBlown: boolean, showSmoke: boolean, delay: number }) => (
        <>
            <AnimatePresence>
                {!isBlown && !showSmoke && (
                    <motion.div
                        className="relative z-30"
                        exit={{ scale: 0, opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: "easeIn" }}
                    >
                        {/* Outer glow */}
                        <motion.div
                            className="absolute -inset-4 rounded-full"
                            style={{
                                background: 'radial-gradient(circle, rgba(255,200,100,0.5) 0%, transparent 70%)',
                                filter: 'blur(8px)'
                            }}
                            animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.6, 0.9, 0.6]
                            }}
                            transition={{ duration: 0.4 + delay, repeat: Infinity }}
                        />
                        {/* Flame body */}
                        <motion.div
                            className="w-6 h-10 rounded-[50%] origin-bottom relative"
                            style={{
                                background: 'linear-gradient(180deg, #FFF9C4 0%, #FFB347 40%, #FF4500 100%)',
                                boxShadow: '0 0 20px #FF8C00, 0 0 40px #FF4500',
                            }}
                            animate={{
                                scaleY: [1, 1.2, 0.9, 1.1, 1],
                                scaleX: [1, 0.9, 1.1, 0.95, 1],
                                rotate: [-3, 4, -4, 3, -3]
                            }}
                            transition={{ duration: 0.5 + delay, repeat: Infinity, ease: "easeInOut" }}
                        >
                            {/* Inner bright core - blue base */}
                            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-3 rounded-[50%] bg-blue-300 opacity-60 blur-[1px]" />
                            {/* White hot tip */}
                            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-4 rounded-[50%] bg-white opacity-90 blur-[1px]" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Enhanced Smoke Effect */}
            <AnimatePresence>
                {showSmoke && !isBlown && (
                    <motion.div
                        className="absolute -top-10 left-1/2 -translate-x-1/2"
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.8, 0], y: [-10, -80] }}
                        transition={{ duration: 2.5, ease: "easeOut" }}
                    >
                        <div className="flex flex-col items-center">
                            <motion.div
                                className="w-3 h-3 bg-gray-400/40 rounded-full blur-sm mb-1"
                                animate={{ x: [0, 10, -10, 5, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <motion.div
                                className="w-4 h-4 bg-gray-300/30 rounded-full blur-md mb-1"
                                animate={{ x: [0, -15, 10, -5, 0] }}
                                transition={{ duration: 2.2, repeat: Infinity }}
                            />
                            <motion.div
                                className="w-5 h-5 bg-gray-200/20 rounded-full blur-lg"
                                animate={{ x: [0, 15, -15, 10, 0] }}
                                transition={{ duration: 2.4, repeat: Infinity }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );

    // Initialize Audio
    const startListening = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const analyser = audioCtx.createAnalyser();
            const source = audioCtx.createMediaStreamSource(stream);

            analyser.fftSize = 256;
            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            source.connect(analyser);

            setAudioContext(audioCtx);
            analyserRef.current = analyser;
            dataArrayRef.current = dataArray;
            sourceRef.current = source;
            setMicPermission(true);

            detectBlow();
        } catch (err) {
            console.error("Mic Error:", err);
            setMicPermission(false);
        }
    };

    const detectBlow = () => {
        if (!analyserRef.current || !dataArrayRef.current || candlesBlown) return;

        if (dataArrayRef.current) {
            analyserRef.current.getByteFrequencyData(dataArrayRef.current as any);
        }

        let sum = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
            sum += dataArrayRef.current[i];
        }
        const average = sum / dataArrayRef.current.length;

        if (average > 40) {
            blowOutCandles();
        } else {
            frameRef.current = requestAnimationFrame(detectBlow);
        }
    };

    const blowOutCandles = () => {
        setShowSmoke(true);
        setTimeout(() => {
            setCandlesBlown(true);
            triggerCelebration();
        }, 300);

        if (audioContext) audioContext.close();
        if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };

    const manualBlow = () => {
        blowOutCandles();
    };

    const triggerCelebration = () => {
        const duration = 6 * 1000;
        const animationEnd = Date.now() + duration;
        const colors = ['#D4AF37', '#FF6B6B', '#4ECDC4', '#FFE66D', '#E91E63', '#9C27B0'];

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        // Big initial burst
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { x: 0.5, y: 0.6 },
            colors: colors
        });

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 60 * (timeLeft / duration);
            confetti({
                particleCount,
                spread: 80,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: colors,
                shapes: ['circle', 'square'],
                scalar: randomInRange(0.8, 1.2)
            });
            confetti({
                particleCount,
                spread: 80,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: colors,
                shapes: ['circle', 'square'],
                scalar: randomInRange(0.8, 1.2)
            });
        }, 200);

        setTimeout(() => {
            onComplete();
        }, 6000);
    };

    useEffect(() => {
        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
            if (audioContext && audioContext.state !== 'closed') audioContext.close();
        }
    }, []);

    return (
        <div
            className="w-full h-full flex flex-col items-center justify-center overflow-hidden relative"
            style={{
                background: 'radial-gradient(ellipse at center, #1a0a15 0%, #0d0510 50%, #000000 100%)'
            }}
        >
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Warm glow from candles */}
                {!candlesBlown && (
                    <motion.div
                        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(255,200,100,0.3) 0%, transparent 70%)',
                            filter: 'blur(40px)'
                        }}
                        animate={{
                            opacity: [0.4, 0.6, 0.4],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                )}
            </div>

            {/* Sparkles when blown */}
            <AnimatePresence>
                {candlesBlown && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0"
                    >
                        <Sparkles count={50} color="#FFD700" size={12} />
                        <Sparkles count={30} color="#FF6B6B" size={10} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Instructions */}
            {!candlesBlown && (
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-16 text-center z-20 px-4"
                >
                    <motion.h2
                        className="text-4xl font-cursive text-gold mb-4"
                        style={{ textShadow: '0 0 20px rgba(212,175,55,0.5)' }}
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        تمني أمنية 🌟
                    </motion.h2>

                    <div className="flex flex-col gap-3 items-center">
                        {micPermission === null && (
                            <motion.button
                                onClick={startListening}
                                className="px-6 py-3 bg-burgundy/60 border border-gold/40 rounded-full flex items-center gap-3 text-cream hover:bg-burgundy/80 transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Mic size={20} />
                                <span className="font-serif">فعّل الميكروفون للنفخ</span>
                            </motion.button>
                        )}
                        {micPermission === false && (
                            <motion.button
                                onClick={manualBlow}
                                className="px-6 py-3 bg-burgundy/60 border border-gold/40 rounded-full flex items-center gap-3 text-cream hover:bg-burgundy/80 transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <MicOff size={20} />
                                <span className="font-serif">اضغط للنفخ</span>
                            </motion.button>
                        )}
                        {micPermission === true && (
                            <motion.p
                                className="text-gold/80 font-serif"
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                انفخ في الميكروفون... 💨
                            </motion.p>
                        )}

                        {/* Manual click option always available */}
                        {micPermission !== null && (
                            <motion.button
                                onClick={manualBlow}
                                className="text-cream/50 text-sm flex items-center gap-2 hover:text-cream transition-colors"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                            >
                                <MousePointer2 size={14} />
                                <span>أو اضغط على الكعكة</span>
                            </motion.button>
                        )}
                    </div>
                </motion.div>
            )}

            {/* The Cake - Scaled Up & Enhanced */}
            <motion.div
                className="relative z-10 cursor-pointer mt-10"
                onClick={!candlesBlown ? manualBlow : undefined}
                whileHover={!candlesBlown ? { scale: 1.02 } : {}}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
            >
                {/* Plate - Larger */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[500px] h-12 bg-gradient-to-b from-gray-200 to-gray-400 rounded-[100%] opacity-80 blur-sm shadow-2xl" />

                {/* Cake Base - Bottom Layer (Huge) */}
                <div
                    className="w-96 h-28 rounded-xl relative mx-auto"
                    style={{
                        background: 'linear-gradient(180deg, #5D4037 0%, #3E2723 60%, #281815 100%)',
                        boxShadow: 'inset 0 -10px 20px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.5)'
                    }}
                >
                    {/* Rich Chocolate Texture */}
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>

                    {/* Fancy Drips */}
                    <div className="absolute -top-3 w-full flex justify-around px-2 drop-shadow-lg">
                        {[1, 2, 3, 4, 5, 6, 7].map((_, i) => (
                            <div
                                key={i}
                                className="w-8 rounded-b-full bg-gradient-to-b from-pink-300 to-pink-500"
                                style={{
                                    height: 15 + Math.random() * 20,
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Cake Middle Layer (Larger) */}
                <div
                    className="w-80 h-24 rounded-xl relative mx-auto -mt-6"
                    style={{
                        background: 'linear-gradient(180deg, #D7CCC8 0%, #A1887F 50%, #5D4037 100%)',
                        boxShadow: 'inset 0 -5px 10px rgba(0,0,0,0.3)'
                    }}
                >
                    {/* Texture */}
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '8px 8px' }}></div>
                    {/* Cream filling line */}
                    <div className="absolute top-1/2 left-0 right-0 h-3 bg-cream/60 blur-[1px]" />
                </div>

                {/* Cake Top Layer (Larger) */}
                <div
                    className="w-64 h-20 rounded-xl relative mx-auto -mt-5"
                    style={{
                        background: 'linear-gradient(180deg, #F8BBD0 0%, #F48FB1 50%, #C2185B 100%)',
                        boxShadow: 'inset 0 4px 8px rgba(255,255,255,0.4), inset 0 -5px 10px rgba(0,0,0,0.2)'
                    }}
                >
                    {/* Frosting Swirls Pattern */}
                    <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==')]"></div>

                    {/* Frosting Top Surface - 3D Perspective */}
                    <div
                        className="absolute -top-8 left-1/2 -translate-x-1/2 w-68 h-16 rounded-[100%]"
                        style={{
                            width: '110%',
                            background: 'radial-gradient(ellipse at center, #FFEBEE 0%, #F8BBD0 100%)',
                            boxShadow: '0 4px 15px rgba(233,30,99,0.3), inset 0 5px 10px rgba(255,255,255,0.8)'
                        }}
                    />
                </div>

                {/* Birthday Text on Cake */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
                    <span
                        className="font-cursive text-3xl whitespace-nowrap drop-shadow-md"
                        style={{
                            color: '#FFD700',
                            textShadow: '0 2px 4px rgba(0,0,0,0.8), 0 0 10px rgba(255,215,0,0.5)'
                        }}
                    >
                        عيد ميلاد سعيد
                    </span>
                </div>

                {/* Candles - Number 18 */}
                <div className="absolute -top-48 left-0 right-0 flex justify-center gap-6 z-20">
                    {/* Number 8 Candle (Placed first for RTL) */}
                    <div className="relative group hover:scale-110 transition-transform duration-300">
                        {/* Flame Positioned on top of 8 */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 scale-125">
                            <CandleFlame isBlown={candlesBlown} showSmoke={showSmoke} delay={0.1} />
                        </div>
                        {/* The Number 8 - Bigger & Glossier */}
                        <div className="text-[10rem] font-bold font-serif relative leading-none"
                            style={{
                                color: '#26A69A',
                                textShadow: '4px 4px 0px #004D40, 8px 8px 15px rgba(0,0,0,0.5)',
                                WebkitTextStroke: '3px #E0F2F1'
                            }}>
                            8
                            {/* Shiny gloss overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-80 rounded-lg pointer-events-none mix-blend-overlay"></div>
                        </div>
                    </div>

                    {/* Number 1 Candle (Placed second for RTL) */}
                    <div className="relative group hover:scale-110 transition-transform duration-300">
                        {/* Flame Positioned on top of 1 */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 scale-125">
                            <CandleFlame isBlown={candlesBlown} showSmoke={showSmoke} delay={0} />
                        </div>
                        {/* The Number 1 - Bigger & Glossier */}
                        <div className="text-[10rem] font-bold font-serif relative leading-none"
                            style={{
                                color: '#EF5350',
                                textShadow: '4px 4px 0px #B71C1C, 8px 8px 15px rgba(0,0,0,0.5)',
                                WebkitTextStroke: '3px #FFEBEE'
                            }}>
                            1
                            {/* Shiny gloss overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-80 rounded-lg pointer-events-none mix-blend-overlay"></div>
                        </div>
                    </div>
                </div>

                {/* Decorative elements on cake - More Premium */}
                <div className="absolute bottom-16 left-2 text-3xl animate-bounce" style={{ animationDuration: '3s' }}>🍓</div>
                <div className="absolute bottom-16 right-2 text-3xl animate-bounce" style={{ animationDuration: '3.5s' }}>🍓</div>
                <div className="absolute bottom-24 left-6 text-2xl animate-pulse">🌸</div>
                <div className="absolute bottom-24 right-6 text-2xl animate-pulse">🌸</div>
                <div className="absolute -top-4 left-10 text-4xl drop-shadow-lg">🍒</div>
                <div className="absolute -top-4 right-10 text-4xl drop-shadow-lg">🍒</div>
            </motion.div>

            {/* Final Message */}
            <AnimatePresence>
                {candlesBlown && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center z-30 bg-black/50 backdrop-blur-sm"
                    >
                        <div className="text-center px-6 max-w-2xl">
                            <motion.h1
                                className="text-5xl md:text-7xl font-cursive mb-6"
                                style={{
                                    color: '#D4AF37',
                                    textShadow: '0 0 30px rgba(212,175,55,0.6), 0 5px 10px rgba(0,0,0,0.5)'
                                }}
                                initial={{ y: 30 }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.5, type: "spring" }}
                            >
                                18 سنه من عمرك تمت 🎂
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                            >
                                <p className="text-cream text-lg md:text-xl font-serif leading-relaxed mb-4">
                                    كنت محظوظ ان عرفتك لسنه منهم
                                </p>
                                <p className="text-cream/80 text-base md:text-lg font-serif leading-relaxed mb-4 italic">
                                    Every time you gave me trust, care, and shared every detail of your day throughout this year, I've owed you so much love and appreciation.
                                </p>
                                <p className="text-gold text-xl md:text-2xl font-serif leading-relaxed mb-8">
                                    عقبال ال ١٠٠ سنه من عمرك وانت كل يوم اقرب لكل حاجه بتتمنيها وبتحبيها ♥️
                                </p>

                                <div className="max-h-60 overflow-y-auto mt-4 pr-2 custom-scrollbar">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gold/80 font-serif">
                                        {Array.from({ length: 100 }, (_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 1.5 + (i * 0.02) }}
                                                className="bg-burgundy/30 rounded px-2 py-1 border border-gold/10"
                                            >
                                                {i + 1}. بحبك ❤️
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BirthdayCake;
