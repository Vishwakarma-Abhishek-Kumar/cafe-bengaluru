import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { m } from 'motion/react'
import { site } from '../config/site'
import { formatPrice, signatureDishes, type Dish } from '../content/menu'
import { cn, EASE_EXPO } from '../lib/cn'
import { kannadaNumeral } from '../lib/kannada'
import { Ornament } from '../components/art/Kolam'
import { Img } from '../components/ui/Img'
import { MagneticButton } from '../components/ui/MagneticButton'
import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { ThreadAnchor } from '../components/thread/KolamThread'

/** Mustard seeds, curry leaves and chilli flakes, thrown out of the tempering pan on hover. */
const TADKA: { cls: string; tx: number; ty: number; r: number }[] = [
  { cls: 'h-1.5 w-1.5 rounded-full bg-[#3b2a1a]', tx: -70, ty: -90, r: 0 },
  { cls: 'h-2 w-4 rounded-[100%_0] bg-leaf', tx: 60, ty: -110, r: 160 },
  { cls: 'h-1.5 w-1.5 rounded-full bg-[#3b2a1a]', tx: 95, ty: -40, r: 0 },
  { cls: 'h-1 w-3 rounded-full bg-terracotta', tx: -100, ty: -30, r: 220 },
  { cls: 'h-2 w-4 rounded-[100%_0] bg-leaf', tx: -40, ty: -130, r: -140 },
  { cls: 'h-1.5 w-1.5 rounded-full bg-[#3b2a1a]', tx: 20, ty: -80, r: 0 },
  { cls: 'h-1 w-3 rounded-full bg-turmeric', tx: 120, ty: -95, r: 120 },
]

function Tadka() {
  return (
    <div aria-hidden="true" className="tadka pointer-events-none absolute left-1/2 top-[58%] z-10">
      {TADKA.map((t, i) => (
        <span key={i} className={t.cls} style={{ '--tx': `${t.tx}px`, '--ty': `${t.ty}px`, '--r': `${t.r}deg`, '--i': i } as CSSProperties} />
      ))}
    </div>
  )
}

/** Editorial placement on the 12-column desktop grid, one entry per dish in order. */
const layouts: { col: string; aspect: string; sizes: string }[] = [
  { col: 'lg:col-span-7', aspect: 'aspect-[4/3]', sizes: '(min-width: 1024px) 56vw, 46vw' },
  { col: 'lg:col-span-4 lg:col-start-9 lg:mt-44', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 32vw, 46vw' },
  { col: 'lg:col-span-4', aspect: 'aspect-square', sizes: '(min-width: 1024px) 32vw, 46vw' },
  { col: 'lg:col-span-4 lg:mt-28', aspect: 'aspect-[3/4]', sizes: '(min-width: 1024px) 32vw, 46vw' },
  { col: 'lg:col-span-4 lg:mt-10', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 32vw, 46vw' },
  { col: 'lg:col-span-5 lg:col-start-2', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 40vw, 46vw' },
  { col: 'lg:col-span-5 lg:col-start-8 lg:mt-36', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 40vw, 46vw' },
  { col: 'lg:col-span-8 lg:col-start-3', aspect: 'aspect-[16/9]', sizes: '(min-width: 1024px) 64vw, 46vw' },
]

function Price({ price, className }: { price: number | null; className?: string }) {
  return (
    // relative: keeps the sr-only label inside its card, so it can't escape the swipe rail and widen the page.
    <p className={cn('relative shrink-0 font-serif text-2xl text-forest', className)}>
      {price === null ? <span className="sr-only">Price to be confirmed</span> : null}
      <span aria-hidden={price === null ? true : undefined}>{formatPrice(price)}</span>
    </p>
  )
}

function DishFeature({ dish, index }: { dish: Dish; index: number }) {
  const layout = layouts[index] ?? layouts[0]
  return (
    <li className={cn('group md:max-lg:even:mt-20', layout.col)}>
      <article aria-labelledby={`dish-${dish.slug}`}>
        {/* The observed frame is never clipped itself: a fully clipped element never counts as "in view". */}
        <m.div
          className={cn('relative overflow-hidden', layout.aspect)}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        >
          <m.div
            className="absolute inset-0 overflow-hidden bg-beige"
            // Batter ladled onto the tava and spread outwards in a circle.
            variants={{
              hidden: { clipPath: 'circle(0% at 50% 56%)' },
              shown: { clipPath: 'circle(75% at 50% 50%)', transition: { duration: 1.6, ease: EASE_EXPO } },
            }}
          >
            <m.div
              className="h-full w-full"
              variants={{
                hidden: { scale: 1.25, rotate: -8 },
                shown: { scale: 1, rotate: 0, transition: { duration: 2, ease: EASE_EXPO } },
              }}
            >
              <Img
                photo={dish.image}
                sizes={layout.sizes}
                alt={dish.image.alt}
                className="transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.06]"
              />
            </m.div>
          </m.div>
          {dish.origin ? (
            <span className="eyebrow absolute left-4 top-4 bg-ivory/92 px-3 py-1.5 text-[0.62rem] text-forest backdrop-blur-sm">
              From {dish.origin}
            </span>
          ) : null}
          <Tadka />
        </m.div>

        <Reveal y={20} className="relative mt-6 flex items-start justify-between gap-6 border-b border-forest/15 pb-7">
          <div className="flex gap-5">
            <span aria-hidden="true" className="w-9 shrink-0 pt-1 font-kannada text-lg text-brass-deep">
              {kannadaNumeral(index + 1)}
            </span>
            <div>
              <h3 id={`dish-${dish.slug}`} className="font-serif text-[2rem] leading-none text-forest transition-[font-style] lg:text-[2.6rem]">
                {dish.name}
              </h3>
              <p lang="kn" className="mt-2.5 font-kannada text-[0.95rem] text-brass-deep">
                {dish.kannada}
              </p>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">{dish.description}</p>
            </div>
          </div>
          <Price price={dish.price} />
          <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-terracotta transition-transform duration-700 ease-expo group-hover:scale-x-100" />
        </Reveal>
      </article>
    </li>
  )
}

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  return (
    <li className="w-[80vw] max-w-[22rem] shrink-0 snap-start">
      <article aria-labelledby={`dish-m-${dish.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <Img photo={dish.image} sizes="80vw" />
          {dish.origin ? (
            <span className="eyebrow absolute left-3 top-3 bg-ivory/92 px-2.5 py-1 text-[0.6rem] text-forest">From {dish.origin}</span>
          ) : null}
          <span aria-hidden="true" className="absolute bottom-3 right-3 font-kannada text-base text-ivory drop-shadow">
            {kannadaNumeral(index + 1)} / {kannadaNumeral(signatureDishes.length)}
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 id={`dish-m-${dish.slug}`} className="font-serif text-[1.9rem] leading-none text-forest">
              {dish.name}
            </h3>
            <p lang="kn" className="mt-2 font-kannada text-[0.95rem] text-brass-deep">
              {dish.kannada}
            </p>
          </div>
          <Price price={dish.price} className="text-xl" />
        </div>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{dish.description}</p>
      </article>
    </li>
  )
}

export function SignatureDishes() {
  return (
    <section id="menu" data-theme="light" aria-labelledby="menu-title" className="leaf-texture relative bg-paper py-24 sm:py-32 lg:py-40">
      {/* Kolam thread: a dosa-batter spiral, then down the margin past the plates */}
      <ThreadAnchor kind="spiral" className="left-12 top-11 lg:left-auto lg:right-[10%] lg:top-36" />
      <ThreadAnchor kind="via" className="right-[1.6%] top-[19rem] hidden lg:block" />
      <ThreadAnchor kind="knot" className="left-1.5 top-[48%] lg:left-auto lg:right-[1.6%] lg:top-[55%]" />
      <ThreadAnchor kind="via" className="bottom-20 left-1.5 lg:bottom-24 lg:left-auto lg:right-[1.6%]" />

      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>Signature Plates</SectionLabel>
            <RevealLines
              id="menu-title"
              className="display-lg mt-6 text-forest"
              lines={[
                <>
                  Made With <em className="italic text-terracotta">Tradition.</em>
                </>,
                'Served With Love.',
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
            <p className="text-[1.05rem] leading-relaxed text-ink-soft">
              Eight plates for a first visit, from Davangere's butter-crowned benne dosa to coffee poured the long way, from tumbler to davara and
              back.
            </p>
          </Reveal>
        </div>

        {/* Tablet and desktop: an editorial, asymmetric spread */}
        <ul className="mt-20 hidden gap-x-8 gap-y-16 md:grid md:grid-cols-2 lg:mt-28 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-28">
          {signatureDishes.map((dish, i) => (
            <DishFeature key={dish.slug} dish={dish} index={i} />
          ))}
        </ul>

        {/* Phones: a swipeable rail of tall plates */}
        <div className="mt-14 md:hidden">
          <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2" aria-label="Signature dishes">
            {signatureDishes.map((dish, i) => (
              <DishCard key={dish.slug} dish={dish} index={i} />
            ))}
          </ul>
          <p className="eyebrow mt-6 text-[0.62rem] text-ink-soft">Swipe to see all eight</p>
        </div>

        <Reveal className="mt-20 flex flex-col items-center gap-8 lg:mt-32">
          <Ornament className="text-brass" />
          <MagneticButton href={site.links.fullMenu} variant="forest" icon={<ArrowRight className="h-4 w-4" strokeWidth={1.75} />}>
            Explore The Complete Menu
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  )
}
