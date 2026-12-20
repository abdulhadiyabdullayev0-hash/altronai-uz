import { cn } from '@/lib/utils'

export function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="relative grid size-9 place-items-center rounded-[11px] bg-ink text-[1.05rem] font-extrabold tracking-normal text-surface"
    >
      A
      <span className="absolute -right-1 -top-1 size-3 rounded-full border-[2.5px] border-paper bg-signal" />
    </span>
  )
}

export function BrandLink({
  className,
  wordmarkClassName,
}: {
  className?: string
  wordmarkClassName?: string
}) {
  return (
    <a
      href="#top"
      aria-label="ALTRON AI — bosh sahifa"
      className={cn(
        'inline-flex items-center gap-3 text-[0.98rem] font-extrabold tracking-[0.05em] no-underline',
        className,
      )}
    >
      <LogoMark />
      <span className={cn('whitespace-nowrap', wordmarkClassName)}>ALTRON AI</span>
    </a>
  )
}
