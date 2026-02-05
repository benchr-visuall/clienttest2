'use client'

import { useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

type BentoCardProps = {
    children: ReactNode
    className?: string
    size?: 'large' | 'medium' | 'square'
}

export function BentoCard({ children, className = '', size = 'medium' }: BentoCardProps) {
    const cardRef = useRef<HTMLDivElement>(null)
    const [rotateX, setRotateX] = useState(0)
    const [rotateY, setRotateY] = useState(0)
    const [isHovered, setIsHovered] = useState(false)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return

        const rect = cardRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const mouseX = e.clientX - centerX
        const mouseY = e.clientY - centerY

        const rotateXValue = (mouseY / (rect.height / 2)) * -8
        const rotateYValue = (mouseX / (rect.width / 2)) * 8

        setRotateX(rotateXValue)
        setRotateY(rotateYValue)
    }

    const handleMouseLeave = () => {
        setRotateX(0)
        setRotateY(0)
        setIsHovered(false)
    }

    const sizeClasses = {
        large: 'col-span-2 row-span-2',
        medium: 'col-span-1 row-span-2',
        square: 'col-span-1 row-span-1',
    }

    return (
        <motion.div
            ref={cardRef}
            className={`glass-card relative overflow-hidden p-6 ${sizeClasses[size]} ${className}`}
            data-cursor="pointer"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px',
            }}
            animate={{
                rotateX,
                rotateY,
                scale: isHovered ? 1.02 : 1,
            }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
            }}
        >
            {/* Gradient border on hover */}
            <motion.div
                className="pointer-events-none absolute inset-0 rounded-[24px]"
                style={{
                    background:
                        'linear-gradient(135deg, transparent, transparent 40%, #4D5DFB 50%, #BD24DF 60%, transparent 70%, transparent)',
                    backgroundSize: '200% 200%',
                    padding: '1px',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'xor',
                    WebkitMaskComposite: 'xor',
                }}
                animate={{
                    backgroundPosition: isHovered ? ['0% 0%', '200% 200%'] : '0% 0%',
                    opacity: isHovered ? 1 : 0,
                }}
                transition={{
                    backgroundPosition: {
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'linear',
                    },
                    opacity: { duration: 0.3 },
                }}
            />
            <motion.div
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ z: isHovered ? 20 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
                {children}
            </motion.div>
        </motion.div>
    )
}
