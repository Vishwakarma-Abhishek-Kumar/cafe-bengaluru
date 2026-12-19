import { useId, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { site } from '../config/site'
import { images } from '../content/images'
import { KolamField } from '../components/art/Kolam'
import { Doorway } from '../components/art/Doorway'
import { Petals } from '../components/art/Petals'
import { Img } from '../components/ui/Img'
import { MagneticButton } from '../components/ui/MagneticButton'
import { onAnchorClick } from '../components/ui/Anchor'

/** Per-element entrance delay, read by the .hero-* classes in index.css (which also wait for the intro). */
const at = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * The first screen: a temple doorway opening onto the food. Its entrance is
 * CSS-only, so it plays from the pre-rendered HTML before JavaScript loads.
 */
export function Hero() {
  return (
    <section
      id="home"
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest text-ivory"
    >
      {/* Atmosphere: lamplight, a faint kolam lattice, the city's name in Kannada */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_74%_42%,rgb(234_168_30/0.18),transparent_70%),radial-gradient(45%_40%_at_6%_100%,rgb(23_59_29/0.55),transparent_70%)]" />
        <KolamField
          className="inset-0 text-brass/[0.07] [mask-image:radial-gradient(70%_70%_at_72%_45%,black,transparent)]"
          size={56}
        />
        <svg viewBox="0 0 1000 230" preserveAspectRatio="xMidYMax meet" className="hero-in absolute inset-x-0 bottom-0 w-full text-brass/[0.13]" style={at(900)}>
          <text
            lang="kn"
            x="500"
            y="200"
            textAnchor="middle"
            textLength="960"
            lengthAdjust="spacingAndGlyphs"
            fontSize="190"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            style={{ fontFamily: 'var(--font-kannada)' }}
          >
            ಬೆಂಗಳೂರು
          </text>
        </svg>
      </div>

      <Petals />

      {/* Vertical edge text */}
      <p
        aria-hidden="true"
        className="hero-fade eyebrow absolute left-7 top-1/2 hidden -translate-y-1/2 rotate-180 items-center gap-5 text-ivory/90 [writing-mode:vertical-rl] xl:flex"
        style={at(1500)}
      >
        Rooted in Tradition
        <span className="h-16 w-px bg-brass/70" />
      </p>

      <div className="shell relative grid flex-1 content-center items-center gap-14 pb-24 pt-28 sm:gap-16 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-32 xl:pl-24">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="hero-fade eyebrow flex items-center gap-4 text-brass-light" style={at(520)}>
            <span aria-hidden="true" className="hero-rule block h-px w-12 bg-brass-light" style={at(420)} />
            {site.slogan}
          </p>

          <h1 id="hero-title" className="mt-7 text-[clamp(2.75rem,6.4vw,7.25rem)] font-[600] leading-[0.92] tracking-[-0.02em]">
            <span className="hero-line">
              <span style={at(600)}>
                Some <em className="font-[500] italic text-brass-light">Traditions</em>
              </span>
            </span>
            <span className="hero-line">
              <span style={at(700)}>Are Meant To Be</span>
            </span>
            <span className="hero-line">
              <span style={at(800)} className="font-[500] uppercase italic tracking-[0.01em] text-brass-light">
                Savoured.
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-8 max-w-md text-base leading-relaxed text-ivory/90 sm:text-lg" style={at(1050)}>
            From the heart of Bengaluru to your table. Discover the timeless flavours, warmth and traditions of South Indian cuisine.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap gap-3" style={at(1180)}>
            <MagneticButton href="#menu" variant="brass" icon={<ArrowRight className="h-4 w-4" strokeWidth={1.75} />}>
              Explore Our Menu
            </MagneticButton>
            <MagneticButton href="#story" variant="outline-light">
              Discover Our Story
            </MagneticButton>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:col-start-8">
          <div className="relative w-[54vw] max-w-[17.5rem] sm:w-[40vw] sm:max-w-[20rem] lg:w-[min(100%,calc((100svh_-_19rem)*0.75))] lg:max-w-none">
            <Doorway />
            <CoffeeMedallion />
          </div>
        </div>
      </div>

      <a
        href="#story"
        onClick={(e) => onAnchorClick(e, '#story')}
        className="hero-fade group absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/90 transition-colors hover:text-brass-light lg:flex"
        style={at(1700)}
        aria-label="Scroll to our story"
      >
        <span className="eyebrow text-[0.62rem]">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
          <span className="scroll-cue absolute inset-x-0 top-0 block h-1/2 bg-brass-light" />
        </span>
      </a>
    </section>
  )
}

function CoffeeMedallion() {
  const id = useId().replace(/:/g, '')
  return (
    <div className="hero-fade absolute -left-[46%] bottom-[12%] hidden xl:block" style={at(1850)}>
      <div className="relative h-40 w-40">
        <svg aria-hidden="true" viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full text-brass-light">
          <defs>
            <path id={`ring-${id}`} d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
          </defs>
          <text fill="currentColor" fontSize="11.5" letterSpacing="4.2" style={{ fontFamily: 'var(--font-sans)', textTransform: 'uppercase' }}>
            <textPath href={`#ring-${id}`}>Filter Kaapi · Slow Brewed · Served in Brass ·</textPath>
          </text>
        </svg>
        <div className="absolute inset-[20px] overflow-hidden rounded-full border border-brass/60 bg-forest">
          <Img photo={images.heroCoffee} sizes="120px" widths={[160, 320]} alt="" />
        </div>
      </div>
    </div>
  )
}
