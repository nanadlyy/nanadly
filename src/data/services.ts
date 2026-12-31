/** Service lists for both identities. EDIT ME freely — order is display order. */

export const creatorServices: string[] = [
  'TikTok Video Creation',
  'Instagram Reels',
  'TikTok & Instagram Cross-Posting',
  'Visit-Based Content Creation',
  'Cafe, Restaurant & Venue Promotion',
  'Lifestyle & Product Review',
  'Beauty & Personal Care Content',
  'UGC Content Creation',
  'Event Coverage',
  'Brand Campaign Collaboration',
]

export const creatorServicesNote =
  'What I deliver depends on what the campaign needs. Format, volume and usage are scoped per project, and my media kit and rate card are available on request.'

export const creatorServicesCta = 'Let’s Work Together.'

export const directorServices: string[] = [
  'Creative Direction',
  'Brand Campaign Development',
  'Content Strategy & Planning',
  'Social Media Strategy',
  'Creative Concept Development',
  'Brand Communication',
  'Digital Campaign Execution',
  'Creative Team Coordination',
]

export const directorServicesNote =
  'I work with brands from the first strategic idea through to finished execution, keeping concept, direction, production and evaluation on one line of thinking.'

export const directorServicesCta = 'Let’s Build Something Meaningful.'

/**
 * Core expertise, grouped into the three stages of how the work actually
 * runs. Presented as an editorial three-column index — not icon cards.
 */
export interface ExpertiseGroup {
  id: string
  title: string
  caption: string
  items: string[]
}

export const expertiseGroups: ExpertiseGroup[] = [
  {
    id: 'strategy',
    title: 'Strategy',
    caption: 'Where the campaign is pointed, and why.',
    items: [
      'Social Media Strategy',
      'Digital Marketing Strategy',
      'Campaign Concept Development',
    ],
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    caption: 'The idea, the voice and the visual direction.',
    items: [
      'Creative Direction',
      'Brand Storytelling',
      'Editorial Direction',
      'Content Planning',
    ],
  },
  {
    id: 'execution',
    title: 'Execution',
    caption: 'Getting it made, on brief and on time.',
    items: ['Creative Team Leadership', 'Content Production', 'Brand Communication'],
  },
]

/** Flat list, kept for any consumer that wants it. */
export const coreExpertise: string[] = expertiseGroups.flatMap((g) => g.items)

export const professionalHighlights: string[] = [
  'Leading a creative team of 7 people',
  'Managing creative execution for 20+ clients',
  'Developing content strategies and campaign concepts',
  'Coordinating creative production and client requirements',
  'Working across various industries',
]

export interface ProcessStep {
  step: string
  caption: string
}

export const creativeProcess: ProcessStep[] = [
  { step: 'Discover', caption: 'Understand the brand, the objective and the audience.' },
  { step: 'Strategize', caption: 'Define positioning, message and the channel approach.' },
  { step: 'Conceptualize', caption: 'Shape the creative idea and the story it tells.' },
  { step: 'Direct', caption: 'Set visual direction, tone and production standards.' },
  { step: 'Execute', caption: 'Produce, coordinate and deliver the work.' },
  { step: 'Evaluate', caption: 'Read the results and refine what comes next.' },
]
