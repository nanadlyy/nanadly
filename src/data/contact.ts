/* ------------------------------------------------------------------ *
 *  The four collaboration tracks, plus the link builders.
 *
 *  One source of truth: the contact page, the footer and every CTA on
 *  the site build their mailto / wa.me links from here, so changing a
 *  prefilled message changes it everywhere.
 * ------------------------------------------------------------------ */

import { profile } from './profile'

export type TrackId = 'creator' | 'director' | 'producer' | 'design'

export interface ContactTrack {
  id: TrackId
  kicker: string
  title: string
  blurb: string
  /** Subject line for the email route. */
  subject: string
  /** Short prefilled WhatsApp opener. */
  whatsappMessage: string
  /** Longer structured email body. */
  emailBody: string
}

export const contactTracks: ContactTrack[] = [
  {
    id: 'creator',
    kicker: 'For brands & venues',
    title: 'Content Creation Collaboration',
    blurb:
      'Content creation for places, venues, products and campaigns on TikTok and Instagram, shot on location.',
    subject: 'Content creation collaboration with Nanadly',
    whatsappMessage:
      "Hi Nadiya! I'm interested in discussing a content creation collaboration with Nanadly.",
    emailBody: `Hi Nadiya,

We'd like to collaborate with Nanadly on a content project.

• Brand / venue:
• Location:
• Type of content (places to go, cafe, F&B, events, lifestyle):
• Timeline:
• Deliverables we have in mind:

Could you share your media kit and rate card?

Thank you!`,
  },
  {
    id: 'director',
    kicker: 'For brands & agencies',
    title: 'Creative Direction & Social Media Project',
    blurb:
      'Creative direction, campaign concepts, social media strategy and content planning for brands and agencies.',
    subject: 'Creative direction and social media project enquiry',
    whatsappMessage:
      "Hi Nadiya! I'd like to discuss a creative direction or social media strategy project with you.",
    emailBody: `Hi Nadiya,

We'd like to discuss a creative direction and social media project.

• Company:
• Industry:
• Business objective:
• Scope (strategy, concept, direction, production):
• Timeline:
• Budget range:

Looking forward to speaking.

Thank you!`,
  },
  {
    id: 'producer',
    kicker: 'For media & production teams',
    title: 'Content Production & Talent',
    blurb:
      'Content production, creative coordination and on-camera presenting for brand and media projects.',
    subject: 'Content production and talent enquiry',
    whatsappMessage:
      "Hi Nadiya! I'd like to discuss a content production or on-camera talent booking.",
    emailBody: `Hi Nadiya,

We'd like to discuss a content production and talent project.

• Company:
• Role needed (producer, on-camera talent, both):
• Format and volume:
• Shoot location:
• Shoot dates:

Thank you!`,
  },
  {
    id: 'design',
    kicker: 'For brands & studios',
    title: 'Graphic Design Project',
    blurb:
      'Social media design, visual communication and campaign assets, in your own brand language.',
    subject: 'Graphic design project enquiry',
    whatsappMessage: "Hi Nadiya! I'd like to discuss a graphic design project with you.",
    emailBody: `Hi Nadiya,

We'd like to discuss a graphic design project.

• Brand:
• Industry:
• What we need designed:
• Brand guidelines available (yes / no):
• Timeline:

Thank you!`,
  },
]

export function getTrack(id: TrackId): ContactTrack {
  return contactTracks.find((t) => t.id === id) ?? contactTracks[0]
}

/** mailto link for a track, or null when no address is published. */
export function emailHref(id: TrackId): string | null {
  if (!profile.email) return null
  const track = getTrack(id)
  return `mailto:${profile.email}?subject=${encodeURIComponent(track.subject)}&body=${encodeURIComponent(track.emailBody)}`
}

/** wa.me link carrying the track's prefilled opener, or null when none. */
export function whatsappHref(id: TrackId): string | null {
  if (!profile.whatsapp) return null
  const track = getTrack(id)
  const joiner = profile.whatsapp.includes('?') ? '&' : '?'
  return `${profile.whatsapp}${joiner}text=${encodeURIComponent(track.whatsappMessage)}`
}

export const hasEmail = Boolean(profile.email)
export const hasWhatsapp = Boolean(profile.whatsapp)
