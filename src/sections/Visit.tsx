import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useInView } from 'motion/react'
import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { site } from '../config/site'
import { KolamField } from '../components/art/Kolam'
import { InstagramIcon } from '../components/art/Brand'
import { MagneticButton } from '../components/ui/MagneticButton'
import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { externalProps } from '../components/ui/Anchor'
import { ThreadAnchor } from '../components/thread/KolamThread'

const telHref = `tel:${site.contact.phoneE164}`

function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  // dt and dd sit directly inside the div, as a description list requires; the icon lives inside the dt.
  return (
    <div className="border-t border-forest/15 pt-6">
      <dt className="eyebrow flex items-center gap-4 text-[0.64rem] text-brass-deep">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brass/50">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="mt-1 pl-14 text-[1.02rem] leading-relaxed text-forest">{children}</dd>
    </div>
  )
}

export function Visit() {
  return (
    <section id="visit" data-theme="light" aria-labelledby="visit-title" className="relative bg-paper py-24 sm:py-32 lg:py-40">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionLabel>Visit Us</SectionLabel>
          <RevealLines
            id="visit-title"
            className="display-lg mt-6 text-forest"
            lines={[
              'Your Table',
              <>
                Is <em className="italic text-terracotta">Waiting.</em>
              </>,
            ]}
          />

          <Reveal delay={0.1}>
            <dl className="mt-12 grid gap-6">
              <Detail icon={<MapPin className="h-4 w-4" strokeWidth={1.5} />} label={site.name}>
                <address className="not-italic">
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </Detail>
              <Detail icon={<Clock className="h-4 w-4" strokeWidth={1.5} />} label="Opening Hours">
                <ul className="grid gap-1">
                  {site.hours.map((row) => (
                    <li key={row.days} className="flex flex-wrap justify-between gap-x-6">
                      <span>{row.days}</span>
                      <span className="tabular-nums text-ink-soft">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </Detail>
              <Detail icon={<Phone className="h-4 w-4" strokeWidth={1.5} />} label="Reservations">
                <a href={telHref} className="underline decoration-brass/50 underline-offset-4 transition-colors hover:text-terracotta">
                  {site.contact.phoneDisplay}
                </a>
              </Detail>
              <Detail icon={<InstagramIcon />} label="Instagram">
                <a
                  href={site.social.instagramUrl}
                  {...externalProps(site.social.instagramUrl)}
                  className="underline decoration-brass/50 underline-offset-4 transition-colors hover:text-terracotta"
                >
                  {site.social.instagramHandle}
                </a>
              </Detail>
            </dl>

            <div className="mt-12 flex flex-wrap gap-3">
              <MagneticButton href={site.maps.directions} variant="forest" icon={<Navigation className="h-4 w-4" strokeWidth={1.5} />}>
                Get Directions
              </MagneticButton>
              <MagneticButton href={telHref} variant="outline-dark" icon={<Phone className="h-4 w-4" strokeWidth={1.5} />}>
                Call Now
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.15}>
          <MapPanel />
        </Reveal>
      </div>
    </section>
  )
}

const DOME_BULBS = Array.from({ length: 25 }, (_, i) => {
  const t = Math.PI + (i / 24) * Math.PI
  return { x: 50 + 46 * Math.cos(t), y: 50 + 46 * Math.sin(t) }
})
const SIDE_BULBS = 7

/**
 * Lit like Mysuru Palace at Dasara: bulbs trace the dome and run down the
 * sides, switching on one after another when the map scrolls into view.
 */
function PalaceLights() {
  const ref = useRef<HTMLDivElement>(null)
  const lit = useInView(ref, { once: true, margin: '0px 0px -25% 0px' })
  const bulb = (i: number) => ({ '--i': i }) as CSSProperties
  return (
    <div ref={ref} data-lit={lit} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 100 50" className="absolute inset-x-0 top-0 h-[50cqw] w-full">
        {DOME_BULBS.map((b, i) => (
          <g key={i} className="bulb" style={bulb(Math.abs(i - 12))}>
            <circle cx={b.x.toFixed(2)} cy={b.y.toFixed(2)} r="1.9" fill="#FFD98A" opacity="0.25" />
            <circle cx={b.x.toFixed(2)} cy={b.y.toFixed(2)} r="0.7" fill="#FFE7B0" />
          </g>
        ))}
      </svg>
      {['left-[4%] -translate-x-1/2', 'right-[4%] translate-x-1/2'].map((side) => (
        <div key={side} className={`absolute bottom-[4%] top-[calc(50cqw_+_3%)] flex flex-col justify-between ${side}`}>
          {Array.from({ length: SIDE_BULBS }, (_, i) => (
            <span
              key={i}
              className="bulb block h-[max(5px,0.7cqw)] w-[max(5px,0.7cqw)] rounded-full bg-[#FFE7B0] shadow-[0_0_10px_2px_rgb(255_217_138/0.55)]"
              style={bulb(13 + i)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * An illustrated map that swaps for the live Google map on request, so the
 * page doesn't pay for a heavy third-party embed unless someone wants it.
 * Shaped as a palace arch, and the end of the kolam thread.
 */
function MapPanel() {
  const [live, setLive] = useState(false)

  return (
    <div
      data-theme="dark"
      className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-forest text-ivory [container-type:inline-size] sm:aspect-[6/5] lg:aspect-auto lg:h-full lg:min-h-[640px]"
    >
      {live ? (
        <iframe
          title={`Map showing ${site.name}, ${site.address.full}`}
          src={site.maps.embed}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <KolamField className="inset-0 text-brass/[0.09]" size={52} />
          <svg aria-hidden="true" viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <g fill="none" stroke="currentColor" strokeLinecap="round" className="text-ivory/[0.12]">
              <path d="M-20 120 H820 M-20 250 H820 M-20 470 H820 M-20 580 H820" strokeWidth="2" />
              <path d="M120 -20 V660 M300 -20 V660 M560 -20 V660 M700 -20 V660" strokeWidth="2" />
            </g>
            <path d="M-30 520 C180 470 300 380 420 330 S700 190 840 120" fill="none" className="text-brass-light/60" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            <path d="M-30 520 C180 470 300 380 420 330 S700 190 840 120" fill="none" className="text-forest" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <path id="rc-dutt" d="M60 488 C220 440 300 380 420 330 S640 210 760 150" fill="none" />
            <text className="fill-ivory/60" fontSize="15" letterSpacing="5" style={{ fontFamily: 'var(--font-sans)' }}>
              <textPath href="#rc-dutt" startOffset="8%">
                R C DUTT ROAD
              </textPath>
            </text>
            <circle cx="640" cy="470" r="70" className="fill-ivory/[0.05]" />
            <text x="120" y="96" className="fill-ivory/50" fontSize="22" fontStyle="italic" style={{ fontFamily: 'var(--font-serif)' }}>
              Alkapuri
            </text>
          </svg>

          {/* Pin */}
          <div className="absolute left-[52%] top-[46%] -translate-x-1/2 -translate-y-full">
            <span className="absolute left-1/2 top-full h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-brass-light/40" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full rounded-br-none bg-brass-light text-deep shadow-lg [transform:rotate(45deg)]">
              <MapPin className="h-5 w-5 -rotate-45" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </div>

          <PalaceLights />

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 bg-[linear-gradient(0deg,rgb(23_59_29/0.95),rgb(23_59_29/0))] p-6 pt-20 sm:flex-row sm:items-end sm:justify-between sm:p-9 sm:px-12">
            <div>
              <p className="eyebrow text-[0.64rem] text-brass-light">Find us</p>
              <p className="mt-2 font-serif text-2xl leading-tight sm:text-3xl">Bombay Shopping Center, Alkapuri</p>
              <p className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-ivory/85">Illustration, not to scale</p>
            </div>
            <button
              type="button"
              onClick={() => setLive(true)}
              className="shrink-0 self-start rounded-full border border-ivory/40 px-5 py-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors hover:border-brass-light hover:text-brass-light sm:self-auto"
            >
              Load interactive map
            </button>
          </div>
        </>
      )}
      {/* The kolam thread ends here, beside the pin. On phones it waits in the margin until the dome. */}
      <ThreadAnchor kind="via" className="-left-3.5 top-[50cqw] lg:hidden" />
      <ThreadAnchor kind="end" className="left-[calc(52%_-_2.5rem)] top-[46%]" />
    </div>
  )
}
