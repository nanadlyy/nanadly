# Handover — Nanadly portfolio

Last updated: 30 December 2026.

---

## 1. Publication status

**The site has not been published.** Everything needed to publish it is in place
and has been tested locally, but the final push was not made, for one reason:

> The GitHub account authenticated on the machine this was built on is
> **`Jecejuan`** (Juan's account), not **`nanadlyy`**.

The brief says: *"Verify the authenticated GitHub account before pushing… If the
authenticated account belongs to Juan or another person without authorized access
to Nadiya's repository, stop and request secure authentication from Nadiya."*

So nothing was pushed. To be explicit:

- No GitHub repository was created.
- Nothing was committed or pushed to any GitHub account.
- Juan's GitHub account and repositories were **not** modified, connected or
  touched in any way. The project is not a git repository at all.
- The site was not deployed anywhere.

### What Nadiya needs to do

On a machine signed in as **`nanadlyy`**, from inside this project folder:

```bash
git init -b main
git add .
git commit -m "Nanadly portfolio"
git remote add origin https://github.com/nanadlyy/nanadly.git
git push -u origin main
```

Then in the repository on GitHub: **Settings → Pages → Build and deployment →
Source: "GitHub Actions"**. Saving that setting is all the configuration needed;
`.github/workflows/deploy.yml` does the rest on every push to `main`.

The expected address is **https://nanadlyy.github.io/nanadly/** — but treat it as
unverified until the Actions run finishes green and the page actually opens.

If `nanadlyy/nanadly` already holds something, pull and merge it first. Do not
force-push: nothing here is worth overwriting history for.

---

## 2. What was built this round

- **Positioning reset.** Content Creator and Creative Director are the two primary
  identities; Graphic Design and Content Production sit under *Additional
  Experience*. Primary line: "Creative Strategist & Storyteller."
- **New navigation** with an Additional Experience dropdown (desktop) and
  expandable submenu (mobile), and three new routes.
- **Homepage rebuilt** to the required order: hero with the portrait → running
  video cover marquee → Why I'm Different → the two portfolio entrances →
  Additional Experience → contact → footer. The full gallery and Quick Highlights
  moved to Content Creator; the case studies moved to Creative Director.
- **Running cover marquee**: ten different authentic covers, right-to-left,
  seamless, pausing on hover, focus, playback and reduced motion, with an explicit
  Pause control. Each cover opens the in-site player.
- **49 new TikTok projects** across nine niches, every short link resolved to its
  canonical post URL, with both stored.
- **All In Kuliner**: 19 Instagram reels with authentic covers and official
  in-site embeds.
- **ATAMA graphic design subpage**: 9 artworks across 3 clients, original colours
  untouched, full-size lightbox with keyboard navigation.
- **Client performance charts**: one per client, scroll-triggered, replayable,
  reduced-motion aware, with percentage-only data drawn against an explicitly
  labelled baseline of 100 rather than invented absolute numbers.
- **Removed** the Setia Budi Madiun and All In Network case studies, and every
  public reference to them.

---

## 3. Content tallies

| | Count |
|---|---|
| Content Creator projects published | **74** |
| … of which carry an authentic cover image | **73** |
| Held back as unverified (not shown) | **1** |
| All In Kuliner reels | **19** (all with covers) |
| Creative Director case studies | **3** |
| Clients with supplied performance data | **7** |
| Client brand profiles | **8** |
| ATAMA artworks | **9** across 3 clients |
| Unique media files added this round | 47 TikTok covers, 19 reel covers, 12 design images, 1 portrait, 1 avatar |

The category counts add up to 76 rather than 74 because Padhang Mbranang and Jiyo
Coffee each belong to two niches, as supplied.

---

## 4. Thumbnails and playback — verification results

**Thumbnails.** Every cover is the post's own cover frame, read from the official
TikTok player page and the official Instagram embed, then converted to WebP. No
cover was generated, substituted, recoloured or taken from stock. One post has no
usable cover (below).

**Playback — actually tested, not assumed:**

| Source | Tested | Result |
|---|---|---|
| TikTok official player (new project) | Padhang Mbranang Event | Plays in the site modal, muted, with controls |
| Instagram official reel embed | Sektor.316 Rabbit Café | Plays in the site modal, attributed to @allinkuliner.id |
| Deep link + refresh on all 8 routes | simulated GitHub Pages host at `/nanadly/` | All open and render correctly |

Embeds mount only when a video is opened, so no page loads every player at once.
If an embed is ever blocked, the player shows an honest message and a link to the
original post rather than pretending to work.

**Instagram profile previews.** Only three are real: Cipta Jaya Pig Farm, BRICKON
and Roti Sandy, each using the feed screenshot that was supplied. Every other brand
card says plainly that no authorised preview has been supplied. No follower count,
post count or biography is shown for any brand, because none was supplied.

---

## 5. Missing or conflicting information

These need Nadiya's answer. Nothing was guessed in the meantime.

1. **Sukajadi Coffee / Nona Laras Resto — same link supplied.**
   Both records carried `https://vt.tiktok.com/ZStM65crx/`, which resolves to
   `https://www.tiktok.com/@nanadly/video/7673323618599767317`. That post's own
   caption reads *"Ada yang baru lagi nih di Madiun, namanya Sukajadi Coffee &
   Brew!"* with `#SukajadiCoffee #KulinerMadiun`. So the post is **Sukajadi
   Coffee**, and it is published as such. **Nona Laras Resto is held in
   `unresolvedCreatorRecords` and is not shown on the site** — it needs its own
   correct link.

2. **Sukajadi Coffee has no usable cover.** Its post opens on a solid black frame,
   so the real cover is an all-black image that would look broken. Its card falls
   back to a typographic placeholder. A still from the video would fix it.

3. **Cipta Jaya Pig Farm "5.4K → 11.9K".** It was not stated whether this is views
   or followers, so it is **not displayed**. It is stored in
   `clientPerformance.ts` under `pendingClarification`, ready to switch on once
   confirmed. Cipta Jaya's other two figures (+835% Instagram views in one month,
   750.2K TikTok views in 28 days) are shown.

---

## 6. Media assets still needed

Supplying any of these makes the matching section richer; none of them is faked in
the meantime.

**Instagram profile screenshots or logos** (for the brand cards):
CITA Indonesia, Rene Beton, ABBY Coffee, Darman Coffee, Faith Journeys,
All In Media, All In Malang, Mekarhub, Numa Skin, Numa Clinic,
Dialoogi Signature, Dialoogi Space & Coffee, Casa de Patisserie.

**Other:**
- A usable still for Sukajadi Coffee.
- The correct link for Nona Laras Resto.
- A second portrait, if a different photo for the About page is wanted — right now
  all three placements are different crops of the same supplied photograph
  (`IMG_1148`). Her face, outfit and the photograph itself are untouched.
- View counts for the 8 additional All In Kuliner reels, if they exist.

---

## 7. Updating the site later

Everything the site says lives in `src/data/`. See `README.md` for the file map and
a worked example of adding a project.

Three rules worth keeping:

1. **Never fill in a figure you do not have.** Leave `views` out and the card
   simply shows no number. Every sort and count handles that correctly.
2. **Keep the original link.** `originalUrl` is whatever was supplied;
   `canonicalUrl` is the resolved one. Both are stored.
3. **Keep the four roles separate.** Nanadly's own content, Creative Director
   client work, ATAMA design and All In production are deliberately not mixed.

After editing, run `npm run build` to check it still compiles, then commit and
push — the GitHub Action redeploys on its own.

---

## 8. Checks run before handover

- TypeScript: clean.
- Production build: succeeds.
- No horizontal overflow at 375, 390, 768, 1024, 1120, 1280 and 1440 px on all 8 routes.
- Desktop navigation (including the Additional Experience dropdown) and the
  mobile menu with its expandable submenu both verified.
- No broken images on any route, in development or in the production build.
- All 8 routes open and survive a refresh when served from a `/nanadly/`
  subpath, via `public/404.html`, the way GitHub Pages serves a project page.
- No credentials, environment files or private material anywhere in the project.
