/**
 * Every editable fact about the restaurant lives here.
 *
 * Anything marked TODO-verify is a placeholder. It must be replaced with
 * confirmed details before the site is published. Placeholders that still
 * contain "XXX" or "example" are left out of the structured data (JSON-LD)
 * automatically, so search engines never see them.
 */

export type HoursRow = { days: string; time: string }

const addressLine = '19, 20, 26, 27, Bombay Shopping Center, R C Dutt Road, Alkapuri, Vadodara, Gujarat 390007'

export const site = {
  name: 'Cafe Bengaluru',
  shortName: 'Cafe Bengaluru',
  tagline: 'Bringing the Soul of South India to Every Table.',
  /** The line from the logo, shown above the hero headline. */
  slogan: 'Taste of Karnataka',
  /** The logo artwork (a cut-out of the supplied file, with a sticker outline so it reads on green). */
  logo: { src: '/brand/logo.webp', png: '/brand/logo.png', width: 372, height: 333 },
  description:
    'Cafe Bengaluru is an authentic South Indian restaurant in Alkapuri, Vadodara, serving benne dosa, thatte idli, medu vada and traditional filter coffee with warm Bengaluru hospitality.',

  /** TODO-verify: the production domain. Used for canonical and Open Graph URLs. */
  url: 'https://cafebengaluru.example.com',

  address: {
    full: addressLine,
    lines: ['19, 20, 26, 27, Bombay Shopping Center', 'R C Dutt Road, Alkapuri', 'Vadodara, Gujarat 390007'],
    street: '19, 20, 26, 27, Bombay Shopping Center, R C Dutt Road',
    locality: 'Alkapuri',
    city: 'Vadodara',
    region: 'Gujarat',
    postalCode: '390007',
    country: 'IN',
  },

  contact: {
    /** TODO-verify */
    phoneDisplay: '+91 XXXXX XXXXX',
    /** TODO-verify: digits only after +91, used for tel: links. */
    phoneE164: '+91XXXXXXXXXX',
  },

  social: {
    /** TODO-verify */
    instagramHandle: '@cafebengaluru',
    /** TODO-verify */
    instagramUrl: 'https://www.instagram.com/example',
  },

  /** Website credit, shown in the footer's bottom bar. */
  credit: {
    label: 'Built by',
    name: 'console.log_starlord',
    url: 'https://www.instagram.com/console.log_starlord/',
  },

  links: {
    /** TODO-verify: a call or WhatsApp link, e.g. https://wa.me/91XXXXXXXXXX */
    reserve: 'tel:+91XXXXXXXXXX',
    /** TODO-verify: the restaurant's Swiggy or Zomato listing. */
    order: 'https://www.swiggy.com/example',
    /** TODO-verify: a full menu page or PDF, once the verified menu is available. */
    fullMenu: '#menu',
  },

  /** TODO-verify: opening hours. */
  hours: [
    { days: 'Monday – Friday', time: 'XX:XX AM – XX:XX PM' },
    { days: 'Saturday – Sunday', time: 'XX:XX AM – XX:XX PM' },
  ] satisfies HoursRow[],

  maps: {
    embed: `https://www.google.com/maps?q=${encodeURIComponent(`Cafe Bengaluru, ${addressLine}`)}&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Cafe Bengaluru, ${addressLine}`)}`,
  },
} as const

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'experience', label: 'Experience' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'visit', label: 'Contact' },
] as const

export type SectionId = (typeof nav)[number]['id']

/** True while a value is still a placeholder that must not be published as fact. */
export function isPlaceholder(value: string): boolean {
  return /X{3,}|example/i.test(value)
}
