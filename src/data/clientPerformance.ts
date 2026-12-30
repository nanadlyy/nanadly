/* ------------------------------------------------------------------ *
 *  KEY CLIENTS & PERFORMANCE
 *
 *  Every number below was supplied by the owner and is reproduced
 *  exactly. Nothing is rounded, rescaled or inferred.
 *
 *  Three metric shapes, so a chart never distorts what it is showing:
 *    • 'beforeAfter' — a real starting and ending value. Two bars,
 *      scaled against each other, both values labelled.
 *    • 'growth'      — a percentage change with no supplied absolute
 *      values. Drawn against a baseline explicitly labelled 100, so no
 *      starting or ending count is ever invented.
 *    • 'total'       — one supplied figure, shown as a single number.
 *
 *  Results were delivered with client teams and collaborators. The
 *  disclaimer under the section says so.
 * ------------------------------------------------------------------ */

export type ClientMetric =
  | {
      kind: 'beforeAfter'
      label: string
      before: number
      after: number
      /** How the raw numbers should read, e.g. '3,422'. */
      beforeLabel: string
      afterLabel: string
      growth?: string
      period?: string
    }
  | {
      kind: 'growth'
      label: string
      /** Percentage change, as supplied. */
      percent: number
      display: string
      period?: string
    }
  | {
      kind: 'total'
      label: string
      display: string
      period?: string
    }

export interface ClientPerformance {
  id: string
  brand: string
  /** Matches a `clientProfiles` id where a profile exists. */
  profileId?: string
  industry: string
  metrics: ClientMetric[]
  /**
   * Supplied but NOT displayed, because the wording is ambiguous and
   * publishing it either way would be a guess. Listed in HANDOVER.md as
   * a question for the owner.
   */
  pendingClarification?: string
}

export const clientPerformance: ClientPerformance[] = [
  {
    id: 'cipta-jaya',
    brand: 'Cipta Jaya Pig Farm',
    profileId: 'cipta-jaya',
    industry: 'Agriculture & Livestock',
    metrics: [
      {
        kind: 'growth',
        label: 'Instagram views growth',
        percent: 835,
        display: '+835%',
        period: 'In one month',
      },
      { kind: 'total', label: 'TikTok views', display: '750.2K', period: 'In 28 days' },
    ],
    pendingClarification:
      'A figure of 5.4K → 11.9K was supplied without saying whether it counts Instagram views or Instagram followers. It is held here until the owner confirms which, rather than published under a label that might be wrong.',
  },
  {
    id: 'roti-sandy',
    brand: 'Roti Sandy',
    profileId: 'roti-sandy',
    industry: 'F&B, Bakery & Local Business',
    metrics: [
      {
        kind: 'growth',
        label: 'Instagram views growth',
        percent: 199.5,
        display: '+199.5%',
        period: 'In 90 days',
      },
      {
        kind: 'beforeAfter',
        label: 'Instagram followers',
        before: 3422,
        after: 4841,
        beforeLabel: '3,422',
        afterLabel: '4,841',
        growth: '+41.5%',
      },
    ],
  },
  {
    id: 'cita-indonesia',
    brand: 'CITA Indonesia',
    profileId: 'cita-indonesia',
    industry: 'Brand & Consumer',
    metrics: [
      { kind: 'growth', label: 'Instagram views', percent: 152.9, display: '+152.9%' },
      { kind: 'growth', label: 'Organic reach', percent: 122.4, display: '+122.4%' },
      { kind: 'growth', label: 'Engagement', percent: 171.2, display: '+171.2%' },
    ],
  },
  {
    id: 'rene-beton',
    brand: 'Rene Beton',
    profileId: 'rene-beton',
    industry: 'Construction & Building Materials',
    metrics: [
      {
        kind: 'beforeAfter',
        label: 'TikTok views',
        before: 5000,
        after: 41800,
        beforeLabel: '5K',
        afterLabel: '41.8K',
        growth: '+736%',
      },
      { kind: 'total', label: 'Instagram followers', display: '1,000+' },
    ],
  },
  {
    id: 'brickon',
    brand: 'BRICKON',
    profileId: 'brickon',
    industry: 'Construction & Building Materials',
    metrics: [
      {
        kind: 'beforeAfter',
        label: 'TikTok followers',
        before: 0,
        after: 342,
        beforeLabel: '0',
        afterLabel: '342',
        period: 'In three months',
      },
      { kind: 'total', label: 'Advertising reach', display: '159,286 accounts' },
      { kind: 'total', label: 'Advertising spend', display: 'Rp393,978' },
    ],
  },
  {
    id: 'autokozmetika',
    brand: 'Autokozmetika & Yoong Motor',
    industry: 'Automotive',
    metrics: [
      {
        kind: 'beforeAfter',
        label: 'Instagram views',
        before: 80529,
        after: 330904,
        beforeLabel: '80,529',
        afterLabel: '330,904',
        growth: '+310.9%',
      },
      {
        kind: 'beforeAfter',
        label: 'Engagement',
        before: 467,
        after: 3982,
        beforeLabel: '467',
        afterLabel: '3,982',
        growth: '+753.2%',
      },
    ],
  },
  {
    id: 'abby-coffee',
    brand: 'ABBY Coffee',
    profileId: 'abby-coffee',
    industry: 'Coffee & Hospitality',
    metrics: [
      {
        kind: 'beforeAfter',
        label: 'Instagram views',
        before: 3498,
        after: 66803,
        beforeLabel: '3,498',
        afterLabel: '66,803',
        growth: '+1,810.3%',
      },
    ],
  },
]

export const performanceTitle = 'Key Clients & Performance'

export const performanceIntro =
  'Social media and campaign results from client projects, shown exactly as reported.'

export const performanceDisclaimer =
  'Figures are project outcomes delivered together with client teams and collaborators, shown as professional project results rather than individual attribution.'

export function performanceFor(profileId: string): ClientPerformance | undefined {
  return clientPerformance.find((c) => c.profileId === profileId)
}
