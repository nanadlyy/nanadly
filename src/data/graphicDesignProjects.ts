/* ------------------------------------------------------------------ *
 *  GRAPHIC DESIGNER AT ATAMA — ARTWORK DATABASE
 *
 *  Work is grouped by client, not split into one "project" per image.
 *
 *  HOW TO ADD A CLIENT
 *  Copy a block below, drop the WebP files into /public/assets/design/
 *  and point `artworks` at them. Nothing else needs editing.
 *
 *  IMPORTANT: client artwork keeps its own brand colours. The gallery
 *  renders every piece on a neutral background and never recolours it
 *  to match this site's palette.
 * ------------------------------------------------------------------ */

export interface DesignArtwork {
  id: string
  title: string
  src: string
  alt: string
  /** What the piece is, in one line. Never invented beyond the artwork. */
  caption?: string
}

export interface DesignProject {
  id: string
  client: string
  industry: string
  description: string
  /** The client's own palette, so the gallery can describe it honestly. */
  palette: string
  instagram: string
  instagramHandle: string
  artworks: DesignArtwork[]
  /** Owner-supplied screenshot of the client's feed, shown as context. */
  feed?: { src: string; alt: string }
}

export const graphicDesignTitle = 'Graphic Designer at ATAMA'
export const graphicDesignHeadline = 'Turning ideas into visual experiences.'

export const graphicDesignIntro = [
  'Social media graphic design, visual communication, promotional content design and creative campaign execution, produced for ATAMA’s clients.',
  'Each set below is one client’s campaign work, shown in its own brand colours.',
]

export const graphicDesignProjects: DesignProject[] = [
  {
    id: 'cipta-jaya',
    client: 'Cipta Jaya Agrinusa / Cipta Jaya Pig Farm',
    industry: 'Agriculture & Livestock',
    description:
      'Social media content design for a livestock business — educational and promotional posts that make a technical subject approachable.',
    palette: 'Green, white and black, as supplied.',
    instagram: 'https://www.instagram.com/ciptajayafarm/',
    instagramHandle: '@ciptajayafarm',
    artworks: [
      {
        id: 'gizi-daging-babi',
        title: 'Gizi Daging Babi',
        src: '/assets/design/cipta-jaya-01-gizi-daging-babi.webp',
        alt: 'Social media design for Cipta Jaya: a pig portrait beside nutrition copy, in green and white',
        caption: 'Nutrition explainer post.',
      },
      {
        id: 'perkembangan-peternakan',
        title: 'Perkembangan Peternakan Babi Nasional',
        src: '/assets/design/cipta-jaya-02-perkembangan-peternakan.webp',
        alt: 'Social media design for Cipta Jaya: a pig reading a newspaper against a green gradient sky',
        caption: 'Industry news post.',
      },
      {
        id: 'pak-babi-linkedin',
        title: 'Kalau Pak Babi Punya LinkedIn',
        src: '/assets/design/cipta-jaya-03-pak-babi-linkedin.webp',
        alt: 'Social media design for Cipta Jaya: a pig in a suit holding a phone in front of green office towers',
        caption: 'Campaign concept post.',
      },
    ],
    feed: {
      src: '/assets/design/cipta-jaya-feed.webp',
      alt: 'Screenshot of the @ciptajayafarm Instagram feed',
    },
  },
  {
    id: 'brickon',
    client: 'BRICKON Paving Block',
    industry: 'Construction & Building Materials',
    description:
      'Campaign and product-education design for a paving block manufacturer — colour exploration, material benefits and seasonal promotion.',
    palette: 'Orange, black and white, as supplied.',
    instagram: 'https://www.instagram.com/brickon.id/',
    instagramHandle: '@brickon.id',
    artworks: [
      {
        id: 'eksplorasi-warna',
        title: 'Eksplorasi Warna BRICKON',
        src: '/assets/design/brickon-01-eksplorasi-warna.webp',
        alt: 'BRICKON social media design listing paving block colour options over a photograph of laid brick paving',
        caption: 'Colour range explainer.',
      },
      {
        id: 'material-konstruksi',
        title: 'Material Konstruksi',
        src: '/assets/design/brickon-02-material-konstruksi.webp',
        alt: 'BRICKON social media design showing stacked paving blocks and slabs against an orange city skyline',
        caption: 'Product range poster.',
      },
      {
        id: 'nggak-harus-abu-abu',
        title: 'Paving Block Nggak Harus Abu-Abu!',
        src: '/assets/design/brickon-03-nggak-harus-abu-abu.webp',
        alt: 'BRICKON social media design with bold headline type over a photograph of a worker holding a hard hat',
        caption: 'Campaign hook post.',
      },
    ],
    feed: {
      src: '/assets/design/brickon-feed.webp',
      alt: 'Screenshot of the @brickon.id Instagram feed',
    },
  },
  {
    id: 'roti-sandy',
    client: 'Roti Sandy',
    industry: 'F&B, Bakery & Local Business',
    description:
      'Appetite-led social media design for a Madiun bakery — product hero shots, seasonal hampers and everyday promotion.',
    palette: 'Brown, cream and warm bakery tones, as supplied.',
    instagram: 'https://www.instagram.com/roti_sandy/',
    instagramHandle: '@roti_sandy',
    artworks: [
      {
        id: 'udah-cobain-belum',
        title: 'Udah Cobain Belum?',
        src: '/assets/design/roti-sandy-01-udah-cobain-belum.webp',
        alt: 'Roti Sandy social media design: a plate of chocolate-filled pastries under a bold headline',
        caption: 'Product launch post.',
      },
      {
        id: 'layered-to-perfection',
        title: 'Layered To Perfection',
        src: '/assets/design/roti-sandy-02-layered-to-perfection.webp',
        alt: 'Roti Sandy social media design: a nine-panel grid of pastry photography and short brand lines',
        caption: 'Brand grid layout.',
      },
      {
        id: 'hampers-natal',
        title: 'Hampers Natal Roti Sandy',
        src: '/assets/design/roti-sandy-03-hampers-natal.webp',
        alt: 'Roti Sandy social media design: a cat holding a Pisang Bolen gift box in front of a row of microphones',
        caption: 'Seasonal hamper campaign.',
      },
    ],
    feed: {
      src: '/assets/design/roti-sandy-feed.webp',
      alt: 'Screenshot of the @roti_sandy Instagram feed',
    },
  },
]

export const feedDisclaimer =
  'Feed screenshots are shown as context for how the work sits on the client’s own account. They are not a claim that every post visible was designed by Nadiya, or that she manages the account.'

export const graphicDesignClosing = 'And many more...'
