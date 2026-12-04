import type { ReactNode } from "react";

/** One numbered section of the dashboard: a rule, a title, a line of context, then its panels. */
export function Section({ id, index, title, note, children }: { id: string; index: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-16 lg:pt-24">
      <header className="mb-5 grid gap-x-10 gap-y-2 border-b border-line pb-4 md:grid-cols-[auto_1fr] md:items-end">
        <h2 id={`${id}-title`} className="flex items-baseline gap-3 text-[1.6rem] leading-none font-semibold tracking-[-0.03em]">
          <span aria-hidden className="font-mono text-[0.72rem] font-normal tracking-normal text-muted">
            {index}
          </span>
          {title}
        </h2>
        {note ? <p className="max-w-[68ch] text-[0.95rem] leading-relaxed text-ink-2 md:justify-self-end md:text-right">{note}</p> : null}
      </header>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

/** The small mono heading at the top of a panel, with an optional note on the right. */
export function PanelHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-5 py-3">
      <h3 className="eyebrow text-ink-2">{title}</h3>
      {children}
    </div>
  );
}
