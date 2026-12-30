/* ------------------------------------------------------------------ *
 *  CREATIVE DIRECTOR — CASE STUDY DATABASE
 *
 *  Only owner-verified outcomes are filled in. Every other field is
 *  intentionally left empty: the case study page HIDES any section with
 *  no content, so nothing is invented and nothing reads as a blank
 *  template. Fill a field in and its section appears.
 *
 *  Personal TikTok creator work is deliberately NOT included here.
 * ------------------------------------------------------------------ */

import type { VideoProject } from './creatorProjects'

export interface CaseStudyResult {
  /** Big editorial number, e.g. '15.8x' */
  value: string
  label: string
  note?: string
}

export interface CaseStudy {
  slug: string
  brand: string
  /** Short positioning line under the brand name. */
  discipline: string
  /** Owner-verified outcomes. Shown as oversized figures. */
  results: CaseStudyResult[]

  /* --- Optional narrative. Empty fields hide their section. --- */
  overview?: string
  challenge?: string
  objective?: string
  creativeApproach?: string
  strategy?: string[]
  visualDirection?: string
  deliverables?: string[]
  impact?: string

  /* --- Optional media. Empty arrays hide their section. --- */
  images?: { src: string; alt: string; caption?: string }[]
  moodboard?: { src: string; alt: string }[]
  videos?: VideoProject[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'nakamura-tuban',
    brand: 'Nakamura Tuban',
    discipline: 'Creative direction · Digital campaign',
    results: [
      { value: '15.8x', label: 'ROAS', note: 'Campaign period' },
      { value: '8.98x', label: 'ROAS', note: 'Campaign period' },
    ],
  },
  {
    slug: 'hanvital',
    brand: 'Hanvital',
    discipline: 'Campaign concept · Content strategy',
    results: [{ value: '4,000+', label: 'Products sold' }],
  },
  {
    slug: 'koreabe',
    brand: 'Koreabe',
    discipline: 'Content strategy · Social media direction',
    results: [{ value: '9M+', label: 'Views', note: 'Within three months' }],
  },
]

export const resultsDisclaimer =
  'Figures are project outcomes delivered with client teams and collaborators. Shown as professional project highlights rather than individual attribution.'

export const directorHeadline = 'Beyond content. Behind the strategy.'

export const achievementsTitle = 'Selected Professional Achievements'

export const directorPositioning = [
  'Creative Direction',
  'Brand Storytelling',
  'Digital Campaigns',
  'Content Strategy',
]

export const directorIntro = [
  'As a Creative Director, I translate business objectives and brand identities into creative concepts, content strategies, and campaigns.',
  'My approach combines strategic thinking, visual storytelling, and creative execution, ensuring that every idea has a clear purpose and direction.',
]

export function getCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug)
}

export function nextCaseStudy(slug: string): CaseStudy {
  const i = caseStudies.findIndex((c) => c.slug === slug)
  return caseStudies[(i + 1) % caseStudies.length]
}
