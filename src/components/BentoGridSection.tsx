'use client'

import { BentoCard } from './BentoCard'
import { ScrollReveal } from './ScrollReveal'
import { Wand2, Zap, Play } from 'lucide-react'

export function BentoGridSection() {
    return (
        <section id="work" className="relative py-24 px-6 md:px-12">
            <div className="container mx-auto max-w-6xl">
                <ScrollReveal>
                    <div className="mb-16 text-center">
                        <h2 className="headline text-4xl md:text-6xl text-white mb-4">Our Projects</h2>
                        <div className="h-1 w-24 bg-[#BD24DF] mx-auto rounded-full" />
                        <span className="font-mono-tech mt-4 block text-xs tracking-[0.2em] text-[#A1A1AA] uppercase">
                            Featured
                        </span>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
                    {/* Card 1: IA (Large) */}
                    <div className="col-span-1 md:col-span-2 row-span-2">
                        <BentoCard size="large" className="h-fullflex flex-col justify-between">
                            <div className="flex justify-between items-start mb-8">
                                <span className="font-mono-tech text-xs text-[#A1A1AA]">01</span>
                                <Wand2 className="text-[#BD24DF]" size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">Moteurs de Génération Custom</h3>
                                <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
                                    Développement de modèles d'images exclusifs à votre marque pour une cohérence infinie.
                                </p>
                                <div className="flex items-end justify-between">
                                    <span className="headline text-6xl text-white/5 font-bold">IA</span>
                                    <div className="h-[200px] w-full absolute bottom-0 right-0 bg-gradient-to-t from-[#BD24DF]/10 to-transparent pointer-events-none" />
                                </div>
                            </div>
                        </BentoCard>
                    </div>

                    {/* Card 2: Branding (Medium) */}
                    <div className="col-span-1 row-span-2">
                        <BentoCard size="medium" className="h-full flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-8">
                                <span className="font-mono-tech text-xs text-[#A1A1AA]">02</span>
                                <Zap className="text-[#4D5DFB]" size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">Branding Magnétique</h3>
                                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                                    Des identités visuelles conçues pour l'ère du numérique.
                                </p>
                                <span className="block mt-4 headline text-6xl text-white/5 font-bold">28</span>
                            </div>
                        </BentoCard>
                    </div>

                    {/* Card 3: Video (Square/Small) */}
                    <div className="col-span-1 row-span-1">
                        <BentoCard size="square" className="h-full flex flex-col justify-between bg-black/40">
                            <div className="flex justify-between items-start">
                                <span className="font-mono-tech text-xs text-[#A1A1AA]">03</span>
                                <span className="text-white text-xs border border-white/20 px-2 py-1 rounded-full">Video</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Production</h3>
                                <span className="block headline text-4xl text-white/5 font-bold mt-2">14</span>
                            </div>
                        </BentoCard>
                    </div>

                    {/* Card 4: Motion (Square/Highlight) */}
                    <div className="col-span-1 row-span-2 relative">
                        {/* Neon frame effect */}
                        <div className="absolute -inset-[1px] rounded-[24px] bg-gradient-to-b from-[#ff8a00] to-[#e52e71] opacity-50 blur-sm pointer-events-none z-0"></div>
                        <BentoCard size="medium" className="h-full flex flex-col justify-between !bg-[#000000]/90 relative z-10 !border-0">
                            <div className="flex justify-between items-start mb-8">
                                <span className="font-mono-tech text-xs text-[#A1A1AA]">04</span>
                                <Play className="text-white" size={24} />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold text-white mb-2">Motion 4.0</h3>
                                <p className="text-[#A1A1AA] text-xs uppercase tracking-widest mb-1">14 Awards</p>
                                <div className="my-2 h-[1px] w-full bg-white/10"></div>
                                <p className="text-white text-sm font-medium">PROJECTS <br /><span className="text-2xl font-bold text-[#A1A1AA]">38</span></p>
                            </div>
                        </BentoCard>
                    </div>

                    {/* Card 5: Empty filler 1 */}
                    <div className="col-span-1 row-span-1">
                        <BentoCard size="square" className="h-full flex flex-col justify-between opacity-50">
                            <span className="font-mono-tech text-xs text-[#A1A1AA]">05</span>
                            <h3 className="text-lg font-bold text-white/40">Live Action</h3>
                            <span className="block headline text-4xl text-white/5 font-bold">65</span>
                        </BentoCard>
                    </div>

                </div>
            </div>
        </section>
    )
}
