import type { ReactNode } from 'react'
import { ArrowUp } from 'lucide-react'
import { nav, site } from '../../config/site'
import { scrollToSection } from '../../lib/scroll'
import { InstagramIcon, Logo } from '../art/Brand'
import { KolamBorder, KolamField } from '../art/Kolam'
import { Diya } from '../art/Diya'
import { externalProps, onAnchorClick } from '../ui/Anchor'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow text-[0.64rem] text-brass-light">{title}</h2>
      <div className="mt-6 text-[0.95rem] leading-relaxed text-ivory/90">{children}</div>
    </div>
  )
}

const linkClass = 'transition-colors duration-300 hover:text-brass-light'

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest text-ivory">
      <KolamBorder className="text-brass/50" />
      <KolamField className="inset-0 -z-10 text-brass/[0.05]" size={60} />

      <div className="shell pb-10 pt-20 lg:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="h-28 lg:h-32" />
            <p lang="kn" className="mt-4 font-kannada text-base text-brass-light">
              ಕೆಫೆ ಬೆಂಗಳೂರು
            </p>
            <div className="mt-10 flex items-start gap-4">
              <Diya className="mt-1 h-10 w-10 shrink-0" />
              <p className="max-w-md font-serif text-[2.1rem] italic leading-[1.1] text-ivory lg:text-[2.6rem]">{site.tagline}</p>
            </div>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ivory/90">
              An authentic South Indian restaurant in the heart of Alkapuri, serving the dosas, idlis and filter coffee of Bengaluru with warmth and
              care.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-3 lg:col-span-7">
            <Column title="Explore">
              <ul className="grid gap-2.5">
                {nav.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} onClick={(e) => onAnchorClick(e, `#${item.id}`)} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Column>
            <Column title="Visit">
              <address className="not-italic">
                {site.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a href={site.maps.directions} {...externalProps(site.maps.directions)} className={`mt-4 inline-block underline underline-offset-4 ${linkClass}`}>
                Get directions
              </a>
            </Column>
            <Column title="Connect">
              <ul className="grid gap-2.5">
                <li>
                  <a href={`tel:${site.contact.phoneE164}`} className={linkClass}>
                    {site.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.social.instagramUrl} {...externalProps(site.social.instagramUrl)} className={`inline-flex items-center gap-2 ${linkClass}`}>
                    <InstagramIcon />
                    {site.social.instagramHandle}
                  </a>
                </li>
              </ul>
              <ul className="mt-6 grid gap-1 text-sm text-ivory/90">
                {site.hours.map((row) => (
                  <li key={row.days}>
                    {row.days}
                    <br />
                    <span className="tabular-nums">{row.time}</span>
                  </li>
                ))}
              </ul>
            </Column>
          </div>
        </div>

        {/* Oversized wordmark, drawn as SVG so it scales to any width. The box is
            tall enough for the italic g's descender (ink runs from about y 13 to 167). */}
        <svg aria-hidden="true" viewBox="0 0 1000 180" className="mt-20 w-full overflow-visible text-ivory/[0.1] lg:mt-28">
          <text x="500" y="124" textAnchor="middle" fill="currentColor" fontSize="152" style={{ fontFamily: 'var(--font-serif)', letterSpacing: '-0.02em' }}>
            Cafe <tspan fontStyle="italic">Bengaluru</tspan>
          </text>
        </svg>

        <div className="mt-6 flex flex-col gap-5 border-t border-ivory/15 pt-8 text-xs tracking-[0.14em] text-ivory/90 sm:grid sm:grid-cols-2 sm:items-center sm:gap-x-10 sm:gap-y-4 xl:flex xl:flex-row xl:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}. All rights reserved.
          </p>
          <p className="uppercase sm:justify-self-end">Alkapuri · Vadodara · Gujarat</p>
          <p className="flex items-center gap-2">
            {site.credit.label}{' '}
            <a
              href={site.credit.url}
              {...externalProps(site.credit.url)}
              aria-label={`${site.credit.name} on Instagram`}
              className={`inline-flex items-center gap-1.5 py-1 text-ivory ${linkClass}`}
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              {site.credit.name}
            </a>
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group inline-flex items-center gap-2 self-start uppercase transition-colors hover:text-brass-light sm:self-auto sm:justify-self-end"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
