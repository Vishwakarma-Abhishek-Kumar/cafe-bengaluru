import type { HtmlTagDescriptor } from 'vite'
import { isPlaceholder, site } from '../config/site'
import { images } from '../content/images'
import { imageCrop, imageCropSrcSet } from './image'

/** The hero photo sits in a 3:4 temple arch, so the CDN crops it to that shape. Shared by the <img> and its preload. */
export const HERO_CROP = [3, 4] as const
export const HERO_WIDTHS = [360, 480, 640, 800, 960, 1200] as const
export const HERO_SIZES = '(min-width: 1024px) 34vw, (min-width: 640px) 40vw, 54vw'

/** JSON-LD for a Restaurant. Placeholder values are left out so nothing unverified is published. */
function restaurantSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    description: site.description,
    servesCuisine: ['South Indian', 'Karnataka'],
    image: [imageCrop(images.hero, 1200, 630)],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: `${site.address.locality}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.maps.directions,
  }
  if (!isPlaceholder(site.url)) schema.url = site.url
  if (!isPlaceholder(site.contact.phoneE164)) schema.telephone = site.contact.phoneE164
  if (!isPlaceholder(site.social.instagramUrl)) schema.sameAs = [site.social.instagramUrl]
  const hours = site.hours.filter((h) => !isPlaceholder(h.time))
  if (hours.length) schema.openingHours = hours.map((h) => `${h.days} ${h.time}`)
  return schema
}

export function seoHeadTags(): HtmlTagDescriptor[] {
  const title = `${site.name} | Authentic South Indian Restaurant in Alkapuri, Vadodara`
  const ogImage = imageCrop(images.hero, 1200, 630)
  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' })

  return [
    { tag: 'title', children: title, injectTo: 'head-prepend' },
    meta({ name: 'description', content: site.description }),
    meta({ name: 'theme-color', content: '#306C36' }),
    { tag: 'link', attrs: { rel: 'canonical', href: `${site.url}/` }, injectTo: 'head' },
    meta({ property: 'og:type', content: 'restaurant' }),
    meta({ property: 'og:site_name', content: site.name }),
    meta({ property: 'og:title', content: title }),
    meta({ property: 'og:description', content: site.description }),
    meta({ property: 'og:url', content: `${site.url}/` }),
    meta({ property: 'og:image', content: ogImage }),
    meta({ property: 'og:image:width', content: '1200' }),
    meta({ property: 'og:image:height', content: '630' }),
    meta({ property: 'og:image:alt', content: images.hero.alt }),
    meta({ property: 'og:locale', content: 'en_IN' }),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
    meta({ name: 'twitter:title', content: title }),
    meta({ name: 'twitter:description', content: site.description }),
    meta({ name: 'twitter:image', content: ogImage }),
    {
      tag: 'link',
      attrs: {
        rel: 'preload',
        as: 'image',
        imagesrcset: imageCropSrcSet(images.hero, HERO_CROP, HERO_WIDTHS),
        imagesizes: HERO_SIZES,
        fetchpriority: 'high',
      },
      injectTo: 'head',
    },
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(restaurantSchema()),
      injectTo: 'head',
    },
  ]
}
