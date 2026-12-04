"use client";

import type { Locale } from "@/content";

/** Switches to the same page (and the same section) in the other language. */
export function LanguageLink({
  locale,
  paths,
  labels,
}: {
  locale: Locale;
  /** Where this page lives in each language. */
  paths: Record<Locale, string>;
  labels: { language: string; languageShort: string };
}) {
  const other: Locale = locale === "en" ? "vi" : "en";
  return (
    <a
      href={paths[other]}
      hrefLang={other}
      lang={other}
      title={labels.language}
      onClick={(e) => {
        e.currentTarget.href = paths[other] + window.location.hash;
      }}
      className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-line px-2.5 font-mono text-[0.72rem] font-semibold tracking-wider text-muted transition-colors hover:border-ink/40 hover:text-ink"
    >
      {labels.languageShort}
      <span className="sr-only"> · {labels.language}</span>
    </a>
  );
}
