"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { BRIEF_PATH, LOCALE_PATH, type Content, type Locale } from "@/content";
import type { SectionLink } from "@/components/Home";
import { LanguageLink } from "@/components/layout/LanguageLink";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useActiveSection } from "@/components/layout/useActiveSection";
import { ArrowDown, ArrowRight } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Available: the one place the "good" status colour is used outside the measurements. */
function Status({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="relative flex h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-good opacity-40 motion-safe:animate-ping" />
        <span className="relative h-2 w-2 rounded-full bg-good" />
      </span>
      {label}
    </span>
  );
}

/**
 * Navigation for the whole dashboard: a fixed sidebar on desktop, a sticky bar
 * with a sideways-scrolling section strip on phones. Both follow the scroll.
 */
export function Sidebar({
  locale,
  profile,
  sections,
  labels,
}: {
  locale: Locale;
  profile: Content["profile"];
  sections: SectionLink[];
  labels: Content["ui"];
}) {
  const active = useActiveSection(sections);
  const strip = useRef<HTMLOListElement>(null);

  // keep the current section's chip in view on phones, without moving the page
  useEffect(() => {
    const list = strip.current;
    const chip = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !chip) return;
    list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const brand = (size: number) => (
    <Image src="/images/avatar.jpg" alt="" width={size} height={size} className="shrink-0 rounded-full ring-1 ring-line" />
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center gap-2.5 px-5 sm:px-8">
          <a href="#overview" className="mr-auto flex min-w-0 items-center gap-2.5">
            {brand(30)}
            <span className="truncate text-[0.95rem] font-semibold tracking-[-0.02em]">{profile.name}</span>
          </a>
          <LanguageLink locale={locale} paths={LOCALE_PATH} labels={labels.header} />
          <ThemeToggle labels={labels.header} />
        </div>
        <nav aria-label={labels.nav.label}>
          <ol ref={strip} className="no-scrollbar relative flex gap-1 overflow-x-auto px-4 pb-2.5 sm:px-7">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  aria-current={s.id === active ? "location" : undefined}
                  className={cn(
                    "block rounded-full px-3 py-1.5 text-[0.82rem] transition-colors",
                    s.id === active ? "bg-ink font-medium text-paper" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-line bg-paper lg:flex">
        <a href="#overview" className="flex items-center gap-3 px-5 pt-6">
          {brand(40)}
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-semibold tracking-[-0.02em]">{profile.name}</span>
            <span className="block truncate text-[0.78rem] text-muted">{profile.role}</span>
          </span>
        </a>
        <p className="mx-5 mt-5 rounded-lg border border-line bg-paper-2 px-3 py-2 text-[0.8rem] text-ink-2">
          <Status label={profile.availability} />
        </p>

        <nav aria-label={labels.nav.label} className="mt-6 flex-1 overflow-y-auto px-3">
          <ol className="space-y-0.5">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={s.id === active ? "location" : undefined}
                  className={cn(
                    "relative flex items-center gap-3 rounded-lg px-3 py-2 text-[0.92rem] transition-colors",
                    s.id === active ? "bg-paper-3 font-medium text-ink" : "text-ink-2 hover:bg-paper-2 hover:text-ink",
                  )}
                >
                  {s.id === active ? <span aria-hidden className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent" /> : null}
                  <span aria-hidden className="font-mono text-[0.68rem] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-2 border-t border-line p-4">
          <a
            href={BRIEF_PATH[locale]}
            className="flex items-center justify-between rounded-lg px-3 py-2 text-[0.88rem] text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
          >
            {labels.header.brief} <ArrowRight width={15} height={15} />
          </a>
          <a
            href={profile.cv}
            download
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-ink text-[0.88rem] font-medium text-paper transition-colors hover:bg-accent hover:text-white"
          >
            {labels.header.downloadCv} <ArrowDown width={15} height={15} />
          </a>
          <div className="flex items-center justify-between pt-1">
            <LanguageLink locale={locale} paths={LOCALE_PATH} labels={labels.header} />
            <ThemeToggle labels={labels.header} />
          </div>
        </div>
      </aside>
    </>
  );
}
