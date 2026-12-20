import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'ghost' | 'light'
  size?: 'md' | 'sm'
  external?: boolean
}

const base =
  'inline-flex h-[54px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[14px] border border-transparent px-6 text-base font-semibold tracking-[-0.005em] no-underline transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out active:translate-y-px'

const variants = {
  primary:
    'bg-brand text-surface shadow-[0_12px_26px_-12px_rgba(31,94,255,0.65)] hover:-translate-y-px hover:bg-brand-deep',
  ghost: 'border-rule bg-surface text-ink hover:-translate-y-px hover:border-ink',
  light: 'bg-surface text-ink hover:-translate-y-px hover:bg-signal',
}

const sizes = {
  md: '',
  sm: 'h-11 rounded-xl px-[18px] text-[0.93rem]',
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </a>
  )
}
