import type { Content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Chapter 05. What I already do sits apart from where I'm heading, so a
 * direction never reads as a claim of experience.
 */
export function Frontier({ data }: { data: Content["frontier"] }) {
  return (
    <div className="shell pb-24 lg:pb-32">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <h3 className="eyebrow text-accent">{data.practiceLabel}</h3>
          <p className="mt-2 text-[0.9rem] text-muted">{data.practiceNote}</p>
          <ul className="mt-6 border-t border-line">
            {data.practice.map((p) => (
              <li key={p.area} className="flex gap-4 border-b border-line py-5">
                <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                <span>
                  <span className="block text-[1.1rem] font-semibold tracking-[-0.02em]">{p.area}</span>
                  <span className="mt-1 block leading-snug text-ink-2">{p.evidence}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="eyebrow text-ink-2">{data.directionLabel}</h3>
          <p className="mt-2 text-[0.9rem] text-muted">{data.directionNote}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.directions.map((d, i) => (
              <li key={d.title} className="rounded-xl border border-dashed border-line p-5">
                <span className="font-mono text-[0.7rem] text-muted">→ {String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 block text-[1.1rem] font-semibold tracking-[-0.02em]">{d.title}</span>
                <span className="mt-1.5 block text-[0.92rem] leading-snug text-ink-2">{d.note}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
          <h3 className="text-[1.4rem] font-semibold tracking-[-0.03em]">{data.toolkitLabel}</h3>
          <p className="text-[0.88rem] text-muted">{data.toolkitNote}</p>
        </div>
        <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {data.toolkit.map((g) => (
            <div key={g.group} className="border-b border-line py-5">
              <dt className="eyebrow text-muted">{g.group}</dt>
              <dd className="mt-2 leading-relaxed text-ink-2">{g.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
