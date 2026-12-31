/* ------------------------------------------------------------------ *
 *  ALL IN — MEDIA PLATFORMS AND CLIENT BRANDS
 *
 *  Accounts and brands I worked on as Content Producer and on-camera
 *  Talent, with the team at All In Media.
 *
 *  Each profile preview is the brand's own Instagram profile, supplied
 *  as a screenshot and cropped to remove the phone interface.
 * ------------------------------------------------------------------ */

import type { ClientProfile } from './clientProfiles'

export const mediaPlatforms: ClientProfile[] = [
  {
    id: 'all-in-media',
    name: 'All In Media',
    handle: '@allinmedia.id',
    url: 'https://www.instagram.com/allinmedia.id/',
    note: 'The media house behind the network.',
    avatar: '/assets/brands/all-in-media.webp',
    feedImage: {
      src: '/assets/profiles/all-in-media.webp',
      alt: 'The @allinmedia.id Instagram profile',
    },
  },
  {
    id: 'all-in-malang',
    name: 'All In Malang',
    handle: '@allinmalang.id',
    url: 'https://www.instagram.com/allinmalang.id/',
    note: 'City-wide coverage across Malang.',
    avatar: '/assets/brands/all-in-malang.webp',
    feedImage: {
      src: '/assets/profiles/all-in-malang.webp',
      alt: 'The @allinmalang.id Instagram profile',
    },
  },
  {
    id: 'all-in-kuliner',
    name: 'All In Kuliner',
    handle: '@allinkuliner.id',
    url: 'https://www.instagram.com/allinkuliner.id/',
    note: 'The food and drink channel I produced and presented for.',
    avatar: '/assets/brands/all-in-kuliner.webp',
    feedImage: {
      src: '/assets/profiles/all-in-kuliner.webp',
      alt: 'The @allinkuliner.id Instagram profile',
    },
  },
  {
    id: 'mekarhub',
    name: 'Mekarhub',
    handle: '@mekarhub',
    url: 'https://www.instagram.com/mekarhub/',
    note: 'I contributed to Mekarhub as a Content Producer within the All In media network.',
    avatar: '/assets/brands/mekarhub.webp',
    feedImage: {
      src: '/assets/profiles/mekarhub.webp',
      alt: 'The @mekarhub Instagram profile',
    },
  },
]

export const mediaPlatformsNote =
  'The channels I produced content for inside the All In network, each with its own audience and editorial voice.'

export interface BrandGroup {
  id: string
  title: string
  brands: ClientProfile[]
}

export const allInBrandGroups: BrandGroup[] = [
  {
    id: 'beauty',
    title: 'Beauty & Healthcare',
    brands: [
      {
        id: 'numa-skin',
        name: 'Numa Skin',
        handle: '@thenumaskin',
        url: 'https://www.instagram.com/thenumaskin/',
        industry: 'Health & Beauty',
        avatar: '/assets/brands/numa-skin.webp',
        feedImage: {
          src: '/assets/profiles/numa-skin.webp',
          alt: 'The @thenumaskin Instagram profile',
        },
      },
      {
        id: 'numa-clinic',
        name: 'Numa Clinic',
        handle: '@numaclinic',
        url: 'https://www.instagram.com/numaclinic/',
        industry: 'Clinic & Healthcare',
        avatar: '/assets/brands/numa-clinic.webp',
        feedImage: {
          src: '/assets/profiles/numa-clinic.webp',
          alt: 'The @numaclinic Instagram profile',
        },
      },
    ],
  },
  {
    id: 'hospitality',
    title: 'Hospitality, F&B & Lifestyle',
    brands: [
      {
        id: 'dialoogi-signature',
        name: 'Dialoogi Signature',
        handle: '@dialoogi.signature',
        url: 'https://www.instagram.com/dialoogi.signature/',
        industry: 'Restaurant',
        avatar: '/assets/brands/dialoogi-signature.webp',
        feedImage: {
          src: '/assets/profiles/dialoogi-signature.webp',
          alt: 'The @dialoogi.signature Instagram profile',
        },
      },
      {
        id: 'dialoogi-space',
        name: 'Dialoogi Space & Coffee',
        handle: '@dialoogi.spaceandcoffee',
        url: 'https://www.instagram.com/dialoogi.spaceandcoffee/',
        industry: 'Working Space & Coffee',
        avatar: '/assets/brands/dialoogi-space.webp',
        feedImage: {
          src: '/assets/profiles/dialoogi-space.webp',
          alt: 'The @dialoogi.spaceandcoffee Instagram profile',
        },
      },
      {
        id: 'casa-de-patisserie',
        name: 'Casa de Patisserie',
        handle: '@casadepatisserie',
        url: 'https://www.instagram.com/casadepatisserie/',
        industry: 'Artisanal Bakehouse',
        avatar: '/assets/brands/casa-de-patisserie.webp',
        feedImage: {
          src: '/assets/profiles/casa-de-patisserie.webp',
          alt: 'The @casadepatisserie Instagram profile',
        },
      },
    ],
  },
]

export const allInBrandsNote =
  'Brands I helped produce content for during my time with the All In team.'
