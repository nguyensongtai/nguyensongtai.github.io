# nguyensongtai.github.io

Personal portfolio of Nguyen Song Tai, Software Engineer, laid out as an engineering dashboard:
an overview, experience, the systems I work on, performance measurements, projects, stack and roadmap.
Next.js (App Router, static export) · React · TypeScript · Tailwind CSS · Motion.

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

## Updating content

All copy and figures live in [`src/content/portfolio.ts`](src/content/portfolio.ts): `overview`,
the `chapters` (four companies, then what comes next), MOSO in depth (`moso`: the service map, the
performance figures, the live check and the architecture standard), `frontier`, `contact`, `brief`
and the case studies. Every fact comes from the CV in
`public/NguyenSongTai-CV.pdf`, so update both together.

- **Who a number belongs to**: figures carry an `attribution`: `personal` (my work), `outcome`
  (result of my work) or `team` (product / company scale). Ecosystem parts carry a role `level`:
  `lead`, `core` (hands-on) or `contrib`. Keep both honest.
- **Performance**: each row is a before/after pair with where it was measured (production
  Lighthouse or lab). The axis and the "good" threshold come from the group.
- **Timeline**: each company's `span` (first and last month) places its bar on the career chart.
- **Roadmap** separates `practice` (work done today) from `directions` (where I'm heading), so a
  direction never reads as experience.
- **Screenshots**: project previews are interactive recreations with sample data. To show an
  approved product screenshot instead, put it in `public/images/` and set `image` on the case study.
- **CV**: replace `public/NguyenSongTai-CV.pdf`. A copy also lives at `public/images/NguyenSongTai.pdf`
  so the old site's CV link keeps working.

## Performance notes

- Nothing above the fold animates or waits on JavaScript; the name is the LCP element.
- Motion is only used inside the project previews, loaded via `LazyMotion` + `domAnimation`;
  all motion respects `prefers-reduced-motion`.
- Geist is the only web font. Labels use the system monospace stack.
- `experimental.inlineCss` was tested and made LCP worse on this page, so CSS stays external.
- Geist uses `display: "optional"`: on a slow first visit the fallback face stays rather than
  swapping late, which keeps LCP stable.

## The dashboard

The home page is one engineering dashboard (`src/components/dash/`): a sidebar of sections on
desktop, a sticky bar with a section strip on phones, and panels in each section.

- `Overview.tsx`: name, summary and the headline numbers as stat tiles. Nothing here animates,
  so the name (the LCP element) paints with the first frame.
- `Experience.tsx`: the career as a Gantt chart on one time axis, then a card per company.
- `Systems.tsx`: MOSO as a service map; selecting a part shows what I did and how big my role
  was (one to three pips, never colour alone). `Standard.tsx` is the frontend standard's rollout.
- `Performance.tsx`: before and after per metric on one axis. Every value is printed beside its
  bars, so the chart is also its own table.
- `LiveCheck.tsx`: the latest weekly Lighthouse reading of the live pages (see "Live check").
- `Projects.tsx`: the case studies as native `<details>`, so the content is in the HTML.
- `Stack.tsx`, `Roadmap.tsx`, `Contact.tsx`: the toolkit, what is practice versus direction,
  and how to reach me.

Design rules the panels follow:

- One blue for data marks and one gray for what they are compared against. Values and labels
  stay in the text colours; a mark beside them carries the meaning.
- Status colours (good, warning, critical) are reserved for state and always come with an icon
  and a label.
- Numbers use the same sans as everything else; `tabular-nums` only where columns align.
- Animated bars show their final state without JavaScript or with reduced motion.
- Dark is the default theme; the toggle stores the choice in `localStorage`.
- The footer signature is SVG outlines generated from Great Vibes (SIL OFL 1.1), stored in
  `src/components/layout/signature-data.ts`, so no signature font is downloaded.
- The Open Graph image is generated at build time as `/og.png`; it needs a real `.png` extension,
  because GitHub Pages serves extensionless files as `application/octet-stream`.

## The one-page summary

`/brief` (and `/vi/brief`) is the same content on one page for readers who skim: summary, three
numbers, experience, skills, education. It is built from the same content files
(`src/components/brief/Brief.tsx`) and prints as a single A4 sheet: the print
rules at the end of `globals.css` switch to ink on white and scale the page through the root font
size. If new content pushes it onto a second sheet, lower that font size.

## Live check

`scripts/measure-live.mjs` measures the live MOSO pages with Lighthouse (mobile, median of three
runs) and writes `src/content/live-perf.json`. `.github/workflows/measure.yml` runs it every
Monday, commits the reading and starts the deploy, so the file's commit history is the public
record of every reading. Nothing is filtered: a slower week is committed like any other, and a
page that fails to measure keeps its previous reading and date.

```bash
node scripts/measure-live.mjs   # measure by hand (needs Chrome)
```
