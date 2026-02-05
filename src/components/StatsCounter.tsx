'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

type StatsCounterProps = {
    value: string
    label: string
    prefix?: string
    suffix?: string
}

export function StatsCounter({ value, label, prefix = '', suffix = '' }: StatsCounterProps) {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })
    const [displayValue, setDisplayValue] = useState('0')

    useEffect(() => {
        if (!isInView) return

        // Handle special characters like ∞
        if (value === '∞' || isNaN(Number(value))) {
            setDisplayValue(value)
            return
        }

        const targetValue = parseInt(value, 10)
        const duration = 2000
        const steps = 60
        const stepDuration = duration / steps
        let currentStep = 0

        const timer = setInterval(() => {
            currentStep++
            const progress = currentStep / steps
            const easedProgress = 1 - Math.pow(1 - progress, 3) // easeOutCubic
            const currentValue = Math.floor(easedProgress * targetValue)
            setDisplayValue(currentValue.toString())

            if (currentStep >= steps) {
                clearInterval(timer)
                setDisplayValue(targetValue.toString())
            }
        }, stepDuration)

        return () => clearInterval(timer)
    }, [isInView, value])

    return (
        <motion.div
            ref={ref}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
        >
            <div className="headline gradient-text mb-2 text-5xl md:text-7xl">
                {prefix}
                {displayValue}
                {suffix}
            </div>
            <p className="font-mono-tech text-sm uppercase tracking-wider text-[#A1A1AA]">{label}</p>
        </motion.div>
    )
}
