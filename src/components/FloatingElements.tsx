import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingElements: React.FC = () => {
    // Generate random particles with different types
    const elements = useMemo(() => {
        const items: Array<{
            id: number;
            type: 'sparkle' | 'heart' | 'star' | 'balloon' | 'petal';
            x: number;
            y: number;
            size: number;
            delay: number;
            duration: number;
            color: string;
        }> = [];

        const colors = {
            sparkle: ['#D4AF37', '#FFD700', '#FFC107', '#FFEB3B'],
            heart: ['#FF6B6B', '#E91E63', '#F06292', '#FF4081'],
            star: ['#FFD700', '#FFC107', '#FFE082', '#FFECB3'],
            balloon: ['#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3'],
            petal: ['#FFCDD2', '#F8BBD9', '#E1BEE7', '#FCE4EC']
        };

        // Sparkles - 25 particles
        for (let i = 0; i < 25; i++) {
            items.push({
                id: i,
                type: 'sparkle',
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 8 + 4,
                delay: Math.random() * 5,
                duration: Math.random() * 4 + 4,
                color: colors.sparkle[Math.floor(Math.random() * colors.sparkle.length)]
            });
        }

        // Hearts - 15 particles
        for (let i = 25; i < 40; i++) {
            items.push({
                id: i,
                type: 'heart',
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 16 + 12,
                delay: Math.random() * 6,
                duration: Math.random() * 5 + 5,
                color: colors.heart[Math.floor(Math.random() * colors.heart.length)]
            });
        }

        // Stars - 12 particles
        for (let i = 40; i < 52; i++) {
            items.push({
                id: i,
                type: 'star',
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 14 + 10,
                delay: Math.random() * 4,
                duration: Math.random() * 4 + 3,
                color: colors.star[Math.floor(Math.random() * colors.star.length)]
            });
        }

        // Balloons - 8 particles
        for (let i = 52; i < 60; i++) {
            items.push({
                id: i,
                type: 'balloon',
                x: Math.random() * 100,
                y: 100 + Math.random() * 20,
                size: Math.random() * 20 + 25,
                delay: Math.random() * 8,
                duration: Math.random() * 8 + 12,
                color: colors.balloon[Math.floor(Math.random() * colors.balloon.length)]
            });
        }

        // Petals - 20 particles
        for (let i = 60; i < 80; i++) {
            items.push({
                id: i,
                type: 'petal',
                x: Math.random() * 100,
                y: -10 - Math.random() * 10,
                size: Math.random() * 12 + 8,
                delay: Math.random() * 10,
                duration: Math.random() * 6 + 8,
                color: colors.petal[Math.floor(Math.random() * colors.petal.length)]
            });
        }

        return items;
    }, []);

    const renderElement = (element: typeof elements[0]) => {
        switch (element.type) {
            case 'sparkle':
                return (
                    <motion.div
                        key={element.id}
                        className="absolute rounded-full"
                        style={{
                            left: `${element.x}%`,
                            top: `${element.y}%`,
                            width: element.size,
                            height: element.size,
                            backgroundColor: element.color,
                            boxShadow: `0 0 ${element.size * 2}px ${element.color}, 0 0 ${element.size * 4}px ${element.color}40`
                        }}
                        animate={{
                            y: [0, -80, 0],
                            scale: [0, 1, 0.5, 1, 0],
                            opacity: [0, 1, 0.8, 1, 0],
                            rotate: [0, 180, 360]
                        }}
                        transition={{
                            duration: element.duration,
                            repeat: Infinity,
                            delay: element.delay,
                            ease: "easeInOut"
                        }}
                    />
                );

            case 'heart':
                return (
                    <motion.div
                        key={element.id}
                        className="absolute"
                        style={{
                            left: `${element.x}%`,
                            top: `${element.y}%`,
                            fontSize: element.size,
                            color: element.color,
                            textShadow: `0 0 10px ${element.color}60`
                        }}
                        animate={{
                            y: [0, -120, 0],
                            x: [0, Math.random() * 40 - 20, 0],
                            scale: [0.5, 1.2, 0.8, 1, 0.5],
                            opacity: [0, 0.9, 0.7, 0.9, 0],
                            rotate: [0, 15, -15, 0]
                        }}
                        transition={{
                            duration: element.duration,
                            repeat: Infinity,
                            delay: element.delay,
                            ease: "easeInOut"
                        }}
                    >
                        ❤️
                    </motion.div>
                );

            case 'star':
                return (
                    <motion.div
                        key={element.id}
                        className="absolute"
                        style={{
                            left: `${element.x}%`,
                            top: `${element.y}%`,
                            fontSize: element.size,
                            filter: `drop-shadow(0 0 8px ${element.color})`
                        }}
                        animate={{
                            scale: [0.5, 1.3, 0.8, 1.2, 0.5],
                            opacity: [0.3, 1, 0.6, 1, 0.3],
                            rotate: [0, 72, 144, 216, 288, 360]
                        }}
                        transition={{
                            duration: element.duration,
                            repeat: Infinity,
                            delay: element.delay,
                            ease: "easeInOut"
                        }}
                    >
                        ⭐
                    </motion.div>
                );

            case 'balloon':
                return (
                    <motion.div
                        key={element.id}
                        className="absolute"
                        style={{
                            left: `${element.x}%`,
                            top: `${element.y}%`,
                            fontSize: element.size,
                            filter: `drop-shadow(2px 4px 6px rgba(0,0,0,0.3))`
                        }}
                        animate={{
                            y: [0, -window.innerHeight - 100],
                            x: [0, Math.sin(element.id) * 50, 0, Math.sin(element.id + 1) * -50, 0],
                            rotate: [-5, 5, -5]
                        }}
                        transition={{
                            y: { duration: element.duration, repeat: Infinity, delay: element.delay, ease: "linear" },
                            x: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                            rotate: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                        }}
                    >
                        🎈
                    </motion.div>
                );

            case 'petal':
                return (
                    <motion.div
                        key={element.id}
                        className="absolute"
                        style={{
                            left: `${element.x}%`,
                            top: `${element.y}%`,
                            fontSize: element.size,
                            opacity: 0.8
                        }}
                        animate={{
                            y: [0, window.innerHeight + 100],
                            x: [0, Math.sin(element.id) * 100, Math.cos(element.id) * 50, 0],
                            rotate: [0, 360, 720, 1080]
                        }}
                        transition={{
                            y: { duration: element.duration, repeat: Infinity, delay: element.delay, ease: "linear" },
                            x: { duration: element.duration, repeat: Infinity, delay: element.delay, ease: "easeInOut" },
                            rotate: { duration: element.duration, repeat: Infinity, delay: element.delay, ease: "linear" }
                        }}
                    >
                        🌸
                    </motion.div>
                );
        }
    };

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-burgundy/5" />

            {/* Floating elements */}
            {elements.map(renderElement)}

            {/* Ambient glow spots */}
            <motion.div
                className="absolute w-96 h-96 rounded-full opacity-20"
                style={{
                    background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
                    left: '10%',
                    top: '20%',
                    filter: 'blur(40px)'
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.25, 0.1]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute w-80 h-80 rounded-full opacity-15"
                style={{
                    background: 'radial-gradient(circle, #E91E63 0%, transparent 70%)',
                    right: '15%',
                    bottom: '30%',
                    filter: 'blur(40px)'
                }}
                animate={{
                    scale: [1.1, 0.9, 1.1],
                    opacity: [0.15, 0.25, 0.15]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
        </div>
    );
};

export default FloatingElements;
