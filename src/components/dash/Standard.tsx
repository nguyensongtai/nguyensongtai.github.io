import type { Content } from "@/content";
import { AttributionBadge } from "@/components/ui/AttributionBadge";
import { PanelHead } from "./Section";

/** One frontend standard and its rollout, as a meter of repositories. */
export function Standard({ data, attribution }: { data: Content["moso"]["standard"]; attribution: Content["ui"]["attribution"] }) {
  return (
    <div className="panel">
      <PanelHead title={data.label} />
      <div className="grid gap-x-10 gap-y-7 p-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-[1.3rem] leading-snug font-semibold tracking-[-0.025em]">{data.title}</p>
          <p className="mt-3 leading-relaxed text-ink-2">{data.body}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:col-span-6">
          <div>
            <p className="text-[1.9rem] leading-none font-semibold tracking-[-0.035em]">
              {data.repos}
              <span className="text-[1.1rem] font-normal text-muted"> / {data.repos}</span>
            </p>
            <div aria-hidden className="mt-3 flex gap-[2px]">
              {Array.from({ length: data.repos }, (_, i) => (
                <span key={i} className="h-2 flex-1 rounded-[2px] bg-accent" />
              ))}
            </div>
            <p className="mt-3 text-[0.95rem]">{data.reposLabel}</p>
            <AttributionBadge attribution="outcome" label={attribution.outcome} className="mt-2" />
          </div>
          <div className="border-l border-line pl-6">
            <p className="text-[1.9rem] leading-none font-semibold tracking-[-0.035em]">{data.figure}</p>
            <p className="mt-3 text-[0.95rem] lg:mt-8">{data.figureLabel}</p>
            <AttributionBadge attribution="outcome" label={attribution.outcome} className="mt-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
