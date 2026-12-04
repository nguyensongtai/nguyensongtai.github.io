"use client";

import { useRef, type CSSProperties } from "react";
import type { Content } from "@/content";
import type { PerfGroup } from "@/content/types";
import { usePlayOnView } from "@/components/motion/usePlayOnView";
import { PanelHead } from "./Section";

function format(value: number, unit: PerfGroup["unit"]) {
  if (unit === "s") return `${value.toFixed(1)}s`;
  if (unit === "KB") return `${Math.round(value)} KB`;
  return value === 0 ? "0" : value.toFixed(2);
}

const pct = (v: number, max: number) => `${Math.max(0.8, (v / max) * 100)}%`;

/**
 * Before and after for one metric, on one shared axis. Every value is printed
 * beside its bars, so the chart is also its own table; the "after" bar shrinks
 * from the old value when the panel scrolls into view.
 */
function Group({ group, labels }: { group: PerfGroup; labels: Content["ui"]["performance"] }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlayOnView(ref);
  const cols = "sm:grid sm:grid-cols-[minmax(0,1.25fr)_4.25rem_4.25rem_3.5rem_minmax(0,1.5fr)] sm:items-center sm:gap-x-4";

  return (
    <div ref={ref} className="panel">
      <PanelHead title={group.metric}>
        <ul className="flex items-center gap-4 font-mono text-[0.68rem] text-muted">
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="h-2 w-3.5 rounded-[2px] bg-dim" />
            {labels.before}
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="h-2 w-3.5 rounded-[2px] bg-accent" />
            {labels.after}
          </li>
        </ul>
      </PanelHead>

      <div className="px-5 pt-1 pb-4">
        <div aria-hidden className={`hidden border-b border-line py-2 font-mono text-[0.66rem] tracking-wide text-muted uppercase ${cols}`}>
          <span>{labels.page}</span>
          <span className="text-right">{labels.before}</span>
          <span className="text-right">{labels.after}</span>
          <span className="text-right">{labels.change}</span>
          <span />
        </div>
        <ul>
          {group.rows.map((row) => {
            const change = row.before === 0 || row.after === 0 ? null : Math.round(((row.after - row.before) / row.before) * 100);
            const bars = { "--from": pct(row.before, group.max), "--to": pct(row.after, group.max) } as CSSProperties;
            return (
              <li key={row.site + row.page} className={`border-b border-line/70 py-3.5 ${cols}`}>
                <p className="min-w-0">
                  <span className="font-medium">{row.site}</span>
                  <span className="text-muted"> · {row.page}</span>
                  <span className="mt-0.5 block font-mono text-[0.64rem] tracking-wide text-muted uppercase">{row.source}</span>
                </p>
                {/* phones: the three figures on one line; desktop: one per column */}
                <p className="mt-2 flex items-baseline gap-4 tabular-nums sm:contents">
                  <span className="text-muted sm:text-right">
                    <span className="sr-only">{labels.before}: </span>
                    {format(row.before, group.unit)}
                  </span>
                  <span aria-hidden className="text-muted sm:hidden">
                    →
                  </span>
                  <span className="text-[1.05rem] font-semibold sm:text-right">
                    <span className="sr-only">{labels.after}: </span>
                    {format(row.after, group.unit)}
                  </span>
                  <span className="font-mono text-[0.78rem] text-ink-2 sm:text-right">
                    {change !== null ? (
                      <>
                        <span className="sr-only">{labels.change}: </span>
                        {change > 0 ? "+" : "−"}
                        {Math.abs(change)}%
                      </>
                    ) : null}
                  </span>
                </p>
                <div aria-hidden className="relative mt-3 sm:mt-0" title={`${format(row.before, group.unit)} → ${format(row.after, group.unit)}`}>
                  <span className="block h-2 rounded-r-[4px] bg-dim" style={{ width: pct(row.before, group.max) }} />
                  <span className="perf-bar mt-[2px] block h-2 rounded-r-[4px] bg-accent" style={bars} />
                  {group.good !== undefined ? (
                    <span className="absolute -inset-y-1 w-px bg-ink/60" style={{ left: pct(group.good, group.max) }} />
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
        {/* the axis sits under the bar column only */}
        <div aria-hidden className={`mt-2 ${cols}`}>
          <span className="hidden sm:col-span-4 sm:block" />
          <span className="relative flex h-4 justify-between font-mono text-[0.64rem] text-muted tabular-nums">
            <span>0</span>
            {group.good !== undefined ? (
              <span className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-ink-2" style={{ left: pct(group.good, group.max) }}>
                {group.goodLabel}
              </span>
            ) : null}
            <span>{format(group.max, group.unit)}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Performance({ data, labels }: { data: Content["moso"]["performance"]; labels: Content["ui"]["performance"] }) {
  return (
    <>
      {data.groups.map((group) => (
        <Group key={group.metric} group={group} labels={labels} />
      ))}
      <div className="panel flex flex-wrap items-center gap-x-2.5 gap-y-2 px-5 py-4">
        <p className="eyebrow mr-2 text-muted">{data.leversLabel}</p>
        {data.levers.map((l) => (
          <span key={l} className="rounded-md border border-line bg-paper px-2.5 py-1 text-[0.84rem] text-ink-2">
            {l}
          </span>
        ))}
      </div>
    </>
  );
}
