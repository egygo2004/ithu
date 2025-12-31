import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface SparklesProps {
    count?: number;
    color?: string;
    size?: number;
    className?: string;
}

const Sparkles: React.FC<SparklesProps> = ({
    count = 20,
    color = '#D4AF37',
    size = 6,
    className = ''
}) => {
    const sparkles = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * size + size / 2,
            delay: Math.random() * 3,
            duration: Math.random() * 2 + 1
        }));
    }, [count, size]);

    return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
            {sparkles.map((sparkle) => (
                <motion.div
                    key={sparkle.id}
                    className="absolute"
                    style={{
                        left: `${sparkle.x}%`,
                        top: `${sparkle.y}%`,
                        width: sparkle.size,
                        height: sparkle.size,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                        rotate: [0, 180, 360]
                    }}
                    transition={{
                        duration: sparkle.duration,
                        repeat: Infinity,
                        delay: sparkle.delay,
                        ease: "easeInOut"
                    }}
                >
                    {/* 4-pointed star shape */}
                    <svg viewBox="0 0 24 24" fill={color} className="w-full h-full">
                        <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

export default Sparkles;
