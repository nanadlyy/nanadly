/* ------------------------------------------------------------------ *
 *  CONTENT CREATOR — PROJECT DATABASE
 *
 *  Every title, URL and view count below was supplied by the owner.
 *  Nothing here is estimated. Where a view count was not supplied the
 *  `views` field is omitted and the card simply shows no number.
 *
 *  HOW TO EDIT
 *  - Add / remove / reorder entries in the arrays below. The UI reads
 *    `creatorProjects` only, so no component needs touching.
 *  - A project can sit in several niches: list them all in `categories`.
 *  - `originalUrl` keeps the link exactly as the owner supplied it.
 *    `canonicalUrl` is the resolved post URL and is what the site links
 *    to and plays. Keep both.
 *  - To get in-site playback from your own file, drop an authorised MP4
 *    into /public/assets/videos/ and set:
 *        sourceType: 'mp4', videoSrc: '/assets/videos/<file>.mp4',
 *        posterSrc:  '/assets/thumbnails/<file>.webp'
 *    (optionally previewSrc: a short muted clip for desktop hover preview)
 *  - Otherwise entries stay `sourceType: 'tiktok'` and play through
 *    TikTok's official embed player inside the site's own modal.
 * ------------------------------------------------------------------ */

export type CreatorCategoryId =
  | 'places'
  | 'cafe'
  | 'fnb'
  | 'events'
  | 'photo'
  | 'fashion'
  | 'wellness'
  | 'entertainment'
  | 'retail'

export type VideoSourceType =
  | 'mp4'
  | 'hosted'
  | 'tiktok'
  | 'instagram'
  | 'youtube'
  | 'vimeo'
  | 'gallery'

export interface VideoProject {
  /** Stable slug — used for React keys and deep links. */
  id: string
  title: string
  /** One project can belong to several niches. Reels carry none. */
  categories?: CreatorCategoryId[]
  /** The link exactly as the owner supplied it. Never rewritten. */
  originalUrl: string
  /** Resolved canonical post URL, where the short link could be followed. */
  canonicalUrl?: string
  sourceType: VideoSourceType
  /** Self-hosted / authorised file or hosted URL (mp4, hosted). */
  videoSrc?: string
  /** Short muted clip for desktop hover preview. */
  previewSrc?: string
  /** Thumbnail / poster frame. */
  posterSrc?: string
  /** Gallery images for photo-based posts (sourceType: 'gallery'). */
  images?: { src: string; alt: string }[]
  /** Owner-supplied view count, e.g. '184K'. Omit when not supplied. */
  views?: string
  description?: string
  /** Defaults to '9/16'. */
  aspectRatio?: string
  /**
   * Optional city tag, matching a `coverageCities` id. Only set this where
   * the location is actually confirmed — a tagged work shows up on the
   * coverage map for that city. Untagged works simply don't appear there.
   */
  city?: string
  /**
   * Who published the post, when it is not Nanadly's own channel. Used in
   * alt text so work made for a client is never described as hers alone.
   */
  attribution?: string
  /**
   * Set when the supplied record could not be verified. Entries carrying
   * this are kept in the database but never published, so nothing
   * unverified reaches a visitor.
   */
  unresolved?: string
}

export interface CreatorCategory {
  id: CreatorCategoryId | 'all'
  label: string
  /** Shorter label for tight filter bars. */
  short?: string
  blurb?: string
}

/** Filter bar, in display order. */
export const creatorCategories: CreatorCategory[] = [
  { id: 'all', label: 'All Works', short: 'All' },
  {
    id: 'places',
    label: 'Places To Go, Travel & Hospitality',
    short: 'Places To Go',
    blurb: 'Local discovery, days out and places worth the drive.',
  },
  {
    id: 'cafe',
    label: 'Cafe, Coffee Shop & Hangout',
    short: 'Cafe & Coffee',
    blurb: 'Where to sit, what to order, and how the room feels.',
  },
  {
    id: 'fnb',
    label: 'Food & Beverage',
    short: 'Food & Beverage',
    blurb: 'Restaurants, street food and the dish people come back for.',
  },
  {
    id: 'events',
    label: 'Events, Community & Activities',
    short: 'Events',
    blurb: 'Festivals, markets and the energy of a crowd.',
  },
  {
    id: 'photo',
    label: 'Photobox, Photography & Creative Experiences',
    short: 'Photography',
    blurb: 'Photo studios, booths and things made to be documented.',
  },
  {
    id: 'fashion',
    label: 'Fashion, Beauty & Lifestyle',
    short: 'Fashion & Beauty',
    blurb: 'Honest, lived-in product and style storytelling.',
  },
  {
    id: 'wellness',
    label: 'Wellness & Self-Care',
    short: 'Wellness',
    blurb: 'Treatments, therapy and taking the time.',
  },
  {
    id: 'entertainment',
    label: 'Entertainment & Movie Reviews',
    short: 'Entertainment',
    blurb: 'What to watch, said plainly.',
  },
  {
    id: 'retail',
    label: 'Retail & Shopping Experiences',
    short: 'Retail',
    blurb: 'Supermarkets, stores and the weekly shop.',
  },
]

/** Content pillars, shown as an editorial list on the Content Creator page. */
export const contentPillars: { title: string; note: string; primary?: boolean }[] = [
  {
    title: 'Places To Go & Local Discovery',
    note: 'The core niche — finding the spot before everyone else does.',
    primary: true,
  },
  { title: 'Cafe & Coffee Shop Culture', note: 'The room, the order, the reason to stay.' },
  {
    title: 'Food & Beverage',
    note: 'Restaurants and street food, told through what is on the plate.',
    primary: true,
  },
  { title: 'Events & Community', note: 'Coverage that captures how it actually felt.' },
  { title: 'Fashion, Beauty & Lifestyle', note: 'Honest, lived-in product storytelling.' },
  { title: 'Photography & Creative Experiences', note: 'Places built to be photographed.' },
]

/** Coverage area. Madiun is home base, not a limit. */
export const coverageTitle = 'Based in Madiun, Ready to Explore Beyond.'

export interface CoverageCity {
  id: string
  name: string
  /** Home base, regularly covered, or open to arrangement. */
  status: 'home' | 'covered' | 'open'
  note: string
  /** Position as a percentage of the map frame. Derived from real
   *  coordinates (Natural Earth 1:50m, equirectangular) — see README. */
  x: number
  y: number
  /** Which side of the marker the label sits on. */
  align?: 'left' | 'right'
}

export const coverageCities: CoverageCity[] = [
  {
    id: 'madiun',
    name: 'Madiun',
    status: 'home',
    note: 'Home base — where most of the discovery content starts.',
    x: 45.4,
    y: 47.2,
    align: 'right',
  },
  {
    id: 'ponorogo',
    name: 'Ponorogo',
    status: 'covered',
    note: 'Within regular travelling distance.',
    x: 44.1,
    y: 56.7,
    align: 'left',
  },
  {
    id: 'solo',
    name: 'Solo',
    status: 'covered',
    note: 'Within regular travelling distance.',
    x: 31.2,
    y: 44.7,
    align: 'left',
  },
  {
    id: 'yogyakarta',
    name: 'Yogyakarta',
    status: 'covered',
    note: 'Within regular travelling distance.',
    x: 21.8,
    y: 53.8,
    align: 'left',
  },
  {
    id: 'malang',
    name: 'Malang',
    status: 'covered',
    note: 'Within regular travelling distance.',
    x: 68.0,
    y: 60.7,
    align: 'right',
  },
  {
    id: 'surabaya',
    name: 'Surabaya',
    status: 'covered',
    note: 'Within regular travelling distance.',
    x: 70.5,
    y: 32.3,
    align: 'right',
  },
]

export const coverageNote = 'Available for collaborations across Indonesia by arrangement.'


/* ------------------------------------------------------------------ *
 *  Discovery & F&B — the original database, preserved exactly.
 *  Titles, links and view counts are unchanged; only the category
 *  taxonomy was widened, so each entry now lists its niche(s).
 * ------------------------------------------------------------------ */

const discoveryProjects: VideoProject[] = [
  {
    id: 'warteg-99',
    title: 'Warteg 99',
    categories: ['fnb'],
    views: '184K',
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/warteg-99.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7684293562657295636',
  },
  {
    id: 'teazzi',
    title: 'Teazzi',
    categories: ['fnb'],
    views: '153K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/teazzi.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7662057724061994261',
  },
  {
    id: 'misoa-fu-153k',
    title: 'Misoa Fu',
    categories: ['fnb'],
    views: '153K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/misoa-fu-153k.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7683412505720343828',
  },
  {
    id: 'sinaria-coffee',
    title: 'Sinaria Coffee',
    categories: ['fnb'],
    views: '138K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/sinaria-coffee.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7656326115887303956',
  },
  {
    id: 'a24-plus',
    title: 'A24+',
    categories: ['places'],
    views: '113K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/a24-plus.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7678358851875343636',
  },
  {
    id: 'paratamu',
    title: 'Paratamu',
    categories: ['places'],
    views: '104K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/paratamu.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7650544424513965332',
  },
  {
    id: 'jangkrik-festival',
    title: 'Jangkrik Festival',
    categories: ['events'],
    views: '94K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/jangkrik-festival.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7676568372594773268',
  },
  {
    id: 'deerkeik',
    title: 'Deerkeik',
    categories: ['fnb'],
    views: '90K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/deerkeik.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7692469580106566933',
  },
  {
    id: 'misoa-fu-80k',
    title: 'Misoa Fu',
    categories: ['fnb'],
    views: '80K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/misoa-fu-80k.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7682431343216643349',
  },
  {
    id: 'superland',
    title: 'Superland',
    categories: ['places'],
    views: '78K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/superland.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7713779241476902165',
  },
  {
    id: 'smash-x-coffee',
    title: 'Smash x Coffee',
    categories: ['fnb'],
    views: '53K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/smash-x-coffee.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7677214221939068181',
  },
  {
    id: 'est-solo',
    title: 'EST Solo',
    categories: ['fnb'],
    views: '40K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/est-solo.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7715258305643384085',
  },
  {
    id: 'pizza-tarik',
    title: 'Pizza Tarik',
    categories: ['fnb'],
    views: '40K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/pizza-tarik.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7719003068024507669',
  },
  {
    id: 'soto-betawi',
    title: 'Soto Betawi',
    categories: ['fnb'],
    views: '25K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/soto-betawi.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7669707629299535125',
  },
  {
    id: 'cititrans',
    title: 'Cititrans',
    categories: ['places'],
    views: '12K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/cititrans.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7712409033038253332',
  },
]

/* ------------------------------------------------------------------ *
 *  Fashion, Beauty & Lifestyle — Eterniskin leads, as specified.
 *  No view counts were supplied for these, so none are shown.
 * ------------------------------------------------------------------ */

const lifestyleBeautyProjects: VideoProject[] = [
  {
    id: 'eterniskin',
    title: 'Eterniskin',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/eterniskin.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7685724542894935317',
  },
  {
    id: 'eterniskin-photo',
    title: 'Eterniskin',
    categories: ['fashion'],
    description: 'Photo post.',
    sourceType: 'gallery',
    posterSrc: '/assets/thumbnails/eterniskin-photo.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/photo/7685048253494103316',
    aspectRatio: '4 / 5',
    /* The real slides from the post itself, shown in the in-site gallery. */
    images: [
      {
        src: '/assets/thumbnails/eterniskin-photo.webp',
        alt: 'Eterniskin photo post by Nanadly — first slide',
      },
      {
        src: '/assets/thumbnails/eterniskin-photo-2.webp',
        alt: 'Eterniskin photo post by Nanadly — second slide',
      },
    ],
  },
  {
    id: 'icon-beauty',
    title: 'Icon Beauty',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/icon-beauty.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7681853875959221524',
  },
  {
    id: 'herborist',
    title: 'Herborist',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/herborist.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7713355724381850900',
  },
  {
    id: 'nadfieca',
    title: 'Nadfieca',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/nadfieca.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7719434465726008582',
  },
  {
    id: 'mascara-purbasari',
    title: 'Mascara Purbasari',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/mascara-purbasari.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7701918403811937556',
  },
  {
    id: 'britney-perfume-niken-salindry',
    title: 'Britney Perfume x Niken Salindry',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/britney-perfume-niken-salindry.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7700535750164581684',
  },
  {
    id: 'issnow-aromatique',
    title: 'Issnow Aromatique Perfume',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/issnow-aromatique.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7710913855915920660',
  },
  {
    id: 'purbasari-lipstick',
    title: 'Purbasari Lipstick',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/purbasari-lipstick.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7710424059468696853',
  },
  {
    id: 'hint-perfume',
    title: 'Hint Perfume',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/hint-perfume.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7698544625585278260',
  },
  {
    id: 'the-body-tale-hibiscus-crimson',
    title: 'The Body Tale: Hibiscus Crimson',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/the-body-tale-hibiscus-crimson.webp',
    originalUrl: 'https://www.tiktok.com/@nanadly/video/7696360126470458645',
  },
]

/* ------------------------------------------------------------------ *
 *  Added in the latest expansion. Each `originalUrl` is the short link
 *  exactly as supplied; `canonicalUrl` is what it resolves to.
 * ------------------------------------------------------------------ */

const expansionProjects: VideoProject[] = [
  {
    id: 'padhang-mbranang',
    title: 'Padhang Mbranang Event',
    categories: ['places', 'events'],
    views: '80K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/padhang-mbranang.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6c8sC/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7666104380805958933',
  },
  {
    id: 'terassenja',
    title: 'Terassenja',
    categories: ['places'],
    views: '60K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/terassenja.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjn5Ng/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7708219952045493505',
  },
  {
    id: 'taman-jatimori',
    title: 'Taman Jatimori',
    categories: ['places'],
    views: '9K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/taman-jatimori.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjpFK5/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7704676101045505301',
  },
  {
    id: 'solo-24-jam',
    title: '24 Jam Solo Kemana Aja',
    categories: ['places'],
    city: 'solo',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/solo-24-jam.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjWmxE/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7710181655733882133',
  },
  {
    id: 'malang-travel',
    title: 'Malang Travel',
    categories: ['places'],
    city: 'malang',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/malang-travel.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjtrDm/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7715990918758665493',
  },
  {
    id: 'hotel-amira-solo',
    title: 'Hotel Amira Solo',
    categories: ['places'],
    city: 'solo',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/hotel-amira-solo.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjVEf7/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7709128227733785876',
  },
  {
    id: 'telaga-ngebel',
    title: 'Telaga Ngebel',
    categories: ['places'],
    city: 'ponorogo',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/telaga-ngebel.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMQgQF/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7695785580759698709',
  },
  {
    id: 'boost',
    title: 'Boost',
    categories: ['cafe'],
    views: '33K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/boost.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6RDdg/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7687126324191726869',
  },
  {
    id: 'sleepy-owl',
    title: 'Sleepy Owl',
    categories: ['cafe'],
    views: '16K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/sleepy-owl.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjKfrB/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7719560637474491669',
  },
  {
    id: 'neoharu-coffee',
    title: 'Neoharu Coffee',
    categories: ['cafe'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/neoharu-coffee.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6DqfP/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7709499945048640788',
  },
  {
    id: 'kopi-marga',
    title: 'Kopi Marga',
    categories: ['cafe'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/kopi-marga.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6BE71/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7717493581316951317',
  },
  {
    id: 'bento-kopi',
    title: 'Bento Kopi',
    categories: ['cafe'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/bento-kopi.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6d5Ec/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7684683716093938965',
  },
  {
    id: 'kopi-kenangan',
    title: 'Kopi Kenangan',
    categories: ['cafe'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/kopi-kenangan.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6fU2v/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7683515315040587028',
  },
  {
    id: 'house-of-kymee',
    title: 'House of Kymee Coffee',
    categories: ['cafe'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/house-of-kymee.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM65QVS/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7678153507605695764',
  },
  {
    id: 'sukajadi-coffee',
    title: 'Sukajadi Coffee',
    categories: ['cafe'],
    city: 'madiun',
    sourceType: 'tiktok',
    /* The post's own cover frame is solid black, so it would read as a
       broken image. The card falls back to its typographic placeholder
       until a usable still is supplied. */
    originalUrl: 'https://vt.tiktok.com/ZStM65crx/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7673323618599767317',
  },
  {
    id: 'jiyo-zine-workshop',
    title: 'Jiyo Coffee — Zine Workshop',
    categories: ['cafe', 'events'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/jiyo-zine-workshop.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMXYe4/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7705055291703840021',
  },
  {
    id: 'ichiban-sushi',
    title: 'Ichiban Sushi',
    categories: ['fnb'],
    views: '38K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/ichiban-sushi.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6nVgg/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7672420517281795349',
  },
  {
    id: 'mie-bakar',
    title: 'Mie Bakar',
    categories: ['fnb'],
    views: '29K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/mie-bakar.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMAFnb/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7653138933261405460',
  },
  {
    id: 'sendai-ramen',
    title: 'Sendai Ramen',
    categories: ['fnb'],
    views: '23K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/sendai-ramen.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMj9Kcm/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7696039878378769685',
  },
  {
    id: 'labore-malang',
    title: 'Labore Malang',
    categories: ['fnb'],
    views: '14K',
    city: 'malang',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/labore-malang.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjfHLT/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7690826328815275265',
  },
  {
    id: 'taichan-jero-pasar',
    title: 'Taichan Jero Pasar',
    categories: ['fnb'],
    views: '14K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/taichan-jero-pasar.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM63PqH/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7665174393550589205',
  },
  {
    id: 'deerkeik-12k',
    title: 'Deerkeik',
    categories: ['fnb'],
    views: '12K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/deerkeik-12k.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6bXQc/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7669433825956564244',
  },
  {
    id: 'roti-sandy-oleh-oleh',
    title: 'Roti Sandy — Oleh-oleh Madiun',
    categories: ['fnb'],
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/roti-sandy-oleh-oleh.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6Ut68/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7686504787172396308',
  },
  {
    id: 'abata-heritage',
    title: 'Abata Heritage — Oleh-oleh Solo',
    categories: ['fnb'],
    city: 'solo',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/abata-heritage.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6LdkU/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7717182019297414406',
  },
  {
    id: 'the-baselite',
    title: 'The Baselite',
    categories: ['fnb'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/the-baselite.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMM8o6v/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7691338825020362004',
  },
  {
    id: 'bubur-bakar-madiun',
    title: 'Bubur Bakar Madiun',
    categories: ['fnb'],
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/bubur-bakar-madiun.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6dEcA/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7676818977443630357',
  },
  {
    id: 'bakaran-putra',
    title: 'Bakaran Putra',
    categories: ['fnb'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/bakaran-putra.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMn86D/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7693914102942649621',
  },
  {
    id: 'pizza-hut',
    title: 'Pizza Hut',
    categories: ['fnb'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/pizza-hut.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMcSEy/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7722731006586785045',
  },
  {
    id: 'hotways-chicken',
    title: 'Hotways Chicken',
    categories: ['fnb'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/hotways-chicken.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMrR9gf/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7713501579583704341',
  },
  {
    id: 'emados-1',
    title: 'Emado\'s — Part 1',
    categories: ['fnb'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/emados-1.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMxdoq/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7698735415716678933',
  },
  {
    id: 'emados-2',
    title: 'Emado\'s — Part 2',
    categories: ['fnb'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/emados-2.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMM9oEA/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7698757058220494101',
  },
  {
    id: 'pasar-pundensari',
    title: 'Pasar Pundensari di Lawu Plaza',
    categories: ['events'],
    views: '15K',
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/pasar-pundensari.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMAyYw/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7658898729017068820',
  },
  {
    id: 'karnaval-madiun',
    title: 'Karnaval Event Madiun Spektakuler',
    categories: ['events'],
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/karnaval-madiun.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMM2rkW/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7655366857385446677',
  },
  {
    id: 'ssw-mercure-run',
    title: 'SSW x Mercure Hotel — Running Event',
    categories: ['events'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/ssw-mercure-run.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMrmfX/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7684099920357297429',
  },
  {
    id: 'hakui-photobox',
    title: 'Hakui & Photobox',
    categories: ['photo'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/hakui-photobox.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMj8YP2/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7690255194772327700',
  },
  {
    id: 'snapstation',
    title: 'Snapstation Photobox',
    categories: ['photo'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/snapstation.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6ovCd/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7680936562577755413',
  },
  {
    id: 'snapbox-madiun',
    title: 'Snapbox Madiun',
    categories: ['photo'],
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/snapbox-madiun.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMe8UH/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7654778529615187220',
  },
  {
    id: 'selfstudio-plaza-lawu',
    title: 'Photostudio Selfstudio Plaza Lawu',
    categories: ['photo'],
    city: 'madiun',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/selfstudio-plaza-lawu.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMqRLY/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7702307988165414196',
  },
  {
    id: 'retrovine',
    title: 'Retrovine',
    categories: ['photo'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/retrovine.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6VTEH/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7675372063774854420',
  },
  {
    id: 'mina-daily-wear',
    title: 'Mina Daily Wear',
    categories: ['fashion'],
    views: '38K',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/mina-daily-wear.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMjgS6c/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7695619497973075221',
  },
  {
    id: 'aromatique-ponorogo',
    title: 'Aromatique Perfume — Parfum Ponorogo',
    categories: ['fashion'],
    city: 'ponorogo',
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/aromatique-ponorogo.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMfVSp/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7698624679254183188',
  },
  {
    id: 'superbrand-paragon',
    title: 'Superbrand x Paragon',
    categories: ['fashion'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/superbrand-paragon.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMUktW/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7692071191359655189',
  },
  {
    id: 'nakamura-holistic',
    title: 'Nakamura Holistic Therapy',
    categories: ['wellness'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/nakamura-holistic.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6tmU6/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7661978897952558357',
  },
  {
    id: 'rumah-singgah-review',
    title: 'Rumah Singgah — Movie Review',
    categories: ['entertainment'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/rumah-singgah-review.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMrYQF9/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7679494713006722325',
  },
  {
    id: 'spiderman-review',
    title: 'Spider-Man: Brand New Day — Movie Review',
    categories: ['entertainment'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/spiderman-review.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMrMRkS/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7671550775679536404',
  },
  {
    id: 'samudra-supermarket',
    title: 'Samudra Supermarket',
    categories: ['retail'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/samudra-supermarket.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMMt3VW/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7694186912856165633',
  },
  {
    id: 'super-indo',
    title: 'Super Indo',
    categories: ['retail'],
    sourceType: 'tiktok',
    posterSrc: '/assets/thumbnails/super-indo.webp',
    originalUrl: 'https://vt.tiktok.com/ZStMrHndw/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/video/7724589585279356181',
  },
  {
    id: 'konser-madiun',
    title: 'Konser Madiun',
    categories: ['events'],
    city: 'madiun',
    description: 'Photo post.',
    sourceType: 'gallery',
    posterSrc: '/assets/thumbnails/konser-madiun.webp',
    originalUrl: 'https://vt.tiktok.com/ZStM6bAjC/',
    canonicalUrl: 'https://www.tiktok.com/@nanadly/photo/7662227957116882197',
    aspectRatio: '9 / 16',
    images: [
      {
        src: '/assets/thumbnails/konser-madiun.webp',
        alt: 'Konser Madiun photo post by Nanadly',
      },
    ],
  },
]

/* ------------------------------------------------------------------ *
 *  UNRESOLVED SUPPLIED RECORDS
 *
 *  Kept so nothing supplied is lost, but deliberately NOT published:
 *  publishing them would mean guessing. See HANDOVER.md.
 * ------------------------------------------------------------------ */

export const unresolvedCreatorRecords: VideoProject[] = [
  {
    id: 'nona-laras-resto',
    title: 'Nona Laras Resto',
    categories: ['fnb'],
    sourceType: 'tiktok',
    originalUrl: 'https://vt.tiktok.com/ZStM65crx/',
    unresolved:
      'The supplied link is the same short link given for Sukajadi Coffee, and it ' +
      'resolves to a post whose own caption is about Sukajadi Coffee & Brew in ' +
      'Madiun. The correct Nona Laras Resto link is needed before this can be published.',
  },
]

/** Full gallery, in database order. */
export const creatorProjects: VideoProject[] = [
  ...discoveryProjects,
  ...lifestyleBeautyProjects,
  ...expansionProjects,
]

/* ------------------------------------------------------------------ *
 *  Helpers
 * ------------------------------------------------------------------ */

/** Where a card should send a visitor who wants the original post. */
export function postUrl(project: VideoProject): string {
  return project.canonicalUrl ?? project.originalUrl
}

/**
 * Turn a supplied view string into a number for sorting only — never for
 * display. Anything unparseable sorts as "unknown", i.e. last.
 */
export function viewsToNumber(views?: string): number | null {
  if (!views) return null
  const match = views.trim().match(/^([\d.,]+)\s*([KkMm])?/)
  if (!match) return null
  const base = Number(match[1].replace(/,/g, ''))
  if (Number.isNaN(base)) return null
  const suffix = match[2]?.toLowerCase()
  if (suffix === 'k') return base * 1_000
  if (suffix === 'm') return base * 1_000_000
  return base
}

/**
 * Supplied view counts first, highest to lowest; everything without a
 * supplied count keeps its database order and follows after. No number is
 * ever invented to make a project sortable.
 */
export function sortByViews(list: VideoProject[]): VideoProject[] {
  const withViews = list.filter((p) => viewsToNumber(p.views) !== null)
  const without = list.filter((p) => viewsToNumber(p.views) === null)
  withViews.sort((a, b) => (viewsToNumber(b.views) ?? 0) - (viewsToNumber(a.views) ?? 0))
  return [...withViews, ...without]
}

export function projectsInCategory(id: CreatorCategoryId | 'all'): VideoProject[] {
  const list =
    id === 'all' ? creatorProjects : creatorProjects.filter((p) => p.categories?.includes(id))
  return sortByViews(list)
}

/** The three highest supplied view counts, picked from the data itself. */
export const featuredCreatorWork: VideoProject[] = sortByViews(creatorProjects).slice(0, 3)

/** The next tier of high-performing work, below the featured three. */
export const moreHighPerformingWork: VideoProject[] = sortByViews(creatorProjects)
  .slice(3)
  .filter((p) => viewsToNumber(p.views) !== null)
  .slice(0, 9)

export const highPerformingNote = 'Multiple videos reaching over 100K views.'

/**
 * Covers for the homepage marquee: ten visually different works, drawn
 * from several niches rather than the same featured few. Every one has a
 * real cover image already in the project.
 */
export const marqueeProjects: VideoProject[] = [
  'warteg-99',
  'terassenja',
  'a24-plus',
  'boost',
  'jangkrik-festival',
  'ichiban-sushi',
  'hakui-photobox',
  'telaga-ngebel',
  'mina-daily-wear',
  'samudra-supermarket',
]
  .map((id) => creatorProjects.find((p) => p.id === id))
  .filter((p): p is VideoProject => Boolean(p && p.posterSrc))

/** Works confirmed to belong to a given coverage city. */
export function projectsForCity(cityId: string): VideoProject[] {
  return sortByViews(creatorProjects.filter((p) => p.city === cityId))
}

/** Pull the numeric id out of a TikTok post URL (video or photo). */
export function tiktokIdFromUrl(url: string): string | null {
  const match = url.match(/\/(?:video|photo)\/(\d+)/)
  return match ? match[1] : null
}

export function categoryLabel(id: CreatorCategoryId): string {
  return creatorCategories.find((c) => c.id === id)?.label ?? id
}

export function categoryShortLabel(id: CreatorCategoryId): string {
  const c = creatorCategories.find((x) => x.id === id)
  return c?.short ?? c?.label ?? id
}

/** First niche of a project, used where only one label fits. */
export function primaryCategory(project: VideoProject): CreatorCategoryId | undefined {
  return project.categories?.[0]
}

/** Pull the shortcode out of an Instagram reel / post URL. */
export function instagramCodeFromUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([\w-]+)/)
  return match ? match[1] : null
}
