import { Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const FAQ_ITEMS = [
  {
    question: 'Sozlash uchun dasturchi kerakmi?',
    answer:
      'Yo‘q. Bot ichida to‘rt qadamli sozlash bor: turini tanlaysiz, nom berasiz, tayyor matnni o‘zingizga moslaysiz va botni yaratasiz. Butun jarayon 5 daqiqadan oshmaydi.',
  },
  {
    question: 'Vaqtim yo‘q — o‘zingiz tayyorlab bera olasizmi?',
    answer:
      'Ha. Tayyorlab berish xizmati bor: biznesingiz haqidagi ma’lumotni yig‘amiz, botni o‘zimiz sozlaymiz — 1–2 kunda tayyor. Narxi 300 000 so‘m (bir marta), oylik to‘lov o‘zgarmaydi. Bog‘lanish: +998 50 666 94 07.',
  },
  {
    question: 'Xabarlar soni cheklanganmi?',
    answer:
      'Yo‘q. Standart tarifda mijozlarga javoblar cheklanmagan. Qancha mijoz yozsa ham, oylik to‘lov o‘zgarmaydi.',
  },
  {
    question: 'Bot noto‘g‘ri javob bersa-chi?',
    answer:
      'Bot faqat siz kiritgan biznes ma’lumotlariga tayanadi. Ma’lumotda bo‘lmagan savolga uydirmaydi — mijozni siz bilan bog‘lanishga yo‘naltiradi.',
  },
  {
    question: 'Bir nechta biznes uchun ishlatsa bo‘ladimi?',
    answer:
      'Ha, bitta tarifda 3 tagacha alohida bot yaratish mumkin — har biri o‘z nomi, matni va mijozlari bilan.',
  },
  {
    question: 'To‘lov qanday amalga oshiriladi?',
    answer:
      'Bot ichida karta raqami ko‘rsatiladi. To‘lovdan so‘ng chek yuborasiz, admin tasdiqlagach tarif darhol yoqiladi.',
  },
]

export function Faq() {
  return (
    <section id="savollar" className="py-[72px] sm:py-[100px]">
      <div className="wrap">
        <Reveal>
          <SectionHeading eyebrow="Savollar" title="Ko‘p beriladigan savollar" />
        </Reveal>

        <Reveal className="max-w-[880px] border-t border-rule">
          {FAQ_ITEMS.map((item, index) => (
            <details key={item.question} className="group border-b border-rule" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[1.08rem] font-semibold tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-brand [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus
                  aria-hidden="true"
                  className="size-[22px] shrink-0 text-brand transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[68ch] pb-[26px] pr-0 text-base leading-[1.66] text-fog group-open:animate-fade-in motion-reduce:animate-none sm:pr-12">
                {item.answer}
              </p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
