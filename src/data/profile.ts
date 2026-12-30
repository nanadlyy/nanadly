/**
 * Core identity + contact details. One source of truth for the whole site.
 *
 * EDIT ME: the contact details below are live. Setting `email` or
 * `whatsapp` back to `null` disables those buttons everywhere rather than
 * showing a placeholder address.
 */

export interface ProfileLink {
  label: string
  handle: string
  href: string
}

export const profile = {
  fullName: 'Nadiya Darma Rinanda',
  creatorName: 'Nanadly',
  location: 'Madiun, East Java, Indonesia',
  shortLocation: 'Madiun, Indonesia',

  /** The one line that should stick. */
  positioning: 'Creative Strategist & Storyteller',

  /** The differentiator, used as the Why I'm Different headline. */
  differentiator: 'I don’t just create content. I direct the strategy behind it.',

  /**
   * Two main portfolio pillars. The additional professional experience
   * lives in `additionalExperience` and is deliberately presented as
   * secondary, never as a fifth equal identity.
   */
  roles: {
    creator: 'Content Creator',
    director: 'Creative Director',
  },

  additionalExperience: [
    {
      id: 'graphic-design',
      title: 'Graphic Designer at ATAMA',
      blurb: 'Visual communication, social media design, and creative campaign assets.',
      to: '/additional-experience/graphic-design',
    },
    {
      id: 'content-producer',
      title: 'Content Producer at All In',
      blurb:
        'Content production, on-camera talent, and creative execution across media platforms and client projects.',
      to: '/additional-experience/content-producer',
    },
  ],

  heroHeadline: ['From Strategy', 'to Screen.'],

  heroDescription:
    'A creative professional working across content creation, creative direction, social media strategy, and visual storytelling.',

  intro: [
    'I’m Nadiya Darma Rinanda, also known as Nanadly. A creative professional working across content creation, creative direction, social media strategy, and visual storytelling.',
    'My experience spans both the strategic and executional sides of the creative industry, from developing campaign concepts and directing social media projects to producing content, presenting on camera, and designing visual assets.',
  ],

  /** Disciplines she works across. */
  disciplines: [
    'Creative Direction',
    'Content Creation',
    'Social Media Strategy',
    'Content Production',
    'Visual Storytelling',
  ],

  links: {
    tiktok: {
      label: 'TikTok',
      handle: '@nanadly',
      href: 'https://www.tiktok.com/@nanadly',
    } as ProfileLink,
    instagram: {
      label: 'Instagram',
      handle: '@nadiyaarnds',
      href: 'https://www.instagram.com/nadiyaarnds',
    } as ProfileLink,
  },

  /** Set to null to disable the email buttons everywhere. */
  email: 'nadiyadarmaa@gmail.com' as string | null,
  /** wa.me link. Set to null to disable the WhatsApp buttons everywhere. */
  whatsapp: 'https://wa.me/6281335389662' as string | null,
  /** How the number is shown to a reader. */
  whatsappDisplay: '+62 813-3538-9662',
  whatsappLocal: '081335389662',

  /**
   * Portrait assets, supplied by the owner. The same photograph is used
   * across the site but cropped differently per page, so no two pages
   * repeat the same composition. Set a value back to `null` and that
   * slot falls back to a clearly replaceable typographic panel.
   */
  portraits: {
    hero: '/assets/portraits/nadiya-portrait.webp' as string | null,
    about: '/assets/portraits/nadiya-portrait.webp' as string | null,
    aboutSecondary: null as string | null,
    contact: '/assets/portraits/nadiya-portrait.webp' as string | null,
  },

  portraitAlt:
    'Nadiya Darma Rinanda — Creative Strategist and Storyteller, photographed indoors',
} as const

export type Profile = typeof profile
