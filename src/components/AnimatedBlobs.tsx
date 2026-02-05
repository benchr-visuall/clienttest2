'use client'

import { motion } from 'framer-motion'

export function AnimatedBlobs() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            {/* Blue blob */}
            <motion.div
                className="absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-30"
                style={{
                    background: 'radial-gradient(circle, #4D5DFB 0%, transparent 70%)',
                    filter: 'blur(80px)',
                }}
                animate={{
                    x: [0, 100, 50, 0],
                    y: [0, 50, 100, 0],
                    scale: [1, 1.1, 0.95, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
            />
            {/* Magenta blob */}
            <motion.div
                className="absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full opacity-25"
                style={{
                    background: 'radial-gradient(circle, #BD24DF 0%, transparent 70%)',
                    filter: 'blur(80px)',
                }}
                animate={{
                    x: [0, -80, -40, 0],
                    y: [0, 80, 40, 0],
                    scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
            />
            {/* Secondary blue blob bottom */}
            <motion.div
                className="absolute -bottom-1/4 left-1/3 h-[400px] w-[400px] rounded-full opacity-20"
                style={{
                    background: 'radial-gradient(circle, #4D5DFB 0%, transparent 70%)',
                    filter: 'blur(60px)',
                }}
                animate={{
                    x: [0, 60, -30, 0],
                    y: [0, -40, -80, 0],
                    scale: [1, 1.15, 0.9, 1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
            />
        </div>
    )
}
