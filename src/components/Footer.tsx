'use client'

import { motion } from 'framer-motion'
import { Facebook, Youtube, Dribbble, Instagram, Send } from 'lucide-react'
import { GlowButton } from './GlowButton'
import Link from 'next/link'

export function Footer() {
    const footerLinks = [
        { name: 'PEOPLE', href: '#' },
        { name: 'WORK', href: '#work' },
        { name: 'CLIENTS', href: '#' },
        { name: 'CONTACT', href: '#contact' },
    ]

    return (
        <footer id="contact" className="relative border-t border-white/10 bg-[#020202] pt-24 pb-12 overflow-hidden">
            {/* Background industrial element */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-10"></div>
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#050505] to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"></div>
            </div>

            <div className="container relative z-10 mx-auto max-w-6xl px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-end">
                    <div>
                        <div className="mb-4 text-[#4D5DFB]">
                            <span className="font-outline-2 text-6xl font-bold">13</span>
                        </div>
                        <p className="text-[#A1A1AA] text-xs max-w-xs mb-8">
                            ALL RIGHTS RESERVED <br />
                            STUDIO THIRTEEN <br />
                            2024
                        </p>
                    </div>

                    <div className="text-right flex flex-col items-end">
                        <h2 className="headline text-6xl md:text-8xl text-white mb-8 leading-none">
                            GET IN <br /> TOUCH
                        </h2>

                        <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-full p-2 flex items-center mb-8 backdrop-blur-sm focus-within:border-[#4D5DFB] transition-colors">
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="bg-transparent border-none text-white px-6 w-full focus:outline-none placeholder:text-[#A1A1AA] text-sm"
                            />
                            <GlowButton className="!py-2 !px-6 text-sm whitespace-nowrap">
                                GET AN ESTIMATE
                            </GlowButton>
                        </div>

                        <div className="flex gap-6">
                            <Facebook className="text-[#A1A1AA] hover:text-white cursor-pointer transition-colors" size={24} />
                            <Youtube className="text-[#A1A1AA] hover:text-white cursor-pointer transition-colors" size={24} />
                            <Dribbble className="text-[#A1A1AA] hover:text-white cursor-pointer transition-colors" size={24} />
                            <Instagram className="text-[#A1A1AA] hover:text-white cursor-pointer transition-colors" size={24} />
                        </div>
                    </div>
                </div>

                {/* Bottom Nav Bar */}
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    {footerLinks.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            className={`
                 flex items-center justify-center py-6 text-xs font-bold text-white tracking-widest hover:bg-white/10 transition-colors
                 ${index !== footerLinks.length - 1 ? 'border-r border-white/10' : ''}
                 ${index >= 2 ? 'border-t md:border-t-0' : ''}
               `}
                        >
                            {link.name}
                        </Link>
                    ))}
                </motion.div>
            </div>
        </footer>
    )
}
