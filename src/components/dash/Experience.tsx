import type { Content } from "@/content";
import type { Chapter } from "@/content/types";
import { AttributionBadge } from "@/components/ui/AttributionBadge";
import { TechChip } from "@/components/ui/TechChip";
import { cn } from "@/lib/cn";
import { PanelHead } from "./Section";

const months = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

/**
 * The career as a Gantt chart: one row per company on a shared time axis, the
 * current job in the accent colour. Each row links to that company's card below.
 */
function Timeline({ jobs, labels }: { jobs: Chapter[]; labels: Content["ui"]["experience"] }) {
  const today = new Date();
  const end = today.getFullYear() * 12 + today.getMonth() + 1;
  const start = Math.min(...jobs.map((j) => months(j.span![0])));
  const pct = (m: number) => ((m - start) / (end - start)) * 100;
  const years: number[] = [];
  for (let y = Math.ceil(start / 12); y * 12 < end; y++) years.push(y);

  return (
    <div className="panel">
      <PanelHead title={labels.timeline} />
      <div className="px-5 pt-4 pb-3">
        <div className="relative">
          {/* year gridlines, behind the bars */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 left-[6.5rem] sm:left-[9rem]">
            {years.map((y) => (
              <span key={y} className="absolute inset-y-0 w-px bg-line" style={{ left: `${pct(y * 12)}%` }} />
            ))}
          </div>
          <ol>
            {jobs.map((job) => {
              const from = months(job.span![0]);
              const to = job.span![1] ? months(job.span![1]) + 1 : end;
              return (
                <li key={job.id}>
                  <a href={`#${job.id}`} className="group grid grid-cols-[6.5rem_1fr] items-center py-1.5 sm:grid-cols-[9rem_1fr]">
                    <span className="truncate pr-3 text-[0.9rem] font-medium group-hover:text-accent">{job.company}</span>
                    <span className="relative block h-6">
                      <span
                        className={cn(
                          "absolute inset-y-1.5 rounded-[4px] transition-colors group-hover:bg-accent",
                          job.span![1] ? "bg-dim" : "bg-accent",
                        )}
                        style={{ left: `${pct(from)}%`, width: `calc(${pct(to) - pct(from)}% - 2px)` }}
                      />
                      <span className="sr-only">{job.period}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
        <div aria-hidden className="relative mt-1 ml-[6.5rem] h-5 font-mono text-[0.66rem] text-muted tabular-nums sm:ml-[9rem]">
          {years.map((y) => (
            <span key={y} className="absolute top-1 -translate-x-1/2" style={{ left: `${pct(y * 12)}%` }}>
              {y}
            </span>
          ))}
          {/* skipped when the last year tick sits too close to the right edge to share it */}
          {pct(years[years.length - 1] * 12) < 86 ? <span className="absolute top-1 right-0">{labels.now}</span> : null}
        </div>
      </div>
    </div>
  );
}

function Job({ job, points, t }: { job: Chapter; points: string[]; t: Content }) {
  const l = t.ui.experience;
  return (
    <article id={job.id} aria-labelledby={`${job.id}-title`} className="panel">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-5 py-4">
        <h3 id={`${job.id}-title`} className="text-[1.3rem] font-semibold tracking-[-0.025em]">
          {job.company} <span className="text-[1rem] font-normal text-ink-2">· {job.role}</span>
        </h3>
        <p className="font-mono text-[0.76rem] text-muted">{job.period}</p>
      </div>
      <div className="grid gap-x-10 gap-y-7 p-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <div>
            <p className="eyebrow text-accent">{job.title}</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{job.context}</p>
          </div>
          {job.scale ? (
            <div>
              <p className="font-medium">{job.scale}</p>
              <AttributionBadge attribution="team" label={l.scaleNote} className="mt-1.5" />
            </div>
          ) : null}
          {job.stack?.length ? (
            <div>
              <p className="eyebrow text-muted">{l.stack}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <TechChip key={s} name={s} />
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-8">
          <p className="text-[1.08rem] leading-relaxed">{job.lead}</p>
          <ul className="mt-5 space-y-2.5 text-[0.98rem] leading-snug text-ink-2">
            {points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          {job.figures?.length ? (
            <div className="mt-6 border-t border-line pt-5">
              <p className="eyebrow text-muted">{l.results}</p>
              <ul className="mt-3 flex flex-wrap gap-x-12 gap-y-5">
                {job.figures.map((f) => (
                  <li key={f.label}>
                    <p className="text-[1.9rem] leading-none font-semibold tracking-[-0.035em]">{f.value}</p>
                    <p className="mt-2 max-w-[24ch] text-[0.95rem]">{f.label}</p>
                    <AttributionBadge attribution={f.attribution} label={t.ui.attribution[f.attribution]} className="mt-2" />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Four companies, newest first: the timeline, then one card each. */
export function Experience({ t }: { t: Content }) {
  const jobs = t.chapters.filter((c) => c.company && c.span).reverse();
  return (
    <>
      <Timeline jobs={jobs} labels={t.ui.experience} />
      {jobs.map((job) => (
        <Job key={job.id} job={job} points={job.points ?? t.brief.mosoPoints} t={t} />
      ))}
    </>
  );
}
