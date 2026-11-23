"use client";

import { AnimatePresence, m } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LOCALE_PATH, type Content, type Locale } from "@/content";
import type { ChapterLink } from "@/components/Home";
import { ArrowDown, Close } from "@/components/ui/icons";
import { useActiveChapter } from "./useActiveChapter";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/cn";

/** Switches to the same chapter in the other language. */
function LanguageLink({ locale, labels }: { locale: Locale; labels: Content["ui"]["header"] }) {
  const other: Locale = locale === "en" ? "vi" : "en";
  return (
    <a
      href={LOCALE_PATH[other]}
      hrefLang={other}
      lang={other}
      title={labels.language}
      onClick={(e) => {
        e.currentTarget.href = LOCALE_PATH[other] + window.location.hash;
      }}
      className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-line px-2.5 font-mono text-[0.72rem] font-semibold tracking-wider text-muted transition-colors hover:border-ink/40 hover:text-ink"
    >
      {labels.languageShort}
      <span className="sr-only"> · {labels.language}</span>
    </a>
  );
}

export function SiteHeader({
  locale,
  profile,
  chapters,
  labels,
}: {
  locale: Locale;
  profile: Content["profile"];
  chapters: ChapterLink[];
  labels: Content["ui"]["header"];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveChapter(chapters);
  const current = chapters.find((c) => c.id === active) ?? chapters[0];
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("[aria-current]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !menuRef.current) return;
      // keep focus inside the open index
      const focusables = menuRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center gap-3 md:gap-5">
        <a href="#opening" className="mr-auto flex min-w-0 items-center gap-2.5">
          <Image src="/images/avatar.jpg" alt="" width={34} height={34} className="shrink-0 rounded-full ring-1 ring-line" />
          <span className="sr-only leading-tight min-[420px]:not-sr-only">
            <span className="block text-[0.95rem] font-semibold tracking-[-0.02em]">{profile.name}</span>
            <span className="block text-[0.72rem] text-muted">{profile.role}</span>
          </span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="chapter-index"
          onClick={() => (open ? close() : setOpen(true))}
          className="inline-flex h-9 items-center gap-2.5 rounded-full border border-line bg-paper/60 pr-4 pl-3 text-[0.85rem] transition-colors hover:border-ink/40"
        >
          {open ? (
            <Close width={16} height={16} />
          ) : (
            <span aria-hidden className="font-mono text-[0.72rem] text-accent">
              {current.number}
            </span>
          )}
          <span className="font-medium">{labels.chapters}</span>
          <span aria-hidden className="hidden max-w-[18ch] truncate text-muted lg:inline">
            {current.title}
          </span>
        </button>

        <LanguageLink locale={locale} labels={labels} />
        <ThemeToggle labels={labels} />
        <a
          href={profile.cv}
          download
          className="hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[0.82rem] font-medium text-paper transition-colors hover:bg-accent md:inline-flex"
        >
          {labels.downloadCv} <ArrowDown width={14} height={14} />
        </a>
      </div>

      <AnimatePresence>
        {open ? (
          <m.div
            id="chapter-index"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={labels.chapterIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto bg-paper"
          >
            <nav aria-label={labels.chapterIndex} className="shell flex min-h-full flex-col pt-8 pb-10">
              <ol className="border-t border-line">
                {chapters.map((c, i) => (
                  <m.li
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.03 * i, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <a
                      href={`#${c.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={c.id === current.id ? "step" : undefined}
                      className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 py-4 sm:grid-cols-[4rem_1fr_auto] md:py-5"
                    >
                      <span className="font-mono text-[0.8rem] text-accent">{c.number}</span>
                      <span
                        className={cn(
                          "text-[clamp(1.6rem,4vw,3rem)] leading-none font-semibold tracking-[-0.04em] transition-colors group-hover:text-accent",
                          c.id === current.id ? "text-ink" : "text-ink-2",
                        )}
                      >
                        {c.title}
                      </span>
                      <span className="col-start-2 mt-1.5 text-[0.88rem] text-muted sm:col-start-3 sm:mt-0 sm:text-right">{c.meta}</span>
                    </a>
                  </m.li>
                ))}
              </ol>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10 text-[0.9rem]">
                <a href={`mailto:${profile.email}`} className="break-all text-muted hover:text-ink">
                  {profile.email}
                </a>
                <a href={profile.cv} download className="inline-flex items-center gap-1.5 font-medium hover:text-accent">
                  {labels.downloadCv} <ArrowDown width={16} height={16} />
                </a>
              </div>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
