/* ------------------------------------------------------------------ *
 *  ALL IN — MEDIA PLATFORMS AND CLIENT BRANDS
 *
 *  Accounts and brands Nadiya worked on in her capacity as Content
 *  Producer and on-camera Talent. None of these are presented as
 *  accounts she owned or managed alone.
 * ------------------------------------------------------------------ */

import type { ClientProfile } from './clientProfiles'

export const mediaPlatforms: ClientProfile[] = [
  {
    id: 'all-in-media',
    name: 'All In Media',
    handle: '@allinmedia.id',
    url: 'https://www.instagram.com/allinmedia.id/',
    note: 'The media house behind the network.',
  },
  {
    id: 'all-in-malang',
    name: 'All In Malang',
    handle: '@allinmalang.id',
    url: 'https://www.instagram.com/allinmalang.id/',
    note: 'City-wide coverage across Malang.',
  },
  {
    id: 'all-in-kuliner',
    name: 'All In Kuliner',
    handle: '@allinkuliner.id',
    url: 'https://www.instagram.com/allinkuliner.id/',
    note: 'The food and drink channel she produced and presented for.',
    avatar: '/assets/brands/allinkuliner.webp',
  },
  {
    id: 'mekarhub',
    name: 'Mekarhub',
    handle: '@mekarhub',
    url: 'https://www.instagram.com/mekarhub/',
    note: 'An account handled in her capacity as Content Producer.',
  },
]

export const mediaPlatformsNote =
  'Platforms within the All In network that she produced content for. Mekarhub was handled in her capacity as Content Producer — not as its founder or owner.'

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
      },
      {
        id: 'numa-clinic',
        name: 'Numa Clinic',
        handle: '@numaclinic',
        url: 'https://www.instagram.com/numaclinic/',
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
      },
      {
        id: 'dialoogi-space',
        name: 'Dialoogi Space & Coffee',
        handle: '@dialoogi.spaceandcoffee',
        url: 'https://www.instagram.com/dialoogi.spaceandcoffee/',
      },
      {
        id: 'casa-de-patisserie',
        name: 'Casa de Patisserie',
        handle: '@casadepatisserie',
        url: 'https://www.instagram.com/casadepatisserie/',
      },
    ],
  },
]

export const allInBrandsNote =
  'Selected brands and projects included in her production experience. She did not exclusively manage these accounts.'
