import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  tone?: 'light' | 'dark'
}

export function SectionHeading({ eyebrow, title, lead, tone = 'light' }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-[780px] sm:mb-[54px]">
      <p
        className={cn(
          'mb-[18px] flex items-center gap-3 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em]',
          tone === 'dark' ? 'text-signal' : 'text-brand',
        )}
      >
        <span aria-hidden="true" className="h-px w-[22px] bg-current" />
        {eyebrow}
      </p>
      <h2 className="text-balance text-[clamp(2rem,3.7vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            'mt-[18px] max-w-[46em] text-[1.08rem] leading-[1.62]',
            tone === 'dark' ? 'text-mist' : 'text-fog',
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  )
}
