import { useState } from 'react'
import { site } from '../config/site'
import { images } from '../content/images'
import { InstagramIcon } from '../components/art/Brand'
import { Img } from '../components/ui/Img'
import { Lightbox } from '../components/ui/Lightbox'
import { Reveal, RevealLines } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { externalProps } from '../components/ui/Anchor'
import { ThreadAnchor } from '../components/thread/KolamThread'

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const photos = images.gallery

  return (
    <section id="gallery" data-theme="light" aria-labelledby="gallery-title" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <ThreadAnchor kind="knot" className="left-1.5 top-[42%] lg:left-auto lg:right-[1.6%]" />
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel>Gallery</SectionLabel>
            <RevealLines
              id="gallery-title"
              className="display-lg mt-6 text-forest"
              lines={[
                'Moments From',
                <em key="t" className="italic text-terracotta">
                  Our Table.
                </em>,
              ]}
            />
          </div>
          <Reveal delay={0.1}>
            <a
              href={site.social.instagramUrl}
              {...externalProps(site.social.instagramUrl)}
              className="group inline-flex items-center gap-3 border-b border-forest/30 pb-2 text-sm font-medium uppercase tracking-[0.18em] text-forest transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <InstagramIcon />
              Follow {site.social.instagramHandle}
            </a>
          </Reveal>
        </div>

        <ul className="mt-16 columns-1 gap-5 sm:columns-2 lg:mt-20 lg:columns-3 lg:gap-8">
          {photos.map((photo, i) => (
            <li key={photo.id} className="mb-5 break-inside-avoid lg:mb-8">
              <Reveal delay={(i % 3) * 0.08} y={40}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  data-cursor="View"
                  aria-label={`Open larger: ${photo.alt}`}
                  className="group relative block w-full overflow-hidden bg-beige text-left"
                  style={{ aspectRatio: `${photo.ratio[0]} / ${photo.ratio[1]}` }}
                >
                  <Img
                    photo={photo}
                    alt=""
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    className="transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.07]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-deep/0 transition-colors duration-700 group-hover:bg-deep/35" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-5 bottom-5 translate-y-3 font-serif text-xl italic leading-snug text-ivory opacity-0 transition-all duration-700 ease-expo group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {photo.alt}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  )
}
