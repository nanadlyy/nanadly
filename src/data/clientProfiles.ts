/* ------------------------------------------------------------------ *
 *  BRAND & CLIENT DIRECTORY
 *
 *  An editorial take on a social profile — not a copy of Instagram's UI.
 *
 *  WHAT IS REAL HERE
 *  - Brand names, usernames and profile links are as supplied.
 *  - `feedImage` is an owner-supplied screenshot of that brand's own
 *    feed. Only three were supplied, so only three carry one.
 *  - `posts` are real post covers already stored in this project.
 *
 *  WHAT IS DELIBERATELY ABSENT
 *  - No follower counts, post counts or biographies. None were supplied
 *    and none are inferred, so the card simply does not show them.
 *  - Where no authorised profile image exists the card falls back to a
 *    typographic monogram. It never invents a logo.
 *
 *  TO ADD A PROFILE PREVIEW: drop a screenshot into
 *  /public/assets/brands/ and set `feedImage`.
 * ------------------------------------------------------------------ */

export interface ClientProfile {
  id: string
  name: string
  handle: string
  url: string
  industry?: string
  /** One supplied line about the work. Never invented. */
  note?: string
  /** Owner-supplied screenshot of the brand's own feed. */
  feedImage?: { src: string; alt: string }
  /** Authorised avatar, where one is available from an official embed. */
  avatar?: string
  /** Real post covers held in this project. */
  posts?: { src: string; alt: string; href?: string }[]
}

/** Creative Director clients. Performance data links by id. */
export const directorClients: ClientProfile[] = [
  {
    id: 'cipta-jaya',
    name: 'Cipta Jaya Pig Farm',
    handle: '@ciptajayafarm',
    url: 'https://www.instagram.com/ciptajayafarm/',
    industry: 'Agriculture & Livestock',
    feedImage: {
      src: '/assets/design/cipta-jaya-feed.webp',
      alt: 'Screenshot of the @ciptajayafarm Instagram feed',
    },
  },
  {
    id: 'cita-indonesia',
    name: 'CITA Indonesia',
    handle: '@citaindonesia',
    url: 'https://www.instagram.com/citaindonesia/',
  },
  {
    id: 'rene-beton',
    name: 'Rene Beton',
    handle: '@renebeton_',
    url: 'https://www.instagram.com/renebeton_/',
    industry: 'Construction & Building Materials',
  },
  {
    id: 'brickon',
    name: 'BRICKON',
    handle: '@brickon.id',
    url: 'https://www.instagram.com/brickon.id/',
    industry: 'Construction & Building Materials',
    feedImage: {
      src: '/assets/design/brickon-feed.webp',
      alt: 'Screenshot of the @brickon.id Instagram feed',
    },
  },
  {
    id: 'roti-sandy',
    name: 'Roti Sandy',
    handle: '@roti_sandy',
    url: 'https://www.instagram.com/roti_sandy/',
    industry: 'F&B, Bakery & Local Business',
    feedImage: {
      src: '/assets/design/roti-sandy-feed.webp',
      alt: 'Screenshot of the @roti_sandy Instagram feed',
    },
  },
  {
    id: 'abby-coffee',
    name: 'ABBY Coffee',
    handle: '@abbycoffeecompany',
    url: 'https://www.instagram.com/abbycoffeecompany/',
    industry: 'Coffee & Hospitality',
  },
  {
    id: 'darman-coffee',
    name: 'Darman Coffee',
    handle: '@darmancoffee',
    url: 'https://www.instagram.com/darmancoffee/',
    industry: 'Coffee & Hospitality',
  },
  {
    id: 'faith-journeys',
    name: 'Faith Journeys',
    handle: '@faith.journeys',
    url: 'https://www.instagram.com/faith.journeys/',
  },
]

export const andManyMore = 'And many more...'

export const directorClientsNote =
  'Selected accounts worked on as part of a creative team. Shown as client experience, not as sole account ownership.'
