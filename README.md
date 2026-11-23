# nguyensongtai.github.io

Personal portfolio of Nguyen Song Tai, Software Engineer: "Beyond the Code", an interactive
documentary in an opening, five chapters and an ending.
Next.js (App Router, static export) · React · TypeScript · Tailwind CSS · three.js · Motion.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

Pushing to `master` runs `.github/workflows/static.yml`, which lints, builds and deploys `./out` to GitHub Pages.
Pull requests run the same install, lint and build without deploying.

When dependencies change, update the lockfile with the npm version CI uses (Node 24, npm 11.19):
`npx npm@11.19.0 install --package-lock-only`. Older npm 11 releases drop optional `@emnapi/*`
entries, and `npm ci` then fails on CI.

## Languages

The site is static in two languages: English at `/` (`src/content/portfolio.ts`) and Vietnamese at
`/vi` (`src/content/vi.ts`). The Vietnamese file reuses the English figures and stacks and only
replaces the text, so update both together. Each language has its own root
layout (`src/app/(en)`, `src/app/(vi)`) for a correct `<html lang>`, metadata and hreflang links.
Instrument Serif has no Vietnamese glyphs, so `/vi` uses Newsreader italic for the accent face.

## Updating content

All copy and figures live in [`src/content/portfolio.ts`](src/content/portfolio.ts): the opening,
the five `chapters`, chapter 04 in depth (`moso`: the ecosystem map, the performance reel and the
architecture standard), `frontier`, `ending` and the case studies. Every fact comes from the CV in
`public/NguyenSongTai-CV.pdf`, so update both together.

- **Who a number belongs to**: figures carry an `attribution`: `personal` (my work), `outcome`
  (result of my work) or `team` (product / company scale). Ecosystem parts carry a role `level`:
  `lead`, `core` (hands-on) or `contrib`. Keep both honest.
- **Performance reel**: each row is a before/after pair with where it was measured (production
  Lighthouse or lab). The axis and the "good" threshold come from the group.
- **Chapter 05** separates `practice` (work done today) from `directions` (where I'm heading), so a
  direction never reads as experience.
- **Screenshots**: case-file previews are interactive recreations with sample data. To show an
  approved product screenshot instead, put it in `public/images/` and set `image` on the case study.
- **CV**: replace `public/NguyenSongTai-CV.pdf`. A copy also lives at `public/images/NguyenSongTai.pdf`
  so the old site's CV link keeps working.

## Performance notes

- The opening title is painted with the first frame (it is the LCP element); the rest of the
  opening fades in with CSS keyframes, so nothing above the fold waits on JavaScript.
- Motion is loaded via `LazyMotion` + `domAnimation`; all motion respects `prefers-reduced-motion`.
- Only Geist is preloaded. The serif accent is italic-only and not preloaded, and labels use the
  system monospace stack. Removing Geist Mono took median mobile LCP from ~2.7s to ~2.4s
  (Lighthouse, simulated slow 4G, gzip).
- `experimental.inlineCss` was tested and made LCP worse on this page, so CSS stays external.
- Geist uses `display: "optional"`: on a slow first visit the fallback face stays rather than
  swapping late, which keeps LCP stable.

## The film

The page is one road filmed in seven shots: the opening, five chapters, then the ending at the
summit. Each chapter is a full-screen title card over the scene, then the story on solid ground
below it (`src/components/film/`), the way a documentary cuts from footage to interview.

- `Opening.tsx`, `Chapter.tsx`, `Ending.tsx`: the title cards and the chapter facts and story.
- `Ecosystem.tsx`: chapter 04's architecture map; selecting a part shows what I did and my role.
- `PerformanceReel.tsx`: before → after on one time axis per metric; bars shrink as figures count down.
- `Standard.tsx`, `Frontier.tsx`, `CaseFile.tsx`: the architecture standard, chapter 05, and the
  expandable case studies (native `<details>`, so the content is in the HTML).
- The header's "Chapters" index and the rail on the right jump to any chapter.

`src/components/journey/` holds the scene (vanilla three.js, no models or texture files):

- `path.ts`: the road as a function of depth, the stop positions, terrain height.
- `landscape.ts`: terrain, road, street lamps, milestone lights, clouds, the city on the horizon.
- `stages.ts` + `character.ts`: one diorama per chapter, with the same figure in a more grown-up
  outfit at each one. `textures.ts` draws every screen and window on a canvas at runtime.
- `sky.ts`: time of day carries the story, from night in the first room to sunrise at the summit.
- `world.ts`: camera shots per section, render-on-demand loop, adaptive resolution.
- `JourneyCanvas.tsx`: loads three.js when the page is idle and maps scroll to the camera; an
  inline SVG illustration stands in before it loads and when WebGL is unavailable. Static grain
  and a vignette sit over the scene only, never over the copy.

Performance notes for the scene:

- three.js is imported only after the page is idle, and the world is built in small slices that
  yield to the main thread, with shaders compiled through `compileAsync`. Mobile Lighthouse:
  TBT ~65ms, CLS 0.
- Frames are drawn only while the camera or pointer moves (plus light ambient animation on
  desktop). Phones render at most 1.25× pixel ratio with lighter terrain and no ambient frames.
  Reduced motion snaps the camera and draws nothing while idle.
- Long copy sits on solid ground below each title card, so readability never depends on the scene.
- Dark is the default theme; the toggle stores the choice in `localStorage` and the scene
  re-lights live (light mode shifts the story toward morning).
- Animated figures (the reel, the repositories) show their final state without JavaScript or with
  reduced motion; the animation only runs when it was armed in the browser.
- The footer signature is SVG outlines generated from Great Vibes (SIL OFL 1.1), stored in
  `src/components/layout/signature-data.ts`. CSS draws it stroke by stroke, so no signature
  font is downloaded. It stays fully visible without JavaScript or with reduced motion.
- The Open Graph image is generated at build time as `/og.png`; it needs a real `.png` extension,
  because GitHub Pages serves extensionless files as `application/octet-stream`.
