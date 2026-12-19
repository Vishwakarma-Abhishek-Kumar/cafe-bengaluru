import type { ComponentType } from 'react'
import { DavaraMotif, KolamMotif, LampMotif, TavaMotif } from '../components/art/Motifs'
import { KolamBorder, KolamField } from '../components/art/Kolam'
import { RangoliRing } from '../components/art/RangoliRing'
import { ThreadAnchor } from '../components/thread/KolamThread'
import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'

const reasons: { title: string; text: string; Icon: ComponentType }[] = [
  {
    title: 'Authentic South Indian Flavours',
    text: 'Recipes rooted in the home kitchens of Karnataka, with nothing lost on the journey north.',
    Icon: KolamMotif,
  },
  {
    title: 'Freshly Prepared Delicacies',
    text: 'Dosas, idlis and vadas prepared through the day and served hot, straight from the tava.',
    Icon: TavaMotif,
  },
  {
    title: 'Traditional Coffee Experience',
    text: 'Filter coffee brewed slow and poured from a height, served in brass the Bengaluru way.',
    Icon: DavaraMotif,
  },
  {
    title: 'Warm Hospitality',
    text: 'A welcome that feels like home. Come in as a guest and leave as one of the family.',
    Icon: LampMotif,
  },
]

export function WhyUs() {
  return (
    <section id="why" data-theme="saffron" aria-labelledby="why-title" className="relative isolate overflow-hidden bg-brass py-24 text-deep sm:py-32 lg:py-36">
      {/* The thread re-emerges from the coffee cup here, in the margin */}
      <ThreadAnchor kind="resume" className="left-1.5 top-14 lg:left-auto lg:right-[1.6%] lg:top-20" />
      <KolamField className="inset-0 -z-10 text-deep/[0.07]" size={64} />
      <KolamBorder className="absolute inset-x-0 top-5 text-terracotta/45" />
      <KolamBorder className="absolute inset-x-0 bottom-5 rotate-180 text-terracotta/45" />

      <div className="shell">
        <SectionLabel tone="saffron">Why Cafe Bengaluru</SectionLabel>
        <RevealLines
          id="why-title"
          className="display-md mt-6 max-w-3xl"
          lines={[
            'Four reasons to',
            <>
              pull up a <em className="italic">chair.</em>
            </>,
          ]}
        />

        <ul className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-deep/20">
          {reasons.map(({ title, text, Icon }, i) => (
            <li key={title} className="lg:px-10 lg:first:pl-0 lg:last:pr-0">
              <Reveal delay={i * 0.1}>
                <div className="relative flex h-14 w-14 items-center justify-center">
                  <RangoliRing className="-inset-7" />
                  <div className="relative">
                    <Icon />
                  </div>
                </div>
                <h3 className="mt-8 font-serif text-[1.9rem] leading-[1.05]">{title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-deep">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
