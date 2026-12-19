import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { images, type Photo } from '../content/images'
import { cn } from '../lib/cn'
import { loadGsap } from '../lib/scroll'
import { useIsDesktop, useReducedMotionPref } from '../hooks/useMediaQuery'
import { useNearViewport } from '../hooks/useNearViewport'
import { Img } from '../components/ui/Img'
import { Toran } from '../components/art/Toran'
import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'

/** `frame` shapes the photo: a banana-leaf plate is round, the portraits get temple arches. */
type Panel = { photo: Photo; numeral: string; title: string; text: string; aspect: string; offset: string; frame?: string }

const panels: Panel[] = [
  {
    photo: images.experienceLeaf,
    numeral: 'I',
    title: 'Banana Leaf Dining',
    text: 'The oldest plate in the South: fresh, fragrant and made for eating with your hands.',
    aspect: 'aspect-square',
    offset: 'lg:-translate-y-10',
    frame: 'rounded-full',
  },
  {
    photo: images.experienceDosa,
    numeral: 'II',
    title: 'Freshly Prepared Dosa',
    text: 'Ladled, spread thin and crisped on a hot tava, then carried straight to your table.',
    aspect: 'aspect-[4/5]',
    offset: 'lg:translate-y-12',
    frame: 'rounded-t-full',
  },
  {
    photo: images.experienceChutneys,
    numeral: 'III',
    title: 'Chutneys & Sambar',
    text: 'Coconut chutney ground fresh, and sambar fragrant with tamarind, lentils and tempering.',
    aspect: 'aspect-[3/2]',
    offset: 'lg:-translate-y-6',
  },
  {
    photo: images.experienceCoffee,
    numeral: 'IV',
    title: 'Traditional Filter Coffee',
    text: 'Strong, sweet and frothy, served the only way it should be: in brass.',
    aspect: 'aspect-[3/4]',
    offset: 'lg:translate-y-10',
    frame: 'rounded-t-full',
  },
  {
    photo: images.experienceHospitality,
    numeral: 'V',
    title: 'Warm Hospitality',
    text: 'An unhurried table that feels like home. In Bengaluru, a guest is family.',
    aspect: 'aspect-[3/4]',
    offset: 'lg:-translate-y-8',
  },
]

/**
 * Desktop: the section pins and the story travels sideways as you scroll (GSAP ScrollTrigger).
 * Phones, tablets and reduced motion: a native, swipeable horizontal rail.
 */
export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const isDesktop = useIsDesktop()
  const reduced = useReducedMotionPref()
  const near = useNearViewport(sectionRef)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    if (!isDesktop || reduced || !near) return
    let cancelled = false
    let revert: (() => void) | undefined

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      const pin = pinRef.current
      const track = trackRef.current
      if (cancelled || !pin || !track) return
      setPinned(true)

      const ctx = gsap.context(() => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
        const travel = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`
            },
          },
        })

        // Each photo drifts within its frame as it crosses the screen.
        gsap.utils.toArray<HTMLElement>('[data-drift]', track).forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, containerAnimation: travel, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      }, sectionRef)

      requestAnimationFrame(() => ScrollTrigger.refresh())
      revert = () => {
        ctx.revert()
        setPinned(false)
      }
    })

    return () => {
      cancelled = true
      revert?.()
    }
  }, [isDesktop, reduced, near])

  return (
    <section ref={sectionRef} id="experience" data-theme="light" aria-labelledby="experience-title" className="relative bg-ivory">
      <div
        ref={pinRef}
        className={cn(
          'relative py-24 sm:py-32 lg:flex lg:h-[100svh] lg:min-h-[640px] lg:items-center lg:py-0',
          pinned ? 'lg:overflow-hidden' : 'lg:overflow-x-auto lg:no-scrollbar',
        )}
      >
        {/* A festival toran hung across the top while the rituals pass beneath it */}
        <Reveal y={-24} className="absolute inset-x-0 top-0 lg:top-2">
          <Toran />
        </Reveal>

        <div
          ref={trackRef}
          className="flex flex-col gap-14 will-change-transform lg:w-max lg:flex-row lg:items-center lg:gap-24 lg:pl-[max(4.5rem,calc((100vw_-_1560px)/2_+_4.5rem))] lg:pr-[14vw]"
        >
          {/* Introduction */}
          <div className="shell lg:w-[30vw] lg:max-w-[30rem] lg:shrink-0 lg:px-0">
            <SectionLabel>A Seat At Our Table</SectionLabel>
            <RevealLines
              id="experience-title"
              className="display-lg mt-6 text-forest"
              lines={[
                'The South',
                'Indian',
                <em key="e" className="italic text-terracotta">
                  Experience.
                </em>,
              ]}
            />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-sm text-[1.05rem] leading-relaxed text-ink-soft">
                Five small rituals that turn a meal into a memory, from the first fold of the banana leaf to the last sip of coffee.
              </p>
              <p className="eyebrow mt-10 hidden items-center gap-3 text-brass-deep lg:flex">
                Keep scrolling <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </p>
              <p className="eyebrow mt-8 flex items-center gap-3 text-[0.62rem] text-ink-soft lg:hidden">
                Swipe <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </p>
            </Reveal>
          </div>

          {/* Panels */}
          <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2 sm:gap-8 lg:snap-none lg:items-center lg:gap-20 lg:overflow-visible lg:p-0">
            {panels.map((panel) => (
              <li key={panel.title} className={cn('w-[78vw] max-w-[24rem] shrink-0 snap-start sm:w-[46vw] lg:w-auto lg:max-w-none', panel.offset)}>
                <figure>
                  <div className={cn('relative overflow-hidden bg-beige lg:h-[54vh] lg:max-h-[560px]', panel.aspect, panel.frame)}>
                    <div data-drift className="absolute inset-y-0 -left-[9%] -right-[9%]">
                      <Img photo={panel.photo} sizes="(min-width: 1024px) 46vw, (min-width: 640px) 46vw, 78vw" />
                    </div>
                  </div>
                  <figcaption className="mt-6 flex gap-5">
                    <span aria-hidden="true" className="w-9 shrink-0 font-serif text-3xl italic leading-none text-terracotta">
                      {panel.numeral}
                    </span>
                    <span>
                      <span className="block font-serif text-[1.9rem] leading-none text-forest">{panel.title}</span>
                      <span className="mt-3 block max-w-[19rem] text-[0.95rem] leading-relaxed text-ink-soft">{panel.text}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        {pinned ? (
          <div aria-hidden="true" className="shell absolute inset-x-0 bottom-10 hidden lg:block">
            <div className="h-px w-full bg-forest/15">
              <div ref={progressRef} className="h-full w-full origin-left scale-x-0 bg-terracotta" />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
