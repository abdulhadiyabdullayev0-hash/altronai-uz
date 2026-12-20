import { cn } from '@/lib/utils'

const MESSAGES = [
  { direction: 'out', text: 'Assalomu alaykum! Joy band qilsam bo‘ladimi?' },
  { direction: 'in', text: 'Albatta. Bugun 18:00 va 20:30 ga joy bor. Nechta kishi uchun?' },
  { direction: 'out', text: '4 kishi, 20:30' },
  { direction: 'in', text: 'Yozib qo‘ydim: 4 kishi, bugun 20:30. Ismingizni ayting — tasdiqlash uchun yuboraman.' },
] as const

const TYPING_DELAYS = [0, 200, 400]

export function ChatDemo() {
  return (
    <div
      role="img"
      aria-label="Telegram bot suhbati namunasi: Bellissimo restorani mijozi joy band qilmoqda"
      className="mx-auto w-full max-w-[520px] rounded-3xl bg-ink p-[18px] text-ivory shadow-[0_60px_110px_-45px_rgba(15,20,25,0.55),0_20px_40px_-22px_rgba(15,20,25,0.35)] sm:rounded-[28px] sm:p-[22px] lg:mx-0 lg:ml-auto"
    >
      <div className="flex items-center gap-3 border-b border-rule-dark pb-4">
        <span
          aria-hidden="true"
          className="grid size-[42px] place-items-center rounded-[14px] bg-brand text-[1.08rem] font-extrabold text-surface"
        >
          B
        </span>
        <div>
          <div className="text-base font-bold">Bellissimo</div>
          <div className="mt-[3px] flex items-center gap-[7px] text-[0.82rem] text-mist">
            <span
              aria-hidden="true"
              className="size-2 animate-status-pulse rounded-full bg-signal motion-reduce:animate-none"
            />
            onlayn · 24/7
          </div>
        </div>
        <span className="ml-auto rounded-[7px] border border-rule-dark px-2 py-1 font-mono text-[0.68rem] font-medium tracking-[0.16em] text-mist">
          DEMO
        </span>
      </div>

      <div aria-hidden="true" className="flex flex-col gap-2.5 pt-[18px]">
        {MESSAGES.map((message, index) => (
          <p
            key={message.text}
            style={{ animationDelay: `${250 + index * 600}ms` }}
            className={cn(
              'max-w-[84%] animate-msg-in rounded-[17px] px-[15px] py-3 text-[0.95rem] leading-[1.45] opacity-0 motion-reduce:translate-y-0 motion-reduce:animate-none motion-reduce:opacity-100',
              message.direction === 'out'
                ? 'self-end rounded-br-[6px] bg-brand text-surface'
                : 'max-w-[88%] self-start rounded-bl-[6px] bg-ink-line text-ivory',
            )}
          >
            {message.text}
          </p>
        ))}

        <div
          style={{ animationDelay: '2650ms' }}
          className="flex gap-[5px] self-start rounded-[17px] rounded-bl-[6px] bg-ink-line px-[15px] py-[13px] opacity-0 animate-msg-in motion-reduce:animate-none motion-reduce:opacity-100"
        >
          {TYPING_DELAYS.map((delay) => (
            <span
              key={delay}
              style={{ animationDelay: `${delay}ms` }}
              className="size-1.5 animate-typing-dot rounded-full bg-mist motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
