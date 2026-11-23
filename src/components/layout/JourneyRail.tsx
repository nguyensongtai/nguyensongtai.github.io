"use client";

import { useEffect, useRef } from "react";
import type { ChapterLink } from "@/components/Home";
import { useActiveChapter } from "./useActiveChapter";
import { cn } from "@/lib/cn";

/**
 * Where you are in the film. A rail of chapters on desktop (each one a link),
 * a thin progress bar on phones. Progress is written to a CSS variable, so
 * scrolling never re-renders React.
 */
export function JourneyRail({ chapters, label }: { chapters: ChapterLink[]; label: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const active = useActiveChapter(chapters);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      rootRef.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    // A deep link (e.g. from the language switch) lands on its chapter even if
    // hydration reset the scroll position.
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    if (target && window.scrollY < 8) target.scrollIntoView({ behavior: "instant", block: "start" });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} style={{ "--p": 0 } as React.CSSProperties}>
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-[var(--p)] bg-accent lg:hidden" />
      <nav aria-label={label} className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 lg:block">
        <div className="relative">
          <span aria-hidden className="absolute top-2 right-[7px] bottom-2 w-px bg-line" />
          <span aria-hidden className="absolute top-2 right-[7px] bottom-2 w-px origin-top scale-y-[var(--p)] bg-accent" />
          <ol className="relative space-y-4">
            {chapters.map((c) => {
              const current = c.id === active;
              return (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    aria-current={current ? "step" : undefined}
                    className="group flex flex-row-reverse items-center gap-3 outline-none"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-[15px] w-[15px] place-items-center rounded-full border transition-colors",
                        current ? "border-accent bg-accent" : "border-line bg-paper group-hover:border-accent",
                      )}
                    >
                      <span className={cn("h-1 w-1 rounded-full", current ? "bg-paper" : "bg-transparent")} />
                    </span>
                    <span
                      className={cn(
                        "rail-label eyebrow rounded-full px-2.5 py-1 whitespace-nowrap transition-all duration-300",
                        // labels show on hover or keyboard focus; the filled dot marks where you are
                        "translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                      )}
                    >
                      <span className="text-accent">{c.number} · </span>
                      {c.title}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </div>
  );
}
