import { images } from '../content/images'
import { Steam } from '../components/art/Steam'
import { ParallaxImage, Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'

const ritual = [
  {
    title: 'The Decoction',
    text: 'Dark-roasted coffee, often with a little chicory, dripped slowly through a two-tiered brass filter.',
  },
  {
    title: 'The Milk',
    text: 'Boiled until it foams and sweetened to taste, the way it is made in Bengaluru homes every morning.',
  },
  {
    title: 'The Pour',
    text: 'Tumbler to davara and back again, from a height, until the coffee is cool enough to sip and crowned with froth.',
  },
]

/** A deliberately different atmosphere: dark, warm, slow. The kolam thread arrives here as the long coffee pour. */
export function FilterCoffee() {
  return (
    <section
      id="coffee"
      data-theme="coffee"
      aria-labelledby="coffee-title"
      className="relative isolate overflow-hidden bg-coffee py-28 text-ivory sm:py-36 lg:py-48"
    >
      {/* Warm lamplight behind the cup */}
      <div
        aria-hidden="true"
        className="absolute -right-[20%] top-1/2 -z-10 h-[64rem] w-[64rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(234_168_30/0.2),transparent)] lg:-right-[8%]"
      />
      {/* Outlined word, set huge and quiet */}
      <svg aria-hidden="true" viewBox="0 0 1000 240" className="absolute -left-[2%] bottom-0 -z-10 w-[104%] text-brass/20" preserveAspectRatio="xMinYMax meet">
        <text
          x="0"
          y="215"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          fontSize="250"
          fontStyle="italic"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Kaapi
        </text>
      </svg>

      <div className="shell grid items-center gap-20 lg:grid-cols-12 lg:gap-10">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <SectionLabel tone="dark">The Art of Filter Coffee</SectionLabel>
          <RevealLines
            id="coffee-title"
            className="display-lg mt-6"
            lines={[
              'A Little Coffee.',
              <>
                A Lot Of <em className="italic text-brass-light">Tradition.</em>
              </>,
            ]}
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/80">
              Rich aroma, slow brewing and that unmistakable taste. Some moments are best enjoyed one sip at a time.
            </p>
          </Reveal>

          <ol className="mt-14 max-w-lg">
            {ritual.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={0.1 + i * 0.1} className="flex gap-6 border-t border-ivory/15 py-6">
                  <span aria-hidden="true" className="w-10 shrink-0 font-serif text-3xl italic leading-none text-brass-light">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.22em] text-ivory">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-ivory/75">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          {/* data-thread="pour": the thread falls from the top of the section into the tumbler. */}
          <div data-thread="pour" data-pour-x="0.46" data-pour-end="0.24" className="relative mx-auto max-w-[24rem] lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-4 rounded-t-full border border-brass/35" />
            <ParallaxImage
              photo={images.coffee}
              sizes="(min-width: 1024px) 36vw, 24rem"
              strength={6}
              className="aspect-[4/5] rounded-t-full bg-deep"
            />
            <Steam className="absolute left-[46%] top-[-6%] h-[32%] w-[30%] -translate-x-1/2 text-ivory/70 mix-blend-screen" />
            <p className="eyebrow absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap bg-brass px-5 py-3 text-[0.64rem] text-deep">
              <span lang="kn" className="font-kannada text-[0.95rem] normal-case tracking-normal">
                ಕಾಫಿ
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-deep/40" />
              Davara &amp; Tumbler
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
