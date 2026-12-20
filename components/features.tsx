import { BellRing, Clock, Languages, ShieldCheck, TrendingUp, Zap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const FEATURES = [
  {
    icon: Clock,
    title: '24/7 javob',
    text: 'Tunda, dam olish kunlari va bayramlarda ham mijoz javobsiz qolmaydi.',
  },
  {
    icon: Languages,
    title: 'O‘zbek tilida',
    text: 'Mijoz qaysi tilda yozsa, shu tilda tabiiy javob beradi.',
  },
  {
    icon: BellRing,
    title: 'Buyurtma sizga',
    text: 'Mijoz buyurtma bermoqchi bo‘lsa, bot darhol sizga xabar yuboradi.',
  },
  {
    icon: Zap,
    title: '5 daqiqada',
    text: 'Tayyor shablonlar — biznesingizga mosini tanlab, matnni to‘ldirasiz.',
  },
  {
    icon: TrendingUp,
    title: 'Ko‘proq mijoz',
    text: 'Tez javob — ko‘proq buyurtma. Bot savdoni siz uchun ushlab turadi.',
  },
  {
    icon: ShieldCheck,
    title: 'Ma’lumot sizda',
    text: 'Bot faqat siz bergan ma’lumot asosida javob beradi, o‘zidan to‘qimaydi.',
  },
]

export function Features() {
  return (
    <section id="imkoniyatlar" className="border-y border-rule bg-surface py-[72px] sm:py-[100px]">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Nega kerak"
            title="Mijoz savoliga javob kechiksa — mijoz boshqa joyga ketadi"
            lead="Bot bir vaqtning o‘zida o‘nlab mijoz bilan gaplashadi, charchamaydi va hech bir xabarni o‘qimsiz qoldirmaydi."
          />
        </Reveal>

        <Reveal className="grid grid-cols-1 gap-x-11 gap-y-9 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="border-t border-rule pt-[22px]">
              <Icon aria-hidden="true" className="mb-4 size-6 text-brand" />
              <h3 className="mb-2 text-[1.12rem] font-bold tracking-[-0.01em]">{title}</h3>
              <p className="text-[0.97rem] leading-[1.56] text-fog">{text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
