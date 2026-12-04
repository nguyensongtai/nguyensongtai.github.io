"use client";

import { useRef, useState } from "react";
import type { Content } from "@/content";
import type { RoleLevel, SystemNode } from "@/content/types";
import { AttributionBadge } from "@/components/ui/AttributionBadge";
import { TechChip } from "@/components/ui/TechChip";
import { cn } from "@/lib/cn";
import { PanelHead } from "./Section";

const TIERS = ["product", "service", "platform"] as const;
const PIPS: Record<RoleLevel, number> = { lead: 3, core: 2, contrib: 1 };

/** How big my role was, as one to three filled pips, so it never depends on colour alone. */
function Level({ level }: { level: RoleLevel }) {
  return (
    <span aria-hidden className="inline-flex shrink-0 gap-[3px]">
      {[1, 2, 3].map((n) => (
        <span key={n} className={cn("h-2 w-2 rounded-[2px]", n <= PIPS[level] ? "bg-accent" : "bg-line")} />
      ))}
    </span>
  );
}

/**
 * MOSO as a service map: products, the services behind them, and the platform
 * underneath. Selecting a part shows what I did there and how big my role was.
 */
export function Systems({
  data,
  labels,
  scale,
  scaleNote,
}: {
  data: Content["moso"]["ecosystem"];
  labels: Content["ui"]["systems"];
  scale?: string;
  scaleNote: string;
}) {
  const [selected, setSelected] = useState(data.nodes[0].id);
  const node = data.nodes.find((n) => n.id === selected)!;
  const detail = useRef<HTMLDivElement>(null);
  const select = (id: string) => {
    setSelected(id);
    // on phones the details sit below the whole map, so bring them into view
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => detail.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="panel lg:col-span-7">
        <PanelHead title={data.label}>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.8rem] text-ink-2">
            {(Object.keys(data.levels) as RoleLevel[]).map((level) => (
              <li key={level} className="flex items-center gap-2">
                <Level level={level} />
                {data.levels[level]}
              </li>
            ))}
          </ul>
        </PanelHead>
        <div role="group" aria-label={labels.select} className="space-y-5 p-5">
          {TIERS.map((tier, t) => (
            <div key={tier}>
              <p className="eyebrow mb-2.5 flex items-center gap-2 text-muted">
                <span aria-hidden>{String(t + 1).padStart(2, "0")}</span>
                {data.tiers[tier]}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {data.nodes
                  .filter((n) => n.tier === tier)
                  .map((n) => (
                    <li key={n.id}>
                      <NodeButton node={n} active={n.id === selected} onSelect={() => select(n.id)} />
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <p className="font-mono text-[0.68rem] leading-relaxed text-muted">{data.note}</p>
        </div>
        {scale ? (
          <div className="border-t border-line px-5 py-4">
            <p className="eyebrow text-muted">{labels.scale}</p>
            <p className="mt-1.5 font-medium">{scale}</p>
            <AttributionBadge attribution="team" label={scaleNote} className="mt-1.5" />
          </div>
        ) : null}
      </div>

      <div ref={detail} aria-live="polite" className="panel scroll-mt-28 self-start lg:sticky lg:top-6 lg:col-span-5">
        <div className="border-b border-line px-5 py-4">
          <p className="eyebrow text-muted">{node.kind}</p>
          <p className="mt-1.5 text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">{node.name}</p>
        </div>
        <dl className="space-y-5 p-5">
          <div>
            <dt className="eyebrow text-muted">{labels.myRole}</dt>
            <dd className="mt-2 flex items-center gap-2.5 font-medium">
              <Level level={node.level} />
              {node.role}
            </dd>
          </div>
          <div>
            <dt className="sr-only">{node.name}</dt>
            <dd>
              <ul className="space-y-2.5 text-[0.96rem] leading-snug text-ink-2">
                {node.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          {node.stack.length ? (
            <div>
              <dt className="eyebrow text-muted">{labels.stack}</dt>
              <dd className="mt-2.5 flex flex-wrap gap-1.5">
                {node.stack.map((s) => (
                  <TechChip key={s} name={s} />
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </div>
  );
}

function NodeButton({ node, active, onSelect }: { node: SystemNode; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-150",
        active ? "border-accent bg-accent-soft" : "border-line bg-paper hover:border-dim",
      )}
    >
      <span className="min-w-0">
        <span className="block truncate font-semibold tracking-[-0.02em]">{node.name}</span>
        <span className="block truncate text-[0.8rem] text-muted">{node.kind}</span>
      </span>
      <Level level={node.level} />
    </button>
  );
}
