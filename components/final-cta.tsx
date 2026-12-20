import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { Reveal } from '@/components/reveal'
import { SITE } from '@/lib/site'

export function FinalCta() {
  return (
    <section className="bg-brand py-[68px] text-surface [&_a:focus-visible]:outline-ink sm:py-[88px]">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-center justify-between gap-10">
          <div>
            <h2 className="max-w-[18ch] text-balance text-[clamp(2rem,3.7vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
              Bugun boshlang — ertaga mijozlaringiz javob oladi
            </h2>
            <p className="mt-[18px] max-w-[40em] text-[1.05rem] leading-[1.6] text-sky">
              Birinchi 7 kun bepul. Kartani oldindan so‘ramaymiz — sinab ko‘ring, yoqsa davom etasiz.
            </p>
          </div>
          <ButtonLink href={SITE.telegramUrl} external variant="light" className="shrink-0 max-sm:w-full">
            Bepul boshlash
            <ArrowRight aria-hidden="true" className="size-[18px]" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
