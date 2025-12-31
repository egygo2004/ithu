import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sparkles from './Sparkles';

interface GreetingCardProps {
    onOpen: () => void;
}

const GreetingCard: React.FC<GreetingCardProps> = ({ onOpen }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showSparkles, setShowSparkles] = useState(false);

    const handleOpen = () => {
        setIsOpen(true);
        setShowSparkles(true);
        // Delay the transition to Act 2 to allow the open animation to play
        setTimeout(() => {
            onOpen();
        }, 2500);
    };

    return (
        <div className="w-full h-full flex items-center justify-center perspective-[2000px] relative">
            {/* Ambient Background Glow */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/10 blur-[100px]" />
            </motion.div>

            {/* Sparkles on open */}
            <AnimatePresence>
                {showSparkles && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50"
                    >
                        <Sparkles count={40} color="#D4AF37" size={10} />
                        <Sparkles count={20} color="#FFD700" size={8} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* The Card */}
            <motion.div
                className="relative w-[420px] h-[600px] preserve-3d cursor-pointer"
                initial={{ rotateY: 0, scale: 0.7, opacity: 0 }}
                animate={{
                    rotateY: isOpen ? -180 : 0,
                    scale: isOpen ? 1.05 : 0.95,
                    opacity: 1
                }}
                transition={{
                    duration: 1.8,
                    type: "spring",
                    stiffness: 35,
                    damping: 15
                }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Golden Glow Ring around card */}
                <motion.div
                    className="absolute -inset-4 rounded-2xl pointer-events-none"
                    style={{
                        background: 'linear-gradient(45deg, #D4AF37, #FFD700, #D4AF37, #B8860B)',
                        backgroundSize: '400% 400%',
                        filter: 'blur(15px)',
                        opacity: 0.4
                    }}
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Front of Card (Cover) */}
                <div
                    className="absolute inset-0 backface-hidden rounded-xl shadow-2xl flex flex-col items-center justify-center overflow-hidden"
                    style={{
                        backfaceVisibility: 'hidden',
                        background: 'linear-gradient(145deg, #8B0036 0%, #6B002A 50%, #4A001D 100%)'
                    }}
                >
                    {/* Ornamental Border */}
                    <div className="absolute inset-2 border-[3px] border-gold/60 rounded-lg" />
                    <div className="absolute inset-4 border border-gold/30 rounded-lg" />

                    {/* Corner Ornaments */}
                    {['top-4 left-4', 'top-4 right-4 rotate-90', 'bottom-4 left-4 -rotate-90', 'bottom-4 right-4 rotate-180'].map((pos, i) => (
                        <div key={i} className={`absolute ${pos} text-gold/70 text-2xl`}>
                            ❧
                        </div>
                    ))}

                    {/* Texture overlay - paper grain effect */}
                    <div
                        className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`
                        }}
                    />

                    <div className="text-center p-8 z-10 relative">
                        {/* Decorative Line */}
                        <motion.div
                            className="flex items-center justify-center gap-3 mb-4"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <span className="text-gold/60">✦</span>
                            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                            <span className="text-gold/60">✦</span>
                        </motion.div>

                        <motion.p
                            className="text-gold/80 font-serif tracking-[0.3em] uppercase text-xs mb-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            A Special Invitation
                        </motion.p>

                        <motion.h1
                            className="text-7xl text-gold font-cursive mb-6"
                            style={{
                                textShadow: '0 0 20px rgba(212,175,55,0.5), 0 0 40px rgba(212,175,55,0.3), 0 4px 8px rgba(0,0,0,0.5)'
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7, type: "spring" }}
                        >
                            For Mary
                        </motion.h1>

                        {/* Decorative Line */}
                        <motion.div
                            className="flex items-center justify-center gap-3 mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                        >
                            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-gold/60" />
                            <span className="text-gold/60">❦</span>
                            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-gold/60" />
                        </motion.div>
                    </div>

                    {/* Wax Seal Button */}
                    <motion.button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleOpen();
                        }}
                        className="relative group z-20"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1 }}
                    >
                        {/* Seal glow */}
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: 'radial-gradient(circle, rgba(220,20,60,0.6) 0%, transparent 70%)',
                                filter: 'blur(10px)'
                            }}
                            animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />

                        {/* Wax Seal */}
                        <div
                            className="w-28 h-28 rounded-full shadow-xl flex items-center justify-center relative overflow-hidden"
                            style={{
                                background: 'linear-gradient(145deg, #DC143C 0%, #8B0000 50%, #5C0000 100%)',
                                boxShadow: '0 8px 32px rgba(139,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.2)'
                            }}
                        >
                            {/* Inner ring */}
                            <div className="w-22 h-22 border-2 border-red-900/40 rounded-full flex items-center justify-center absolute inset-2">
                                <div className="w-18 h-18 border border-red-900/20 rounded-full absolute inset-1" />
                            </div>

                            {/* Letter M */}
                            <span
                                className="font-cursive font-bold text-4xl relative z-10"
                                style={{
                                    color: '#D4AF37',
                                    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                                }}
                            >
                                M
                            </span>
                        </div>

                        {/* Hover text */}
                        <motion.span
                            className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-gold/60 text-xs tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-serif"
                        >
                            CLICK TO OPEN
                        </motion.span>
                    </motion.button>

                    {/* Bottom Flourish */}
                    <motion.div
                        className="absolute bottom-6 text-gold/40 text-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.3 }}
                    >
                        ═══════════════════
                    </motion.div>
                </div>

                {/* Inside Left (Back of Cover) - Visible when open */}
                <div
                    className="absolute inset-0 backface-hidden rounded-xl shadow-xl flex items-center justify-center"
                    style={{
                        transform: 'rotateY(180deg)',
                        backfaceVisibility: 'hidden',
                        background: 'linear-gradient(145deg, #FDF8E1 0%, #F5EED6 50%, #EDE4C8 100%)'
                    }}
                >
                    {/* Decorative Border */}
                    <div className="absolute inset-3 border-2 border-gold/40 rounded-lg" />
                    <div className="absolute inset-5 border border-burgundy/20 rounded-lg" />

                    {/* Corner roses */}
                    {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos, i) => (
                        <div key={i} className={`absolute ${pos} text-2xl opacity-60`}>🌹</div>
                    ))}

                    <div className="text-center p-10 max-w-xs">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="text-gold/60 text-2xl mb-4">✨</div>
                            <p className="font-serif text-burgundy text-xl italic leading-relaxed">
                                "Count your life by smiles, not tears.<br />
                                Count your age by friends, not years."
                            </p>
                            <div className="mt-6 flex items-center justify-center gap-2">
                                <div className="w-12 h-[1px] bg-burgundy/30" />
                                <span className="text-burgundy/50 text-sm">❤</span>
                                <div className="w-12 h-[1px] bg-burgundy/30" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default GreetingCard;
