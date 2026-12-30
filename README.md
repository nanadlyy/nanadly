# Nanadly — Nadiya Darma Rinanda

Personal portfolio for **Nadiya Darma Rinanda**, known online as **Nanadly**:
Creative Strategist & Storyteller.

Two primary identities — **Content Creator** and **Creative Director** — plus two
additional professional experiences: **Graphic Designer at ATAMA** and
**Content Producer & Talent at All In Media**.

## Running it locally

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build into dist/
npm run lint     # oxlint
```

`npm run build` writes a build for the GitHub project page, so every asset URL is
prefixed with `/nanadly/`. To build for a different address — a user page, a custom
domain, Netlify, Vercel — set `BASE_PATH`:

```bash
BASE_PATH=/ npm run build
```

## Where things live

```
src/
  data/          every fact the site states, separate from the UI
    profile.ts                name, positioning, portraits, intro
    creatorProjects.ts        the 74 TikTok / photo projects + categories + map
    creativeDirectorProjects.ts  case studies
    clientPerformance.ts      the supplied client numbers
    clientProfiles.ts         client brand profiles
    graphicDesignProjects.ts  ATAMA artwork
    producerProjects.ts       All In Kuliner reels
    mediaPlatforms.ts         All In network accounts and brands
    services.ts               expertise, services, process
    socialStats.ts            follower and view figures
    contact.ts                the four enquiry tracks
  components/
    video/        VideoCard, VideoModal, VideoPlayer (TikTok, Instagram, MP4)
    portfolio/    gallery, marquee, coverage map, brand cards, Why I'm Different
    data/         PerformanceChart
    shared/       hero, lightbox, primitives, SEO, contact CTA
    motion/       reveals, count-ups, in-view hooks
  pages/          one file per route
public/assets/
  thumbnails/     73 TikTok covers
  reels/          19 Instagram reel covers
  design/         12 ATAMA artworks and feed screenshots
  portraits/      the supplied portrait
```

Every number, link, client name and view count on the site comes from `src/data/`.
Nothing is generated, estimated or filled in: a figure that was not supplied is not
shown.

## Adding a project

Open `src/data/creatorProjects.ts` and add a record to the right array:

```ts
{
  id: 'some-cafe',
  title: 'Some Cafe',
  categories: ['cafe'],
  originalUrl: 'https://vt.tiktok.com/XXXXXXXX/',
  canonicalUrl: 'https://www.tiktok.com/@nanadly/video/123…',
  sourceType: 'tiktok',
  posterSrc: '/assets/thumbnails/some-cafe.webp',
  views: '12K',          // leave out entirely if you do not have the real figure
  city: 'madiun',
}
```

Drop the cover image into `public/assets/thumbnails/`. Sorting, filtering,
category counts, the featured three and the "more high-performing" row all follow
from the data — none of them is hand-maintained.

## Publishing

See `HANDOVER.md`.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router · Motion for React.
All free and open source. No backend, no API keys, no paid services.
