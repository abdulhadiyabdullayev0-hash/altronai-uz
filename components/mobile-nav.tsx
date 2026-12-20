'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { NAV_LINKS, SITE } from '@/lib/site'

const PANEL_ID = 'mobil-menyu'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 1024px)')
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    desktop.addEventListener('change', handleBreakpoint)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      desktop.removeEventListener('change', handleBreakpoint)
    }
  }, [open])

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? PANEL_ID : undefined}
        aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 shrink-0 place-items-center rounded-xl border border-rule bg-surface text-ink transition-colors duration-150 hover:border-ink"
      >
        {open ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </button>

      {open && (
        <div
          id={PANEL_ID}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] animate-fade-in overflow-y-auto border-b border-rule bg-paper shadow-[0_24px_48px_-24px_rgba(15,20,25,0.28)]"
        >
          <nav aria-label="Mobil navigatsiya" className="wrap py-3">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-rule py-3.5 text-[1.05rem] font-semibold text-ink transition-colors duration-150 hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={SITE.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-rule bg-surface text-[0.95rem] font-medium text-ink transition-colors duration-150 hover:border-ink"
              >
                Demo
                <ArrowUpRight aria-hidden="true" className="size-[15px]" />
              </a>
              <ButtonLink href={SITE.telegramUrl} external onClick={() => setOpen(false)}>
                Bepul boshlash
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}
