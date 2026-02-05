import { AnimatedBlobs } from '@/components/AnimatedBlobs'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { BentoGridSection } from '@/components/BentoGridSection'
import { StatsSection } from '@/components/StatsSection'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden text-slate-200">
      <AnimatedBlobs />
      <Header />

      {/* Content wrapper */}
      <div className="relative z-10">
        <HeroSection />
        <BentoGridSection />
        <StatsSection />
        <Footer />
      </div>
    </main>
  )
}
