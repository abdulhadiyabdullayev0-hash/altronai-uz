import { BrandLink } from '@/components/brand'
import { SITE } from '@/lib/site'

const FOOTER_LINKS = [
  { href: SITE.telegramUrl, label: 'Telegram: @Altron_Abdulhadiy_bot', external: true },
  { href: SITE.phoneHref, label: SITE.phone, external: false },
  { href: SITE.demoUrl, label: 'Demo', external: true },
  { href: SITE.inviteUrl, label: 'Taklifnoma', external: true },
]

export function SiteFooter() {
  return (
    <footer className="pb-[42px] pt-[34px]">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-[18px]">
        <div className="flex flex-wrap items-center gap-3.5">
          <BrandLink className="text-[0.92rem]" />
          <span className="text-[0.9rem] text-fog">© 2026 ALTRON AI</span>
        </div>

        <ul className="flex flex-wrap gap-x-[22px] gap-y-2 text-[0.9rem]">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-fog no-underline transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-[3px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
