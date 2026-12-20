import { Faq } from '@/components/faq'
import { Features } from '@/components/features'
import { FinalCta } from '@/components/final-cta'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { Pricing } from '@/components/pricing'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="absolute -top-16 left-4 z-[100] rounded-[10px] bg-ink px-4 py-2.5 text-[0.95rem] font-semibold text-ivory no-underline transition-[top] duration-150 focus:top-3"
      >
        Asosiy kontentga o‘tish
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>

      <SiteFooter />
    </>
  )
}
