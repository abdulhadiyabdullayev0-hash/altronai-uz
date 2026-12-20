import { ArrowUpRight } from 'lucide-react'
import { BrandLink } from '@/components/brand'
import { ButtonLink } from '@/components/button-link'
import { NAV_LINKS, SITE } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-6 sm:h-[72px]">
        <BrandLink />

        <nav aria-label="Asosiy navigatsiya" className="hidden lg:block">
          <ul className="flex gap-[30px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.95rem] font-medium text-fog transition-colors duration-150 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center gap-1.5 px-2.5 text-[0.95rem] font-medium text-fog transition-colors duration-150 hover:text-ink sm:inline-flex"
          >
            Demo
            <ArrowUpRight aria-hidden="true" className="size-[15px]" />
          </a>
          <ButtonLink href={SITE.telegramUrl} external size="sm">
            Bepul boshlash
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
