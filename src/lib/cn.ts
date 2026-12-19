export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_SILK = [0.65, 0, 0.35, 1] as const
