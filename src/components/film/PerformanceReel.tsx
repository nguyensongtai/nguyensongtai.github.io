"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Content } from "@/content";
import type { PerfGroup, PerfRow } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { usePlayOnView } from "@/components/motion/usePlayOnView";

function format(value: number, unit: PerfGroup["unit"]) {
  if (unit === "s") return `${value.toFixed(1)}s`;
  if (unit === "KB") return `${Math.round(value)} KB`;
  return value === 0 ? "0" : value.toFixed(2);
}

const pct = (v: number, max: number) => `${Math.max(0.6, (v / max) * 100)}%`;

/**
 * Before → after as time on one shared axis per metric. Each bar shrinks from
 * the old value to the new one while the figure counts down with it.
 */
export function PerformanceReel({ data, labels }: { data: Content["moso"]["performance"]; labels: Content["ui"]["performance"] }) {
  return (
    <div>
      <Reveal>
        <p className="eyebrow text-accent">{data.label}</p>
        <h3 className="mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.98] font-semibold tracking-[-0.045em]">{data.title}</h3>
        <p className="mt-5 max-w-[60ch] leading-relaxed text-ink-2">{data.intro}</p>
      </Reveal>

      <div className="mt-14 space-y-16">
        {data.groups.map((group) => (
          <figure key={group.metric}>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
              <span className="text-[1.15rem] font-semibold tracking-[-0.02em]">{group.metric}</span>
              <span className="flex items-center gap-4 font-mono text-[0.7rem] text-muted">
                <span className="flex items-center gap-1.5">
                  <span aria-hidden className="h-2 w-4 rounded-sm border border-dashed border-muted" />
                  {labels.before}
                </span>
                <span className="flex items-center gap-1.5">
                  <span aria-hidden className="h-2 w-4 rounded-sm bg-accent" />
                  {labels.after}
                </span>
              </span>
            </figcaption>
            <div className="relative">
              <ul>
                {group.rows.map((row) => (
                  <Row key={row.site + row.page} row={row} group={group} />
                ))}
              </ul>
              <div aria-hidden className="relative mt-2 flex h-4 justify-between font-mono text-[0.66rem] text-muted">
                <span>0</span>
                {group.good !== undefined ? (
                  <span className="absolute top-0 -translate-x-1/2 text-ink-2" style={{ left: pct(group.good, group.max) }}>
                    ↑ {group.goodLabel}
                  </span>
                ) : null}
                <span>{format(group.max, group.unit)}</span>
              </div>
            </div>
          </figure>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="eyebrow mr-2 text-muted">{data.leversLabel}</p>
        {data.levers.map((l) => (
          <span key={l} className="rounded-full border border-line px-3 py-1 text-[0.85rem] text-ink-2">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function Row({ row, group }: { row: PerfRow; group: PerfGroup }) {
  const ref = useRef<HTMLLIElement>(null);
  const [shown, setShown] = useState(row.after);
  const change = row.before === 0 || row.after === 0 ? 0 : Math.round(((row.after - row.before) / row.before) * 100);

  usePlayOnView(ref, {
    // while armed, the figure waits at the old value along with the bar
    onArm: () => setShown(row.before),
    onPlay: () => {
      // count the figure down alongside the bar (the bar itself is pure CSS)
      const start = performance.now() + 150;
      const duration = 1600;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = 1 - Math.pow(1 - t, 4);
        setShown(row.before + (row.after - row.before) * eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      // rAF pauses in background tabs; never leave the old value showing
      window.setTimeout(() => setShown(row.after), 150 + duration + 200);
    },
  });

  const bars = { "--from": pct(row.before, group.max), "--to": pct(row.after, group.max) } as CSSProperties;

  return (
    <li ref={ref} className="border-b border-line/60 py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p>
          <span className="font-medium">{row.site}</span>
          <span className="text-muted"> · {row.page}</span>
          <span className="mt-0.5 block font-mono text-[0.66rem] tracking-wide text-muted uppercase sm:mt-0 sm:ml-2 sm:inline">{row.source}</span>
        </p>
        <p className="flex items-baseline gap-3 tabular-nums">
          <span className="sr-only">
            {format(row.before, group.unit)} → {format(row.after, group.unit)}
          </span>
          <span aria-hidden className="text-[0.95rem] text-muted line-through decoration-1">
            {format(row.before, group.unit)}
          </span>
          <span aria-hidden className="font-serif text-[2.1rem] leading-none text-accent italic">
            {format(shown, group.unit)}
          </span>
          {change ? <span className="font-mono text-[0.75rem] text-ink-2">{change}%</span> : null}
        </p>
      </div>
      <div aria-hidden className="relative mt-3 h-3">
        <span className="absolute inset-y-0 left-0 rounded-sm border border-dashed border-muted/70" style={{ width: pct(row.before, group.max) }} />
        <span className="perf-bar absolute inset-y-0 left-0 rounded-sm bg-accent" style={bars} />
        {group.good !== undefined ? (
          <span className="absolute -inset-y-1.5 w-px bg-ink/50" style={{ left: pct(group.good, group.max) }} />
        ) : null}
      </div>
    </li>
  );
}
