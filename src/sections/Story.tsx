import { images } from '../content/images'
import { CurryLeafSprig } from '../components/art/Botanical'
import { KolamField } from '../components/art/Kolam'
import { ParallaxImage, Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { ThreadAnchor } from '../components/thread/KolamThread'

const pillars = [
  { title: 'Recipes', text: 'Unhurried and true to their roots in Karnataka.' },
  { title: 'Rituals', text: 'From the tempering pan to the long coffee pour.' },
  { title: 'Warmth', text: 'Hospitality, the Bengaluru way.' },
]

export function Story() {
  return (
    <section id="story" data-theme="light" aria-labelledby="story-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32 lg:py-44">
      <KolamField className="right-0 top-0 h-[34rem] w-[34rem] text-brass/25 [mask-image:radial-gradient(circle_at_top_right,black,transparent_68%)]" />

      <div className="shell relative grid items-center gap-20 lg:grid-cols-12 lg:gap-10">
        {/* Imagery */}
        <div className="relative lg:col-span-6 xl:col-span-5">
          <div className="relative mx-auto max-w-[26rem] pb-10 lg:max-w-none">
            {/* The kolam thread traces a temple arch around this photograph. */}
            <div data-thread="arch" className="relative">
              <ParallaxImage
                photo={images.story}
                sizes="(min-width: 1280px) 34vw, (min-width: 1024px) 44vw, 26rem"
                className="aspect-[4/5] rounded-t-full bg-beige"
              />
            </div>
            <div className="absolute -right-3 bottom-0 w-[44%] sm:-right-12">
              <ParallaxImage
                photo={images.storyInset}
                sizes="(min-width: 1024px) 18vw, 12rem"
                strength={5}
                className="aspect-square rounded-full border-[6px] border-ivory bg-beige shadow-[0_30px_60px_-30px_rgb(58_29_14/0.45)]"
              />
            </div>
            <CurryLeafSprig className="absolute -left-14 -top-16 hidden h-44 w-40 -scale-x-100 text-forest/45 sm:block" />
          </div>
        </div>

        {/* Words */}
        <div className="lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7">
          <SectionLabel>Our Roots</SectionLabel>
          <RevealLines
            id="story-title"
            className="display-lg mt-6 text-forest"
            lines={[
              'Not Just Food.',
              'A Little Piece of',
              <em key="si" className="italic text-terracotta">
                South India.
              </em>,
            ]}
          />

          <Reveal className="mt-10 grid max-w-xl gap-6 text-[1.05rem] leading-[1.85] text-ink-soft">
            <p>
              Cafe Bengaluru is a celebration of the South Indian table: food made with patience, served with generosity and shared with a little
              ceremony.
            </p>
            <p>
              From the crackle of batter on a hot tava to the slow drip of decoction through a brass filter, every plate follows the recipes and
              rituals of Karnataka's kitchens, now at home in Vadodara.
            </p>
            <p>Come for the benne dosa. Stay for the conversation, the second coffee, and the feeling of being looked after.</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <dl className="grid max-w-xl gap-0 sm:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title} className="border-t border-brass/40 py-5 sm:pr-6">
                  <dt className="font-serif text-2xl italic text-forest">{p.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 font-serif text-2xl italic text-brass-deep">
              <span lang="kn" className="font-kannada text-xl not-italic">
                ನಮಸ್ಕಾರ
              </span>
              Namaskara, and welcome.
            </p>
          </Reveal>
        </div>
      </div>

      <ThreadAnchor kind="knot" className="bottom-10 left-1.5 lg:bottom-16 lg:left-1/2" />
    </section>
  )
}
