'use client'

import { motion } from 'framer-motion'
import { GlowButton } from './GlowButton'
import { ScrollReveal } from './ScrollReveal'

export function HeroSection() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20 pb-10">
            {/* Background Neon Number (13/VISUALL stylized) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span
                    className="headline text-[25vw] leading-none text-transparent opacity-10"
                    style={{
                        WebkitTextStroke: '2px rgba(255, 255, 255, 0.2)',
                    }}
                >
                    13
                </span>
                {/* Neon glow effect behind */}
                <div className="absolute h-[40vw] w-[40vw] rounded-full bg-[#4D5DFB] opacity-20 blur-[120px]" />
            </div>

            <div className="container relative z-10 mx-auto max-w-5xl text-center">
                <ScrollReveal>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="mb-6 inline-flex flex-col items-center"
                    >
                        <span className="font-mono-tech mb-4 text-xs tracking-[0.2em] text-[#4D5DFB] uppercase">
                            Studio Thirteen • VFX Production
                        </span>
                        <h1 className="headline text-6xl md:text-8xl lg:text-9xl leading-tight text-white mb-2">
                            Redefining <br />
                            <span className="gradient-text">Visuals</span>
                        </h1>
                    </motion.div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-[#A1A1AA] leading-relaxed">
                        Nous ne créons pas seulement des images. Nous entraînons votre futur visuel.
                        Une synergie unique entre direction artistique humaine et puissance générative.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.4} className="mt-12 flex justify-center gap-4">
                    {/* Social Icons Placeholder style */}
                    <div className="flex items-center gap-6 absolute bottom-0 left-1/2 -translate-x-1/2 md:static md:translate-x-0">
                        {/* This could be social icons or scroll down indicator */}
                    </div>

                    <GlowButton onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
                        Initialiser la vision
                    </GlowButton>
                </ScrollReveal>
            </div>

            {/* Decorative lines */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ffffff10] to-transparent"></div>
        </section>
    )
}
