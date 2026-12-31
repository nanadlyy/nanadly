/* ------------------------------------------------------------------ *
 *  BRAND & CLIENT DIRECTORY
 *
 *  An editorial take on a social profile, not a copy of Instagram's UI.
 *
 *  WHAT IS REAL HERE
 *  - Brand names, usernames and profile links are as supplied.
 *  - `feedImage` is an owner-supplied screenshot of that brand's own
 *    profile, with the phone's status bar cropped away.
 *  - `avatar` is that brand's own profile picture, taken from the same
 *    screenshot. Nothing is redrawn or recoloured.
 *  - `posts` are real post covers already stored in this project.
 *
 *  WHAT IS DELIBERATELY ABSENT
 *  - No follower counts, post counts or biographies are repeated as
 *    data. Where a screenshot shows them they are part of the
 *    photograph of the real profile, not a figure this site asserts.
 *  - A brand with no supplied screenshot gets a compact card. The card
 *    never invents a logo, a feed or a statistic.
 *
 *  TO ADD A PROFILE PREVIEW: drop the screenshot into
 *  /public/assets/profiles/, the avatar into /public/assets/brands/,
 *  and set `feedImage` and `avatar`.
 * ------------------------------------------------------------------ */

export interface ClientProfile {
  id: string
  name: string
  handle: string
  url: string
  industry?: string
  /** One supplied line about the work. Never invented. */
  note?: string
  /** Owner-supplied screenshot of the brand's own profile. */
  feedImage?: { src: string; alt: string }
  /** The brand's own profile picture, cropped from that screenshot. */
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
      alt: 'The @ciptajayafarm Instagram feed',
    },
  },
  {
    id: 'cita-indonesia',
    name: 'CITA Indonesia',
    handle: '@citaindonesia',
    url: 'https://www.instagram.com/citaindonesia/',
    industry: 'Vitamins & Supplements',
    avatar: '/assets/brands/cita-indonesia.webp',
    feedImage: {
      src: '/assets/profiles/cita-indonesia.webp',
      alt: 'The @citaindonesia Instagram profile',
    },
  },
  {
    id: 'rene-beton',
    name: 'Rene Beton',
    handle: '@renebeton_',
    url: 'https://www.instagram.com/renebeton_/',
    industry: 'Construction & Building Materials',
    avatar: '/assets/brands/rene-beton.webp',
    feedImage: {
      src: '/assets/profiles/rene-beton.webp',
      alt: 'The @renebeton_ Instagram profile',
    },
  },
  {
    id: 'brickon',
    name: 'BRICKON',
    handle: '@brickon.id',
    url: 'https://www.instagram.com/brickon.id/',
    industry: 'Construction & Building Materials',
    feedImage: {
      src: '/assets/design/brickon-feed.webp',
      alt: 'The @brickon.id Instagram feed',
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
      alt: 'The @roti_sandy Instagram feed',
    },
  },
  {
    id: 'abby-coffee',
    name: 'ABBY Coffee',
    handle: '@abbycoffeecompany',
    url: 'https://www.instagram.com/abbycoffeecompany/',
    industry: 'Coffee & Hospitality',
    avatar: '/assets/brands/abby-coffee.webp',
    feedImage: {
      src: '/assets/profiles/abby-coffee.webp',
      alt: 'The @abbycoffeecompany Instagram profile',
    },
  },
  {
    id: 'darman-coffee',
    name: 'Darman Coffee',
    handle: '@darmancoffee',
    url: 'https://www.instagram.com/darmancoffee/',
    industry: 'Coffee & Hospitality',
    avatar: '/assets/brands/darman-coffee.webp',
    feedImage: {
      src: '/assets/profiles/darman-coffee.webp',
      alt: 'The @darmancoffee Instagram profile',
    },
  },
  {
    id: 'faith-journeys',
    name: 'Faith Journeys',
    handle: '@faith.journeys',
    url: 'https://www.instagram.com/faith.journeys/',
    industry: 'Faith & Community',
    feedImage: {
      src: '/assets/profiles/faith-journeys.webp',
      alt: 'The @faith.journeys Instagram feed',
    },
  },
]

export const andManyMore = 'And many more...'

export const directorClientsNote =
  'Accounts I worked on as part of a creative team. Each one is client experience rather than an account I owned.'
