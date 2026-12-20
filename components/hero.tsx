import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { ChatDemo } from '@/components/chat-demo'
import { SITE } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="pb-[72px] pt-12 sm:pb-[104px] sm:pt-[76px]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-surface py-2 pl-[13px] pr-4 text-[0.88rem] font-medium">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(31,94,255,0.16)]"
            />
            7 kun bepul · karta so‘ralmaydi
          </span>

          <h1 className="my-5 text-balance text-[clamp(2.55rem,5.2vw,4.6rem)] font-extrabold leading-[1.03] tracking-[-0.035em] sm:my-6">
            Biznesingiz uchun AI bot <span className="mark">5 daqiqada</span> tayyor
          </h1>

          <p className="max-w-[33em] text-[clamp(1.05rem,1.35vw,1.2rem)] leading-[1.62] text-fog">
            Telegram botingiz mijozlarga kechayu kunduz javob beradi, narxlar va xizmatlarni
            tushuntiradi, buyurtmalarni qabul qiladi va har bir muhim so‘rovni sizga yetkazadi.
          </p>

          <div className="mt-[34px] flex flex-wrap gap-3">
            <ButtonLink href={SITE.telegramUrl} external className="max-sm:w-full">
              Bepul boshlash
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </ButtonLink>
            <ButtonLink href={SITE.demoUrl} external variant="ghost" className="max-sm:w-full">
              Jonli demo
              <ArrowUpRight aria-hidden="true" className="size-[18px]" />
            </ButtonLink>
          </div>

          <p className="mt-[18px] text-[0.93rem] leading-[1.5] text-fog">
            Sozlash shart emas — turini tanlaysiz, tayyor matnni to‘ldirasiz, bo‘ldi.
          </p>
        </div>

        <ChatDemo />
      </div>
    </section>
  )
}
