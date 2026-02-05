'use client'

import { StatsCounter } from './StatsCounter'
import { Monitor, PlayCircle, Mic, Instagram } from 'lucide-react'

export function StatsSection() {
    return (
        <section className="relative py-24 px-6 md:px-12 border-t border-white/5 bg-[#080808]/50">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#A1A1AA] uppercase block mb-4">
                            VFX Production
                        </span>
                        <h2 className="headline text-4xl md:text-6xl text-white leading-tight">
                            Visual <br />
                            Storytelling
                        </h2>

                        {/* Play button generic visual */}
                        <div className="mt-12 relative w-64 h-64 mx-auto lg:mx-0">
                            <div className="absolute inset-0 rounded-full border border-[#4D5DFB] opacity-50 animate-pulse"></div>
                            <div className="absolute inset-4 rounded-full border border-[#BD24DF] opacity-30"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-20 h-20 bg-gradient-to-tr from-[#4D5DFB] to-[#BD24DF] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(189,36,223,0.5)]">
                                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="border border-white/10 p-6 rounded-lg bg-white/5 backdrop-blur-sm">
                            <div className="flex gap-4 mb-4 border-b border-white/10 pb-4">
                                <button className="text-xs font-bold text-white bg-white/10 px-3 py-1 rounded hover:bg-[#4D5DFB] transition-colors">PRODUCTION</button>
                                <button className="text-xs font-bold text-[#A1A1AA] px-3 py-1 rounded hover:text-white transition-colors">CREATIVE DEV</button>
                                <button className="text-xs font-bold text-[#A1A1AA] px-3 py-1 rounded hover:text-white transition-colors">POST PROD</button>
                            </div>
                            <p className="text-[#A1A1AA] leading-relaxed mb-6">
                                Convallis any cras semper auctor neque sagittis purus amet volutpat conseqer mauris turpis masa element tempus egeste pretium bendum crus dictum commodo.
                            </p>

                            <div className="grid grid-cols-2 gap-4 text-xs">
                                <div>
                                    <span className="block text-[#4D5DFB] font-bold mb-1">CLIENT NAME:</span>
                                    <span className="text-white">YouTube International</span>
                                </div>
                                <div>
                                    <span className="block text-[#4D5DFB] font-bold mb-1">RELEASE DATE:</span>
                                    <span className="text-white">June, 2024</span>
                                </div>
                                <div>
                                    <span className="block text-[#4D5DFB] font-bold mb-1">CREATIVE DIRECTOR:</span>
                                    <span className="text-white">Oscar Hernandez</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mb-16">
                    <h2 className="headline text-4xl md:text-5xl text-white mb-4">
                        Attract and convert <br />
                        <span className="text-[#A1A1AA]">more customers</span> <br />
                        with video
                    </h2>
                    <div className="flex justify-center gap-6 mt-8 text-[#A1A1AA]">
                        <Monitor size={24} className="hover:text-white transition-colors cursor-pointer" />
                        <PlayCircle size={24} className="hover:text-white transition-colors cursor-pointer" />
                        <Mic size={24} className="hover:text-white transition-colors cursor-pointer" />
                        <Instagram size={24} className="hover:text-white transition-colors cursor-pointer" />
                    </div>
                </div>

                <div className="py-12 border-t border-b border-white/10 relative">
                    <p className="text-center text-lg text-white mb-12">Get results like our clients:</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <StatsCounter value="457" suffix="%" label="CONVERSION GAINS" />
                        <StatsCounter value="317" suffix="%" label="REPLY INCREASES" prefix="" />
                        <StatsCounter value="280" suffix="%" label="EXPENSE DECREASES" />
                    </div>
                    {/* Horizontal glowing bar for active stat */}
                    <div className="absolute bottom-0 left-1/3 w-1/3 h-[2px] bg-[#ff8a00] shadow-[0_0_15px_#ff8a00]"></div>
                </div>
            </div>
        </section>
    )
}
