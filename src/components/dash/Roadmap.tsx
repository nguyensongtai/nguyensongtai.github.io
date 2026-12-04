import type { Content } from "@/content";
import { PanelHead } from "./Section";

/**
 * What I already do sits apart from where I'm heading, so a direction never
 * reads as a claim of experience: filled marks for practice, hollow for plans.
 */
export function Roadmap({ data }: { data: Content["frontier"] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="panel">
        <PanelHead title={data.practiceLabel}>
          <p className="text-[0.82rem] text-muted">{data.practiceNote}</p>
        </PanelHead>
        <ul className="px-5">
          {data.practice.map((p) => (
            <li key={p.area} className="flex gap-3.5 border-b border-line py-4 last:border-0">
              <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
              <span>
                <span className="block font-semibold tracking-[-0.015em]">{p.area}</span>
                <span className="mt-1 block text-[0.94rem] leading-snug text-ink-2">{p.evidence}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <PanelHead title={data.directionLabel}>
          <p className="text-[0.82rem] text-muted">{data.directionNote}</p>
        </PanelHead>
        <ul className="px-5">
          {data.directions.map((d) => (
            <li key={d.title} className="flex gap-3.5 border-b border-line py-4 last:border-0">
              <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 rounded-[2px] border border-muted" />
              <span>
                <span className="block font-semibold tracking-[-0.015em]">{d.title}</span>
                <span className="mt-1 block text-[0.94rem] leading-snug text-ink-2">{d.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
