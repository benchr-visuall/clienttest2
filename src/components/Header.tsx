'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'PEOPLE', href: '#' },
        { name: 'WORK', href: '#work' },
        { name: 'CLIENTS', href: '#' },
        { name: 'CONTACT', href: '#contact' },
    ]

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#050505]/80 backdrop-blur-md py-4' : 'bg-transparent py-8'
                }`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <div className="container mx-auto flex items-center justify-between px-6">
                {/* Logo */}
                <Link href="/" className="relative z-50" data-cursor="pointer">
                    <span className="font-outline-2 text-2xl font-bold tracking-tighter text-transparent md:text-3xl">
                        VISUALL
                    </span>
                    <span className="absolute top-0 left-0 text-2xl font-bold tracking-tighter text-white md:text-3xl mix-blend-overlay">
                        VISUALL
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xs font-medium tracking-widest text-[#A1A1AA] hover:text-white transition-colors duration-300"
                            data-cursor="pointer"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="text-xs font-bold text-white hover:text-[#4D5DFB] transition-colors duration-300" data-cursor="pointer">
                        FR
                    </button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="z-50 md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    data-cursor="pointer"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Nav Overlay */}
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505] p-8 md:hidden"
                    >
                        <nav className="flex flex-col items-center space-y-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-2xl font-bold text-white"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </div>
        </motion.header>
    )
}
