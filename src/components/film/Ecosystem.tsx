"use client";

import { useRef, useState } from "react";
import type { Content } from "@/content";
import type { RoleLevel, SystemNode } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { TechChip } from "@/components/ui/TechChip";
import { cn } from "@/lib/cn";

const TIERS = ["product", "service", "platform"] as const;

/** Filled: main role. Ring: hands-on. Dashed: contributor. */
function LevelMark({ level, className }: { level: RoleLevel; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block h-2.5 w-2.5 shrink-0 rounded-full",
        level === "lead" && "bg-accent",
        level === "core" && "border-2 border-accent",
        level === "contrib" && "border border-dashed border-muted",
        className,
      )}
    />
  );
}

/**
 * MOSO as an architecture map: products, the services behind them, and the
 * platform underneath. Selecting a part shows what I did there and my role.
 */
export function Ecosystem({ data, labels }: { data: Content["moso"]["ecosystem"]; labels: Content["ui"]["ecosystem"] }) {
  const [selected, setSelected] = useState(data.nodes[0].id);
  const node = data.nodes.find((n) => n.id === selected)!;
  const detailRef = useRef<HTMLDivElement>(null);
  const select = (id: string) => {
    setSelected(id);
    // on phones the details sit below the whole map, so bring them into view
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
  };

  return (
    <div id="ecosystem" className="scroll-mt-24">
      <Reveal>
        <p className="eyebrow text-accent">{data.label}</p>
        <h3 className="mt-4 max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
          {data.title}
        </h3>
        <p className="mt-5 max-w-[56ch] leading-relaxed text-ink-2">{data.intro}</p>
      </Reveal>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] text-ink-2">
        {(Object.keys(data.levels) as RoleLevel[]).map((level) => (
          <li key={level} className="flex items-center gap-2">
            <LevelMark level={level} />
            {data.levels[level]}
          </li>
        ))}
      </ul>

      <Reveal className="mt-10">
        <div role="group" aria-label={labels.select} className="grid gap-4 lg:grid-cols-3 lg:gap-0">
          {TIERS.map((tier, t) => (
            <div
              key={tier}
              className={cn(
                "relative lg:px-6",
                t === 0 && "lg:pl-0",
                t === 2 && "lg:pr-0",
                // the bus between tiers
                t > 0 && "lg:border-l lg:border-dashed lg:border-line",
              )}
            >
              <p className="eyebrow mb-3 flex items-center gap-2 text-muted">
                <span className="font-mono text-accent">{String(t + 1).padStart(2, "0")}</span>
                {data.tiers[tier]}
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {data.nodes
                  .filter((n) => n.tier === tier)
                  .map((n) => (
                    <li key={n.id} className="relative">
                      {t > 0 ? (
                        <span aria-hidden className="absolute top-1/2 -left-6 hidden h-px w-6 bg-line lg:block" />
                      ) : null}
                      <NodeButton node={n} active={n.id === selected} onSelect={() => select(n.id)} />
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      <p className="mt-4 font-mono text-[0.7rem] text-muted">{data.note}</p>

      <div ref={detailRef} aria-live="polite" className="mt-10 grid scroll-mt-20 gap-10 border-t border-line pt-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-muted">{node.kind}</p>
          <p className="mt-2 text-[clamp(1.8rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.04em]">{node.name}</p>
          <ul className="mt-7 space-y-3">
            {node.points.map((p) => (
              <li key={p} className="flex gap-3 leading-snug">
                <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <dl className="space-y-6 lg:col-span-5">
          <div>
            <dt className="eyebrow text-muted">{labels.myRole}</dt>
            <dd className="mt-2 flex items-center gap-2.5 text-[1.05rem] font-medium">
              <LevelMark level={node.level} />
              {node.role}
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
        "relative flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors duration-200",
        active ? "border-accent bg-accent-soft" : "border-line bg-paper-2 hover:border-ink/30",
      )}
    >
      <LevelMark level={node.level} />
      <span className="min-w-0">
        <span className="block font-semibold tracking-[-0.02em]">{node.name}</span>
        <span className="block truncate text-[0.8rem] text-muted">{node.kind}</span>
      </span>
    </button>
  );
}
