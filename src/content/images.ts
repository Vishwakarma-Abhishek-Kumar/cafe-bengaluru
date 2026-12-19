/**
 * Image manifest. Every photo on the site is referenced from here.
 *
 * These are free-licence placeholder photos from Unsplash (https://unsplash.com/license).
 * They do not show Cafe Bengaluru's own food. Replace each `id` with the
 * restaurant's own photography before launch: either another Unsplash photo id,
 * or switch `src` in src/lib/image.ts to local files.
 *
 * Coffee photos are the scarcest on Unsplash, so `heroCoffee` and
 * `experienceCoffee` share one photo. Replace those first.
 */

export type Photo = {
  /** Unsplash photo id (the part after "photo-" in images.unsplash.com URLs). */
  id: string
  alt: string
  /** Natural width : height, used for layout and to avoid layout shift. */
  ratio: readonly [number, number]
  /** CSS object-position for cropping. */
  position?: string
}

const photo = (id: string, alt: string, ratio: readonly [number, number], position?: string): Photo => ({
  id,
  alt,
  ratio,
  position,
})

export const images = {
  hero: photo(
    '1791209135209-5fe1e8295b47',
    'A golden, crisp masala dosa rolled on a steel platter with chutney and sambar',
    [3, 2],
    '58% 50%',
  ),
  heroCoffee: photo(
    '1668236482744-b48b28650f12',
    'A brass South Indian filter coffee maker surrounded by roasted coffee beans',
    [2, 3],
    '50% 40%',
  ),

  story: photo(
    '1625398407796-82650a8c135f',
    'A traditional South Indian meal served on a banana leaf with rice, curries and payasam',
    [1, 1],
  ),
  storyInset: photo(
    '1741376509680-9517d487689f',
    'Idli, vada and chutneys in a steel tray on a banana leaf, with a cup of coffee',
    [3, 2],
  ),

  benneDosa: photo('1743615467204-8fdaa85ff2db', 'A thick, golden dosa on a banana leaf with three bowls of chutney and sambar', [4, 3]),
  mysoreMasalaDosa: photo('1668236543090-82eba5ee5976', 'A long golden masala dosa beside small bowls of chutney, sambar and potato masala', [3, 2]),
  gheePodiDosa: photo('1694849789325-914b71ab4075', 'A crisp, red-tinged podi dosa folded on a banana leaf with sambar and coconut chutney', [4, 3]),
  thatteIdli: photo('1736239093796-68c998a84b96', 'Two plate-sized thatte idlis on a banana leaf with podi', [3, 2]),
  podiIdli: photo('1788621879512-0aefb7a774ff', 'Idlis coated in orange podi spice powder with chutney and sambar on a banana leaf', [3, 4]),
  meduVada: photo('1683533678059-63c6a0e9e3ef', 'A stack of golden medu vadas on a banana leaf with sliced onion', [2, 3]),
  mangaloreBuns: photo('1789990642036-e10c2df4fc81', 'Puffed, golden fried breads with a bowl of spiced potato curry', [3, 4]),
  filterCoffeeCard: photo('1757918391899-1341f7b285fb', 'A steel tumbler of frothy filter coffee in low, warm light', [3, 2], '40% 50%'),

  coffee: photo('1758387941825-a6ecaec9c14d', 'Freshly poured filter coffee in a traditional brass davara and tumbler', [4, 5]),

  experienceLeaf: photo('1788619378696-c77352c43a88', 'A hand reaching for food from a traditional meal laid out on banana leaves', [1, 1]),
  experienceDosa: photo('1751560455942-f859f1215826', 'A freshly made rolled dosa on a banana leaf with sambar and chutney', [4, 5]),
  experienceChutneys: photo('1680359871322-aabe6b33eff5', 'Idlis on a banana leaf surrounded by bowls of sambar and chutneys and whole spices', [3, 2]),
  experienceCoffee: photo('1668236482744-b48b28650f12', 'A brass filter coffee maker with roasted coffee beans', [2, 3]),
  experienceHospitality: photo('1582228096960-7f5d2ec4aa8e', 'A warm restaurant dining room with wooden tables laid for guests', [3, 4]),

  gallery: [
    photo('1680359870490-d49895a285dd', 'A masala dosa on a banana leaf with chutneys, spices and pink blossoms', [3, 2]),
    photo('1787024231387-edccb8c44700', 'Idli, vada and dosa on a banana leaf with coconut chutney', [3, 4]),
    photo('1725483990122-802996d84699', 'A dosa cooking on a hot iron pan', [3, 2]),
    photo('1692616726788-08f0359d9c27', 'Medu vadas with coconut and chutney on a dark table', [2, 3]),
    photo('1749137011592-0a77520c82dc', 'A cosy, softly lit restaurant interior', [2, 3]),
    photo('1638204380661-db83014e4a7b', 'A cook pouring a hot drink from height at a busy counter', [3, 2]),
    photo('1741376509047-66dae5df90f9', 'Idlis with sambar and chutneys arranged on a banana leaf', [3, 2]),
    photo('1689079564957-83e3641c7fd8', 'A restaurant dining room with wooden shelves and brass vessels', [1, 2]),
    photo('1743517894265-c86ab035adef', 'A crisp triangular dosa on a banana leaf in a steel tray', [4, 3]),
    photo('1730191843435-073792ba22bc', 'Medu vadas with sambar and coconut chutney', [9, 16]),
  ],
} as const
