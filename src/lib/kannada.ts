const DIGITS = '೦೧೨೩೪೫೬೭೮೯'

/** 3 → "೦೩": Kannada numerals, used decoratively beside the Latin ones read by screen readers. */
export function kannadaNumeral(n: number, pad = 2): string {
  return String(n)
    .padStart(pad, '0')
    .replace(/\d/g, (d) => DIGITS[Number(d)])
}
