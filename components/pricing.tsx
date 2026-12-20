import { ArrowRight, Check, CreditCard, Gift, Phone, RotateCcw, Wrench } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { SITE } from '@/lib/site'

const PLAN_FEATURES = [
  '3 ta bot — har biri alohida biznes uchun',
  'Mijozlarga cheksiz javob',
  'Buyurtma va so‘rovlar sizga darhol',
  'O‘zbek va rus tilida muloqot',
  'Yillik to‘lovda 2 oy bepul',
]

export function Pricing() {
  return (
    <section
      id="narx"
      className="bg-ink py-[72px] text-ivory [&_a:focus-visible]:outline-signal [&_summary:focus-visible]:outline-signal sm:py-[100px]"
    >
      <div className="wrap">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Narx"
            title="Bitta tarif. Yashirin to‘lovlar yo‘q"
            lead="Xabarlar soni cheklanmagan — mijozlar qancha yozsa ham, narx o‘zgarmaydi."
          />
        </Reveal>

        <Reveal className="grid items-start gap-11 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="rounded-[26px] border border-rule-dark bg-ink-soft p-[22px] sm:p-[34px]">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[0.78rem] font-semibold tracking-[0.16em] text-mist">
                STANDART
              </span>
              <span className="whitespace-nowrap rounded-full bg-signal px-[13px] py-1.5 text-[0.82rem] font-bold text-ink">
                7 kun bepul
              </span>
            </div>

            <p className="my-7 flex items-baseline gap-2.5">
              <span className="text-[clamp(3rem,5.4vw,4.2rem)] font-extrabold leading-none tracking-[-0.04em]">
                250 000
              </span>
              <span className="text-base text-mist">so‘m / oy</span>
            </p>

            <ul className="mb-8 grid gap-[13px]">
              {PLAN_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[0.98rem] leading-[1.45]">
                  <Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-signal" />
                  {feature}
                </li>
              ))}
            </ul>

            <ButtonLink href={SITE.telegramUrl} external className="w-full">
              Bepul boshlash
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </ButtonLink>
          </div>

          <div>
            <h3 className="mb-3 text-[1.32rem] font-bold tracking-[-0.01em]">Nima uchun bu narx?</h3>
            <p className="mb-[26px] max-w-[36em] text-base leading-[1.62] text-mist">
              Bitta yo‘qotilgan mijoz ko‘pincha bir oylik to‘lovdan qimmatroq. Bot esa bir vaqtning
              o‘zida o‘nlab suhbatni olib boradi.
            </p>

            <ul>
              <li className="flex items-start gap-3.5 border-t border-rule-dark py-[15px] text-[0.97rem] leading-[1.5]">
                <Gift aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-signal" />
                <div>
                  <b className="font-semibold text-ivory">Sinov</b>{' '}
                  <span className="text-mist">— 7 kun, bitta bot, kartasiz</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5 border-t border-rule-dark py-[15px] text-[0.97rem] leading-[1.5]">
                <Wrench aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-signal" />
                <div>
                  <b className="font-semibold text-ivory">Tayyorlab berish</b>{' '}
                  <span className="text-mist">— 300 000 so‘m bir marta, 1–2 kunda</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5 border-t border-rule-dark py-[15px] text-[0.97rem] leading-[1.5]">
                <Phone aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-signal" />
                <div>
                  <b className="font-semibold text-ivory">Aloqa</b>{' '}
                  <span className="text-mist">
                    —{' '}
                    <a
                      href={SITE.phoneHref}
                      className="text-ivory underline decoration-rule-dark underline-offset-[3px] hover:decoration-signal"
                    >
                      {SITE.phone}
                    </a>
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3.5 border-t border-rule-dark py-[15px] text-[0.97rem] leading-[1.5]">
                <CreditCard aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-signal" />
                <div>
                  <b className="font-semibold text-ivory">To‘lov</b>{' '}
                  <span className="text-mist">— karta orqali, admin tasdiqlaydi</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5 border-t border-rule-dark py-[15px] text-[0.97rem] leading-[1.5]">
                <RotateCcw aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-signal" />
                <div>
                  <b className="font-semibold text-ivory">Bekor qilish</b>{' '}
                  <span className="text-mist">— istalgan payt, majburiyat yo‘q</span>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
