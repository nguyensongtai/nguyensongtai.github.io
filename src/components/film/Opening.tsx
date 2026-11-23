import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowDown, ArrowRight } from "@/components/ui/icons";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The opening shot. The title is there from the first frame and the rest fades
 * in with CSS keyframes, so the first paint (and LCP) never waits on JavaScript
 * or on the 3D scene behind it.
 */
export function Opening({ opening, profile }: { opening: Content["opening"]; profile: Content["profile"] }) {
  return (
    <section id="opening" aria-labelledby="opening-title" className="relative flex min-h-[100svh] flex-col pt-24 pb-8 md:pt-28">
      <div aria-hidden className="scrim-opening pointer-events-none absolute inset-0" />
      <div className="shell relative flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-end pb-10 md:pb-14">
          <p className="fade-up eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2" style={d(0)}>
            <span className="text-accent">{opening.kicker}</span>
            <span aria-hidden className="h-px w-8 bg-line" />
            {opening.tagline}
          </p>

          <h1
            id="opening-title"
            className="mt-5 text-[clamp(3.6rem,13vw,11.5rem)] leading-[0.84] font-semibold tracking-[-0.055em] uppercase"
          >
            {/* a hard cut to the title: no reveal, so it paints with the first frame (it is the LCP) */}
            <span className="block">{opening.title[0]}</span>
            <span className="block">{opening.title[1]}</span>
          </h1>

          <p
            className="fade-up mt-7 max-w-[34ch] font-serif text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.25] text-ink italic"
            style={d(420)}
          >
            {opening.subtitle}
          </p>
          <p className="fade-up mt-5 max-w-[52ch] text-[1.05rem] leading-relaxed text-ink-2" style={d(520)}>
            {opening.intro}
          </p>

          <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={d(620)}>
            <ButtonLink href="#chapter-1" icon={<ArrowDown />}>
              {opening.start}
            </ButtonLink>
            <ButtonLink href="#ecosystem" variant="secondary" icon={<ArrowRight />}>
              {opening.explore}
            </ButtonLink>
          </div>
        </div>

        {/* opening credits */}
        <div className="fade-up flex flex-wrap items-end justify-between gap-6 border-t border-line pt-5" style={d(760)}>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-4 sm:flex sm:gap-12">
            {opening.credits.map((c) => (
              <div key={c.label}>
                <dt className="eyebrow text-muted">{c.label}</dt>
                <dd className="mt-1 text-[0.98rem] font-medium">{c.value}</dd>
              </div>
            ))}
            <div>
              <dt className="eyebrow text-muted">{profile.role}</dt>
              <dd className="mt-1 text-[0.98rem] font-medium">{profile.disciplines.join(" · ")}</dd>
            </div>
          </dl>
          <a href="#chapter-1" className="eyebrow hidden items-center gap-3 text-muted hover:text-ink md:flex">
            {opening.scroll}
            <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="scroll-cue absolute inset-x-0 top-0 h-4 bg-accent" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
