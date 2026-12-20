import { GraduationCap, Scissors, ShoppingBag, Sparkles, Stethoscope, Utensils } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const STEPS = [
  { number: '01', title: 'Turini tanlang', text: 'Restoran, salon, klinika, do‘kon yoki o‘quv markazi.' },
  { number: '02', title: 'Nom bering', text: 'Mijozlar ko‘radigan qisqa va esda qoladigan nom.' },
  { number: '03', title: 'Matnni to‘ldiring', text: 'Tayyor shablonni o‘zingizga moslab tahrirlaysiz.' },
  {
    number: '04',
    title: 'Botni yarating',
    text: 'Telegram bir bosishda bot yaratadi — token ko‘chirish shart emas.',
  },
]

const BUSINESSES = [
  { icon: Utensils, label: 'Restoran' },
  { icon: Scissors, label: 'Salon' },
  { icon: Stethoscope, label: 'Klinika' },
  { icon: ShoppingBag, label: 'Do‘kon' },
  { icon: GraduationCap, label: 'O‘quv markazi' },
  { icon: Sparkles, label: 'Xizmat ko‘rsatish' },
]

export function HowItWorks() {
  return (
    <section id="qadamlar" className="py-[72px] sm:py-[100px]">
      <div className="wrap">
        <Reveal>
          <SectionHeading eyebrow="Qanday ishlaydi" title="To‘rt qadam — va bot ishga tushadi" />
        </Reveal>

        <Reveal>
          <ol className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4 lg:gap-y-8">
            {STEPS.map((step) => (
              <li key={step.number} className="border-t-2 border-ink pt-5">
                <span className="mb-4 inline-block rounded-[7px] bg-signal px-[9px] py-[3px] font-mono text-[0.78rem] font-semibold tracking-[0.1em] text-ink">
                  {step.number}
                </span>
                <h3 className="mb-2 text-[1.15rem] font-bold tracking-[-0.01em]">{step.title}</h3>
                <p className="text-[0.96rem] leading-[1.56] text-fog">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-11 flex flex-wrap items-center gap-x-5 gap-y-3.5 border-t border-rule pt-[30px] sm:mt-[60px]">
          <span className="mr-1 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-fog">
            Qaysi bizneslar uchun
          </span>
          <ul className="flex flex-wrap gap-2.5">
            {BUSINESSES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-[15px] py-[9px] text-[0.93rem] font-medium"
              >
                <Icon aria-hidden="true" className="size-[17px] text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
