import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sparkles from './Sparkles';

// Load images dynamically
const modules = import.meta.glob('../assets/memories/*.jpg', { eager: true });
const images = Object.values(modules).map((mod: any) => mod.default);

interface MemoryEnvelopesProps {
    onComplete: () => void;
}

const MemoryEnvelopes: React.FC<MemoryEnvelopesProps> = ({ onComplete }) => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedText, setSelectedText] = useState<string>("");
    const [openedEnvelopes, setOpenedEnvelopes] = useState<Set<number>>(new Set());

    // Use 11 images matching 11 messages
    const envelopes = images.slice(0, 11);

    const messages = [
        "من احلي الصور اللي شوفتك فيها وبحب ضحكتك فيها ربنا يديمها عليكي 💎",
        "اول مره قلتي ليا فيها اختار معاكي هتلبسي ايه يااا ماااري ☀️",
        "احلي صوره ليكي بدون مقارنه 🌟",
        "The innocent eyes of the gazelle that I have always loved 🍬",
        "ماري وهي قاعده مؤدبه عامله نفسها مش واخده بالها من انها احلي بنت بغمازه وحده 💕",
        "دي كانت تحفه ف حطيتها - هعتب البوسه دي ليا 🙏",
        "يعني شكلك كتكوت ف حطيتها 🎉",
        "الاوت فيت هنا 10/10 نجمه 💗",
        "تحسها من 2017 - فرق ان في 2017 مكنش في بنت في الحلاوه دي 🎁",
        "ما بتحبينيش بس هنحطها وخلاص 📸",
        "شكلك شبه البطريق هنا بس الصوره تحفه بصراحه - مريم وليد تبطل تبوسك عشان بغيير 💖"
    ];

    const handleEnvelopeClick = (imgSrc: string, index: number) => {
        setSelectedImage(imgSrc);
        setSelectedText(messages[index] || "ذكريات جميلة 💝");
        setOpenedEnvelopes(prev => new Set([...prev, index]));
    };

    const handleCloseModal = () => {
        setSelectedImage(null);
        setSelectedText("");
    };

    return (
        <div className="relative w-full h-full min-h-screen overflow-y-auto"
            style={{
                background: 'linear-gradient(135deg, #FDF8E1 0%, #F5EED6 50%, #EDE4C8 100%)'
            }}
        >
            {/* Sparkles background */}
            <Sparkles count={30} color="#D4AF37" size={8} />

            {/* Header */}
            <motion.div
                className="text-center pt-8 pb-4 relative z-10"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-5xl font-cursive text-burgundy mb-2"
                    style={{ textShadow: '0 2px 10px rgba(139,0,54,0.2)' }}
                >
                    ذكرياتنا معاً
                </h2>
                <p className="text-burgundy/60 font-serif">اضغطي على الظروف لفتحها</p>
                <div className="flex items-center justify-center gap-3 mt-4">
                    <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-gold" />
                    <span className="text-gold">❤</span>
                    <div className="w-20 h-[1px] bg-gradient-to-l from-transparent to-gold" />
                </div>
            </motion.div>

            {/* Envelopes Grid */}
            <div className="container mx-auto px-6 pb-24">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {envelopes.map((src, index) => (
                        <motion.div
                            key={src}
                            className="relative cursor-pointer group"
                            initial={{ opacity: 0, y: 50, rotateX: -15 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ scale: 1.05, zIndex: 10 }}
                            onClick={() => handleEnvelopeClick(src, index)}
                        >
                            {/* Envelope Shadow */}
                            <div className="absolute inset-0 bg-black/10 rounded-lg transform translate-y-2 blur-md" />

                            {/* Envelope */}
                            <div
                                className="relative bg-cream rounded-lg overflow-hidden"
                                style={{
                                    boxShadow: '0 4px 20px rgba(139,0,54,0.15), inset 0 1px 0 rgba(255,255,255,0.6)'
                                }}
                            >
                                {/* Envelope Top Flap */}
                                <div
                                    className="absolute top-0 left-0 right-0 h-16 origin-top transition-transform duration-300 group-hover:rotate-x-[20deg]"
                                    style={{
                                        background: 'linear-gradient(180deg, #E8DCC8 0%, #DDD2BE 100%)',
                                        clipPath: 'polygon(0 0, 100% 0, 50% 100%)'
                                    }}
                                />

                                {/* Main Body */}
                                <div
                                    className="pt-12 pb-6 px-4 flex flex-col items-center"
                                    style={{
                                        background: 'linear-gradient(180deg, #FFF9ED 0%, #FDF5E6 100%)'
                                    }}
                                >
                                    {/* Wax Seal */}
                                    <motion.div
                                        className="absolute top-8 w-10 h-10 rounded-full flex items-center justify-center z-10"
                                        style={{
                                            background: 'linear-gradient(145deg, #DC143C 0%, #8B0000 100%)',
                                            boxShadow: '0 3px 10px rgba(139,0,0,0.4)'
                                        }}
                                        animate={openedEnvelopes.has(index) ? {} : {
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <span className="text-gold font-cursive text-lg">
                                            {openedEnvelopes.has(index) ? '✓' : '♥'}
                                        </span>
                                    </motion.div>

                                    {/* Photo Preview */}
                                    <div className="mt-8 w-full aspect-square rounded overflow-hidden border-4 border-white shadow-md">
                                        <img
                                            src={src}
                                            alt={`Memory ${index + 1}`}
                                            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                                        />
                                    </div>

                                    {/* Golden Ribbon */}
                                    <div className="absolute bottom-0 left-0 right-0 h-6"
                                        style={{
                                            background: 'linear-gradient(90deg, transparent 0%, #D4AF37 10%, #FFD700 50%, #D4AF37 90%, transparent 100%)'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Hover Label */}
                            <motion.div
                                className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-burgundy/60 text-xs font-serif opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                            >
                                ذكرى #{index + 1}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Photo Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseModal}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
                    >
                        {/* Modal Sparkles */}
                        <Sparkles count={25} color="#FFD700" size={8} />

                        <motion.div
                            initial={{ scale: 0.7, rotate: -5 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            className="relative max-w-2xl w-full bg-white p-6 pb-8 shadow-2xl"
                            style={{
                                transform: 'rotate(1deg)',
                                boxShadow: '0 25px 50px rgba(0,0,0,0.4)'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Polaroid style frame */}
                            <div className="border-8 border-white">
                                <img
                                    src={selectedImage}
                                    alt="Memory"
                                    className="w-full max-h-[50vh] object-contain"
                                />
                            </div>

                            {/* Message */}
                            <div className="mt-6 text-center">
                                <p className="font-cursive text-3xl text-burgundy leading-relaxed">
                                    {selectedText}
                                </p>
                            </div>

                            {/* Decorative tape effect */}
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-gold/40 rotate-2" />

                            {/* Close button */}
                            <motion.button
                                onClick={handleCloseModal}
                                className="absolute -top-5 -right-5 w-12 h-12 bg-burgundy text-white rounded-full flex items-center justify-center hover:bg-red-800 shadow-lg border-4 border-white"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                ✕
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Progress / Next Act Button */}
            <motion.div
                className="fixed bottom-8 left-0 right-0 flex justify-center z-40"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
            >
                <motion.button
                    onClick={onComplete}
                    className="px-10 py-4 bg-gradient-to-r from-burgundy to-red-800 text-cream font-serif text-lg rounded-full shadow-2xl flex items-center gap-3 group"
                    style={{
                        boxShadow: '0 10px 40px rgba(139,0,54,0.4)'
                    }}
                    whileHover={{ scale: 1.05, boxShadow: '0 15px 50px rgba(139,0,54,0.5)' }}
                    whileTap={{ scale: 0.98 }}
                >
                    <span>طفي الشموع يا ماري</span>
                    <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        🎂
                    </motion.span>
                </motion.button>
            </motion.div>
        </div>
    );
};

export default MemoryEnvelopes;
