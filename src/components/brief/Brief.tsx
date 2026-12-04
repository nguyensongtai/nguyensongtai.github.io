import { BRIEF_PATH, LOCALE_PATH, content, type Locale } from "@/content";
import { LanguageLink } from "@/components/layout/LanguageLink";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { AttributionBadge } from "@/components/ui/AttributionBadge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowDown, ArrowRight, Mail } from "@/components/ui/icons";
import { PrintButton } from "./PrintButton";

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * The one-page summary: the dashboard's facts for readers who skim. It prints
 * as a single A4 sheet (see the print rules in globals.css).
 */
export function Brief({ locale }: { locale: Locale }) {
  const t = content[locale];
  const { brief: b, profile } = t;
  // newest first, the way a résumé reads
  const jobs = t.chapters.filter((c) => c.company).reverse();
  const contacts = [
    { value: profile.email, href: `mailto:${profile.email}` },
    { value: bare(profile.links.linkedin), href: profile.links.linkedin },
    { value: bare(profile.links.github), href: profile.links.github },
    { value: bare(profile.links.website), href: profile.links.website },
  ];

  return (
    <div className="brief min-h-dvh bg-paper">
      <header className="border-b border-line print:hidden">
        <div className="shell flex h-16 items-center gap-3">
          <a href={LOCALE_PATH[locale]} className="group mr-auto inline-flex min-w-0 items-center gap-2 text-[0.9rem] font-medium hover:text-accent">
            <ArrowRight width={16} height={16} className="shrink-0 rotate-180 transition-transform group-hover:-translate-x-0.5" />
            <span className="truncate">{b.full}</span>
          </a>
          <LanguageLink locale={locale} paths={BRIEF_PATH} labels={t.ui.header} />
          <ThemeToggle labels={t.ui.header} />
          <span className="hidden sm:inline-flex">
            <PrintButton label={b.print} />
          </span>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="shell max-w-[68rem] pt-14 pb-20 outline-none md:pt-20 print:max-w-none print:p-0">
        <p className="eyebrow text-accent print:hidden">{b.kicker}</p>
        <h1 className="mt-4 text-[clamp(2.7rem,7vw,5.2rem)] leading-[0.92] font-semibold tracking-[-0.05em] print:mt-0 print:text-[2.9rem]">
          {profile.name}
        </h1>
        <p className="mt-4 text-[1.15rem] font-medium print:mt-2">
          {b.title} <span className="font-normal text-muted">· {b.stackLine}</span>
        </p>
        <ul aria-label={b.contactLabel} className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[0.8rem] text-ink-2 print:mt-2">
          {contacts.map((c) => (
            <li key={c.href}>
              <a href={c.href} className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent print:no-underline">
                {c.value}
              </a>
            </li>
          ))}
          <li className="text-muted">{profile.location}</li>
        </ul>

        <p className="mt-9 max-w-[70ch] text-[1.12rem] leading-relaxed text-ink-2 print:mt-4 print:max-w-none print:text-[1rem] print:leading-normal">
          {b.summary}
        </p>

        <section aria-labelledby="brief-numbers" className="mt-12 print:mt-4">
          <h2 id="brief-numbers" className="eyebrow text-muted print:hidden">
            {b.highlightsLabel}
          </h2>
          <ul className="mt-4 grid gap-y-7 border-y border-line py-7 sm:grid-cols-3 sm:gap-x-8 print:mt-0 print:grid-cols-3 print:gap-x-6 print:py-3">
            {b.highlights.map((h) => (
              <li key={h.label} className="sm:border-l sm:border-line sm:pl-8 sm:first:border-0 sm:first:pl-0 print:border-l print:pl-6 print:first:border-0 print:first:pl-0">
                <p className="text-[clamp(2rem,3.6vw,2.7rem)] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap print:text-[1.75rem]">
                  {h.value}
                </p>
                <p className="mt-2.5 font-medium print:mt-1">{h.label}</p>
                <p className="mt-0.5 text-[0.88rem] text-muted">{h.note}</p>
                <AttributionBadge attribution={h.attribution} label={t.ui.attribution[h.attribution]} className="mt-2.5 print:hidden" />
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12 print:mt-4 print:grid-cols-12 print:gap-7">
          <section aria-labelledby="brief-experience" className="lg:col-span-8 print:col-span-8">
            <h2 id="brief-experience" className="eyebrow text-accent">
              {b.experienceLabel}
            </h2>
            <div className="mt-4 border-b border-line print:mt-2 print:border-0">
              {jobs.map((job) => (
                <article key={job.id} className="border-t border-line py-6 print:py-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em] print:text-[1.15rem]">
                      {job.company} <span className="text-[1rem] font-normal text-ink-2">· {job.role}</span>
                    </h3>
                    <p className="font-mono text-[0.76rem] text-muted">{job.period}</p>
                  </div>
                  <p className="mt-1.5 text-[0.95rem] text-ink-2 print:mt-0.5">
                    {job.context}
                    {job.scale ? <span className="text-muted"> · {job.scale}</span> : null}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[0.98rem] leading-snug print:mt-1.5 print:space-y-0.5">
                    {(job.points ?? b.mosoPoints).map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {job.figures?.length ? (
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] print:mt-1.5">
                      {job.figures.map((f) => (
                        <span key={f.label}>
                          <span className="font-semibold">{f.value}</span> {f.label}
                        </span>
                      ))}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-10 lg:col-span-4 print:col-span-4 print:space-y-4">
            <section aria-labelledby="brief-skills">
              <h2 id="brief-skills" className="eyebrow text-accent">
                {b.skillsLabel}
              </h2>
              <dl className="mt-4 space-y-3.5 border-t border-line pt-5 text-[0.93rem] print:mt-2 print:space-y-1.5 print:pt-2.5">
                {t.frontier.toolkit.map((g) => (
                  <div key={g.group}>
                    <dt className="font-semibold">{g.group}</dt>
                    <dd className="mt-0.5 leading-snug text-ink-2">{g.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="brief-education">
              <h2 id="brief-education" className="eyebrow text-accent">
                {b.educationLabel}
              </h2>
              <div className="mt-4 border-t border-line pt-5 text-[0.93rem] print:mt-2 print:pt-2.5">
                <p className="font-semibold">{b.education.title}</p>
                <p className="mt-0.5 text-ink-2">{b.education.school}</p>
                <p className="mt-0.5 font-mono text-[0.76rem] text-muted">{b.education.period}</p>
              </div>
            </section>
            <section aria-labelledby="brief-languages">
              <h2 id="brief-languages" className="eyebrow text-accent">
                {b.languagesLabel}
              </h2>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-5 text-[0.93rem] text-ink-2 print:mt-2 print:space-y-0.5 print:pt-2.5">
                {b.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-10 print:hidden">
          <a href={LOCALE_PATH[locale]} className="group">
            <span className="flex items-center gap-3 text-[clamp(1.7rem,3.4vw,2.5rem)] leading-none font-semibold tracking-[-0.04em] group-hover:text-accent">
              {b.full}
              <ArrowRight width={26} height={26} className="shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-3 block max-w-[36ch] text-ink-2">{b.fullNote}</span>
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${profile.email}`} icon={<Mail />}>
              {b.write}
            </ButtonLink>
            <ButtonLink href={profile.cv} download variant="secondary" icon={<ArrowDown />}>
              {t.ui.header.downloadCv}
            </ButtonLink>
          </div>
        </div>

        <p className="mt-4 hidden border-t border-line pt-2 font-mono text-[0.72rem] text-muted print:block">
          {b.printNote}: {bare(profile.url)}
        </p>
      </main>
    </div>
  );
}
