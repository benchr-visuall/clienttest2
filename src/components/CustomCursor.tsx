'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
            setIsVisible(true)
        }

        const handleMouseEnter = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.dataset.cursor === 'pointer'
            ) {
                setIsHovering(true)
            }
        }

        const handleMouseLeave = () => {
            setIsHovering(false)
        }

        const handleMouseOut = () => {
            setIsVisible(false)
        }

        window.addEventListener('mousemove', updateMousePosition)
        document.addEventListener('mouseover', handleMouseEnter)
        document.addEventListener('mouseout', handleMouseLeave)
        document.addEventListener('mouseleave', handleMouseOut)

        return () => {
            window.removeEventListener('mousemove', updateMousePosition)
            document.removeEventListener('mouseover', handleMouseEnter)
            document.removeEventListener('mouseout', handleMouseLeave)
            document.removeEventListener('mouseleave', handleMouseOut)
        }
    }, [])

    if (typeof window === 'undefined') return null

    return (
        <>
            {/* Main cursor */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full mix-blend-difference"
                animate={{
                    x: mousePosition.x - (isHovering ? 24 : 12),
                    y: mousePosition.y - (isHovering ? 24 : 12),
                    width: isHovering ? 48 : 24,
                    height: isHovering ? 48 : 24,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 28,
                    mass: 0.5,
                }}
                style={{
                    background: isHovering
                        ? 'linear-gradient(135deg, #4D5DFB, #BD24DF)'
                        : 'rgba(255, 255, 255, 0.9)',
                }}
            />
            {/* Glow trail */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full"
                animate={{
                    x: mousePosition.x - 30,
                    y: mousePosition.y - 30,
                    opacity: isVisible ? 0.15 : 0,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 150,
                    damping: 15,
                    mass: 1,
                }}
                style={{
                    width: 60,
                    height: 60,
                    background: 'radial-gradient(circle, #4D5DFB 0%, transparent 70%)',
                    filter: 'blur(8px)',
                }}
            />
        </>
    )
}
