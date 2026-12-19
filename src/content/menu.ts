import { images, type Photo } from './images'

/**
 * Signature dishes. Prices are deliberately null until the verified menu is
 * provided. A null price renders as "₹ —". Set a number (e.g. 180) to show it.
 */
export type Dish = {
  slug: string
  name: string
  /** Name in Kannada script. */
  kannada: string
  /** Where the dish is traditionally from, shown only where that is well established. */
  origin?: string
  description: string
  /** TODO-verify: price in rupees. */
  price: number | null
  image: Photo
}

export const signatureDishes: Dish[] = [
  {
    slug: 'benne-dosa',
    name: 'Benne Dosa',
    kannada: 'ಬೆಣ್ಣೆ ದೋಸೆ',
    origin: 'Davangere',
    description: 'Soft and spongy within, crisp at the edges, and finished with a generous spoon of white butter.',
    price: null,
    image: images.benneDosa,
  },
  {
    slug: 'mysore-masala-dosa',
    name: 'Mysore Masala Dosa',
    kannada: 'ಮೈಸೂರು ಮಸಾಲೆ ದೋಸೆ',
    origin: 'Mysuru',
    description: 'A fiery red chutney spread inside a golden, crackling dosa, folded over spiced potato masala.',
    price: null,
    image: images.mysoreMasalaDosa,
  },
  {
    slug: 'ghee-podi-dosa',
    name: 'Ghee Podi Dosa',
    kannada: 'ತುಪ್ಪ ಪುಡಿ ದೋಸೆ',
    description: 'Roasted lentil podi and warm ghee pressed into a paper-thin dosa. Nutty, smoky and hard to share.',
    price: null,
    image: images.gheePodiDosa,
  },
  {
    slug: 'thatte-idli',
    name: 'Thatte Idli',
    kannada: 'ತಟ್ಟೆ ಇಡ್ಲಿ',
    origin: 'Bidadi',
    description: 'The plate-sized idli, steamed pillow-soft and served with ghee, podi and coconut chutney.',
    price: null,
    image: images.thatteIdli,
  },
  {
    slug: 'podi-idli',
    name: 'Podi Idli',
    kannada: 'ಪುಡಿ ಇಡ್ಲಿ',
    description: 'Bite-sized idlis tossed in ghee and gunpowder podi, finished with crackling curry leaves.',
    price: null,
    image: images.podiIdli,
  },
  {
    slug: 'medu-vada',
    name: 'Medu Vada',
    kannada: 'ಉದ್ದಿನ ವಡೆ',
    description: 'Golden lentil fritters, crisp outside and cloud-soft within, made for dunking in hot sambar.',
    price: null,
    image: images.meduVada,
  },
  {
    slug: 'mangalore-buns',
    name: 'Mangalore Buns',
    kannada: 'ಮಂಗಳೂರು ಬನ್ಸ್',
    origin: 'Mangaluru',
    description: 'Lightly sweet, banana-scented puris from the coast. Soft, fluffy and gently crisp.',
    price: null,
    image: images.mangaloreBuns,
  },
  {
    slug: 'filter-coffee',
    name: 'Traditional Filter Coffee',
    kannada: 'ಫಿಲ್ಟರ್ ಕಾಫಿ',
    description: 'Slow-dripped decoction and frothed milk, poured from a height into a brass davara and tumbler.',
    price: null,
    image: images.filterCoffeeCard,
  },
]

export function formatPrice(price: number | null): string {
  return price === null ? '₹ —' : `₹ ${price.toLocaleString('en-IN')}`
}
