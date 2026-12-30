/**
 * Audience numbers. EDIT ME when the figures change.
 * Only verified, owner-supplied values belong here — no estimated
 * demographics, engagement rates or conversion data.
 *
 * `to` drives the scroll-triggered count-up. It is only ever the number
 * already written in `value`; the prefix and suffix are what make the
 * figure read correctly, so the animation can never show a number the
 * owner did not supply.
 */

export interface SocialStat {
  value: string
  label: string
  note?: string
  /** Count-up target. */
  to: number
  /** One decimal place where the figure has one. */
  decimals?: number
  prefix?: string
  suffix?: string
}

export const socialStats: SocialStat[] = [
  { value: '1.4K', label: 'TikTok followers', note: '@nanadly', to: 1.4, decimals: 1, suffix: 'K' },
  {
    value: '2.4K',
    label: 'Instagram followers',
    note: '@nadiyaarnds',
    to: 2.4,
    decimals: 1,
    suffix: 'K',
  },
  { value: '86K+', label: 'Total TikTok likes', to: 86, suffix: 'K+' },
  { value: '5K+', label: 'Average views per post', to: 5, suffix: 'K+' },
  { value: '100K+', label: 'Views on multiple videos', to: 100, suffix: 'K+' },
]

/** Compact set used on the highlights strip. */
export const highlightStats: SocialStat[] = socialStats

export const audienceCta =
  'Let’s create something people want to watch, share, and experience.'
