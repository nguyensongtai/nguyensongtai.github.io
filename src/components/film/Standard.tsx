"use client";

import { useRef, type CSSProperties } from "react";
import type { Content } from "@/content";
import { usePlayOnView } from "@/components/motion/usePlayOnView";
import { AttributionBadge } from "@/components/ui/AttributionBadge";

/** One standard, adopted repository by repository. */
export function Standard({ data, attribution }: { data: Content["moso"]["standard"]; attribution: Content["ui"]["attribution"] }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlayOnView(ref);
  return (
    <div ref={ref} className="grid items-center gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow text-accent">{data.label}</p>
        <h3 className="mt-4 max-w-[20ch] text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
          {data.title}
        </h3>
        <p className="mt-5 max-w-[56ch] leading-relaxed text-ink-2">{data.body}</p>
        <div className="mt-10 grid max-w-[560px] grid-cols-2 gap-8">
          <div>
            <p className="font-serif text-[clamp(3.6rem,7vw,5.6rem)] leading-[0.9] text-accent italic">{data.repos}</p>
            <p className="mt-2 max-w-[22ch] font-medium">{data.reposLabel}</p>
            <AttributionBadge attribution="outcome" label={attribution.outcome} className="mt-3" />
          </div>
          <div className="border-l border-line pl-8">
            <p className="font-serif text-[clamp(3.6rem,7vw,5.6rem)] leading-[0.9] text-accent italic">{data.figure}</p>
            <p className="mt-2 max-w-[22ch] font-medium">{data.figureLabel}</p>
            <AttributionBadge attribution="outcome" label={attribution.outcome} className="mt-3" />
          </div>
        </div>
      </div>
      <div aria-hidden className="lg:col-span-5">
        <div className="mx-auto grid max-w-[340px] grid-cols-3 gap-3">
          {Array.from({ length: data.repos }, (_, i) => (
            <div
              key={i}
              className="repo-tile flex aspect-square flex-col justify-between rounded-xl border p-3 font-mono text-[0.68rem] text-ink-2"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="text-accent">{"{ }"}</span>
              <span>repo {String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
