'use client'

import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

type GlowButtonProps = {
    children: ReactNode
    className?: string
    onClick?: () => void
}

export function GlowButton({ children, className = '', onClick }: GlowButtonProps) {
    return (
        <motion.button
            className={`relative overflow-hidden rounded-full bg-gradient-to-r from-[#4D5DFB] to-[#BD24DF] px-8 py-4 font-semibold text-white ${className}`}
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
        >
            {/* Glow effect on hover */}
            <motion.div
                className="pointer-events-none absolute inset-0 rounded-full"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                    background: 'linear-gradient(135deg, #4D5DFB, #BD24DF)',
                    filter: 'blur(20px)',
                    transform: 'translateY(50%)',
                }}
            />
            <span className="relative z-10">{children}</span>
        </motion.button>
    )
}
