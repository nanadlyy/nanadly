/* ------------------------------------------------------------------ *
 *  CONTENT PRODUCER & TALENT AT ALL IN MEDIA
 *
 *  Instagram Reels produced for @allinkuliner.id. Kept entirely apart
 *  from Nanadly's own TikTok portfolio.
 *
 *  Covers are the posts' own cover frames, read from Instagram's
 *  official embed and stored locally so the grid loads fast. Playback
 *  uses Instagram's official embed inside this site's own modal.
 *
 *  View counts are reproduced exactly as supplied. Where none was
 *  supplied the field is omitted and no number is shown.
 * ------------------------------------------------------------------ */

import type { VideoProject } from './creatorProjects'

export interface ReelProject {
  id: string
  title: string
  /** Instagram reel shortcode. */
  code: string
  url: string
  posterSrc: string
  views?: string
}

const reel = (id: string, title: string, code: string, views?: string): ReelProject => ({
  id,
  title,
  code,
  url: `https://www.instagram.com/reel/${code}/`,
  posterSrc: `/assets/reels/${id}.webp`,
  ...(views ? { views } : {}),
})

/** Supplied view counts, highest to lowest. */
export const allInKulinerReels: ReelProject[] = [
  reel('sektor-316', 'Sektor.316 Rabbit Café', 'DGVSrXDTlnT', '138K'),
  reel('kecap-lidah', 'Kecap Lidah', 'DHxU7hFza2H', '90K'),
  reel('ah-pek-kopitiam', 'Ah Pek Kopitiam', 'DIimXUvT3cr', '70K'),
  reel('toko-roti-cengli', 'Toko Roti Cengli', 'DGxK1wqTLNy', '62K'),
  reel('bakso-gepeng', 'Bakso Gepeng', 'DIOkKTxTMI3', '56K'),
  reel('sejawat', 'Sejawat', 'DGwtdKzT9v7', '30K'),
  reel('jajanan-rans-malang', 'Jajanan Rans Malang', 'DGWFjR4TVu5', '10K'),
  reel('osk-tea', 'Osk Tea', 'DHsZGkHTjIt', '6K'),
  reel('harmoni-resto', 'Harmoni Resto', 'DFrGhuczzNq', '5K'),
  reel('delice-by-dite', 'Delice By Dite', 'DHu3CikzRNx', '5K'),
  reel('piring-asia', 'Piring Asia', 'DIG2GbGzkYj', '4K'),
]

/** No view counts were supplied for these, so none are shown. */
export const allInKulinerAdditional: ReelProject[] = [
  reel('bite-it-donut-batu', 'Bite It Donut Batu', 'DFmDwTbzWmO'),
  reel('dd-bellevue-batu', 'D&D Bellevue Batu', 'DFxObChzR2C'),
  reel('cara-cara-cafe', 'Cara-Cara Café', 'DJTfx-uTdpa'),
  reel('cosmic-cafe-games', 'Cosmic Cafe & Games', 'DI3Wc-KTTYL'),
  reel('bakery-permata-jingga', 'Bakery Permata Jingga — Dewi’s Kitchen', 'DJYbo5CTp6M'),
  reel('cimi-time', 'Cimi Time', 'DFz6GayT_t3'),
  reel('kopi-dari-hati', 'Kopi Dari Hati', 'DJ36-DfzQtt'),
  reel('kang-bubur-malang', 'Kang Bubur Malang', 'DHD1jduyfK0'),
]

export const allInKulinerAll: ReelProject[] = [
  ...allInKulinerReels,
  ...allInKulinerAdditional,
]

/* --- Page copy --- */

export const producerTitle = 'Content Producer & Talent at All In Media'
export const producerHeadline = 'Behind the scenes. In front of the camera.'

export const producerIntro = [
  'At Media Malang / All In, Nadiya worked as a Content Producer and on-camera Talent for content published by @allinkuliner.id.',
  'She took part in producing promotional and review content for local businesses, particularly across Malang’s F&B, cafe, restaurant and lifestyle scene.',
]

export interface ResponsibilityGroup {
  id: string
  title: string
  caption: string
  items: string[]
}

export const producerResponsibilities: ResponsibilityGroup[] = [
  {
    id: 'producer',
    title: 'Content Producer',
    caption: 'Planning the work and getting it made.',
    items: [
      'Content planning',
      'Concept development',
      'Content production and execution',
      'Promotional content',
      'Review content',
      'Creative coordination',
    ],
  },
  {
    id: 'talent',
    title: 'Talent',
    caption: 'Carrying the story on camera.',
    items: ['On-camera presentation', 'Content performance', 'Business and brand storytelling'],
  },
  {
    id: 'portfolio',
    title: 'Brand & Client Portfolio',
    caption: 'Who the work was for.',
    items: ['Media platforms', 'Selected client projects', 'Collaborative production'],
  },
]

export const producerDisclaimer =
  'Content was produced with the All In team. Shown as collaborative production experience, not as work completed single-handedly.'

/**
 * Reels reuse the site's own card and modal, so they get the same lazy
 * posters, the same single-player rule and the same keyboard handling
 * as every other video on the site.
 */
export function reelToProject(reel: ReelProject): VideoProject {
  return {
    id: `reel-${reel.id}`,
    title: reel.title,
    sourceType: 'instagram',
    attribution: '@allinkuliner.id',
    originalUrl: reel.url,
    posterSrc: reel.posterSrc,
    ...(reel.views ? { views: reel.views } : {}),
  }
}
