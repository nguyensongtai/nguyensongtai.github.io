import type { ReactNode } from "react";
import type { Content } from "@/content";
import type { Chapter as ChapterData } from "@/content/types";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { AttributionBadge } from "@/components/ui/AttributionBadge";
import { TechChip } from "@/components/ui/TechChip";
import { cn } from "@/lib/cn";

type Labels = Content["ui"];

/**
 * One chapter: a full-screen title card over the scene, then the story on solid
 * ground below it, the way a documentary cuts from footage to interview.
 */
export function Chapter({ chapter, labels, children }: { chapter: ChapterData; labels: Labels; children: ReactNode }) {
  return (
    <section id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="relative">
      <TitleCard chapter={chapter} labels={labels} />
      <div className="relative border-t border-line bg-paper">{children}</div>
    </section>
  );
}

function TitleCard({ chapter, labels }: { chapter: ChapterData; labels: Labels }) {
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-end pt-28 pb-12 md:pb-16">
      <div aria-hidden className="scrim-card pointer-events-none absolute inset-0" />
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2">
            <span className="text-accent">
              {labels.parts.chapter} {chapter.index}
            </span>
            <span aria-hidden className="h-px w-8 bg-line" />
            {chapter.period}
          </p>
        </Reveal>
        <h2
          id={`${chapter.id}-title`}
          aria-label={chapter.title}
          className="mt-4 max-w-[14ch] text-[clamp(3rem,9vw,8rem)] leading-[0.88] font-semibold tracking-[-0.05em] uppercase"
        >
          <RevealWords text={chapter.title} />
        </h2>
        {chapter.company ? (
          <Reveal delay={0.15}>
            <p className="mt-5 text-[1.05rem] font-medium">
              {chapter.company}
              <span className="text-muted"> · {chapter.role}</span>
            </p>
          </Reveal>
        ) : null}
        <Reveal delay={0.3}>
          <p className="mt-8 max-w-[40ch] font-serif text-[clamp(1.3rem,2.3vw,1.9rem)] leading-[1.3] text-ink italic">
            <span className="subtitle-band px-1">“{chapter.message}”</span>
          </p>
        </Reveal>
      </div>
    </div>
  );
}

/** The interview half of a chapter: facts on the left, the story on the right. */
export function ChapterStory({ chapter, labels, children }: { chapter: ChapterData; labels: Labels; children?: ReactNode }) {
  const l = labels.chapter;
  return (
    <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
      <Reveal as="div" className="lg:col-span-4">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 text-[0.95rem] lg:sticky lg:top-28">
          {chapter.company ? (
            <div>
              <dt className="eyebrow text-muted">{l.company}</dt>
              <dd className="mt-1.5 font-medium">{chapter.company}</dd>
            </div>
          ) : null}
          <div>
            <dt className="eyebrow text-muted">{l.period}</dt>
            <dd className="mt-1.5 font-medium">{chapter.period}</dd>
          </div>
          {chapter.role ? (
            <div className="col-span-2">
              <dt className="eyebrow text-muted">{l.role}</dt>
              <dd className="mt-1.5">{chapter.role}</dd>
            </div>
          ) : null}
          {chapter.context ? (
            <div className="col-span-2">
              <dt className="eyebrow text-muted">{l.about}</dt>
              <dd className="mt-1.5 leading-relaxed text-ink-2">{chapter.context}</dd>
            </div>
          ) : null}
          {chapter.scale ? (
            <div className="col-span-2">
              <dt className="eyebrow text-muted">{l.scale}</dt>
              <dd className="mt-1.5 font-medium">{chapter.scale}</dd>
              <dd>
                <AttributionBadge attribution="team" label={l.scaleNote} className="mt-2" />
              </dd>
            </div>
          ) : null}
          {chapter.stack?.length ? (
            <div className="col-span-2">
              <dt className="eyebrow text-muted">{l.stack}</dt>
              <dd className="mt-2.5 flex flex-wrap gap-1.5">
                {chapter.stack.map((s) => (
                  <TechChip key={s} name={s} />
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </Reveal>

      <div className="lg:col-span-8">
        <Reveal>
          <p className="text-[clamp(1.4rem,2.4vw,2.05rem)] leading-[1.3] tracking-[-0.025em] text-ink">{chapter.lead}</p>
        </Reveal>

        {chapter.figures?.length ? (
          <div className="mt-12 flex flex-wrap gap-x-12 gap-y-8">
            {chapter.figures.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08} className={cn(i > 0 && "sm:border-l sm:border-line sm:pl-12")}>
                <p className="font-serif text-[clamp(3.6rem,7vw,5.6rem)] leading-[0.9] text-accent italic tabular-nums">{f.value}</p>
                <p className="mt-2 max-w-[20ch] font-medium">{f.label}</p>
                <AttributionBadge attribution={f.attribution} label={labels.attribution[f.attribution]} className="mt-3" />
              </Reveal>
            ))}
          </div>
        ) : null}

        {chapter.points?.length ? (
          <>
            <h3 className="eyebrow mt-14 text-muted">{l.did}</h3>
            <ol className="mt-4 border-t border-line">
              {chapter.points.map((point, i) => (
                <Reveal as="li" key={point} delay={i * 0.04} className="flex gap-5 border-b border-line py-4">
                  <span className="pt-1 font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[1.02rem] leading-snug">{point}</span>
                </Reveal>
              ))}
            </ol>
          </>
        ) : null}

        {children}
      </div>
    </div>
  );
}
