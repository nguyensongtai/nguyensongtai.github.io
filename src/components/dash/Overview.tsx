import { BRIEF_PATH, type Content, type Locale } from "@/content";
import { AttributionBadge } from "@/components/ui/AttributionBadge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowDown, ArrowRight } from "@/components/ui/icons";
import { LocalTime } from "./LocalTime";

/**
 * The first screen: who this is, then the headline numbers as stat tiles. No
 * animation here, so the name (the LCP element) paints with the first frame.
 */
export function Overview({ locale, t }: { locale: Locale; t: Content }) {
  const { overview: o, profile } = t;
  const facts = [
    { label: o.facts.status, value: profile.availability },
    { label: o.facts.location, value: profile.location },
    { label: o.facts.localTime, value: <LocalTime timezone={profile.timezone} /> },
    { label: o.facts.focus, value: profile.disciplines.join(" · ") },
  ];
  return (
    <section id="overview" aria-labelledby="overview-title" className="pt-8 lg:pt-14">
      <p className="eyebrow text-muted">
        {profile.role} · {profile.disciplines.join(" · ")}
      </p>
      <h1 id="overview-title" className="mt-4 text-[clamp(2.5rem,6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
        {profile.name}
      </h1>
      <p className="mt-5 max-w-[30ch] text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.3] tracking-[-0.02em] text-ink">{o.tagline}</p>
      <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-relaxed text-ink-2">{o.intro}</p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <ButtonLink href="#systems" icon={<ArrowDown />}>
          {o.primary}
        </ButtonLink>
        <ButtonLink href={BRIEF_PATH[locale]} variant="secondary" icon={<ArrowRight />}>
          {t.ui.header.brief}
        </ButtonLink>
      </div>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {o.tiles.map((tile) => (
          <li key={tile.label} className="panel flex flex-col p-5">
            <p className="text-[clamp(1.7rem,2.6vw,2.1rem)] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap">{tile.value}</p>
            <p className="mt-3 font-medium">{tile.label}</p>
            <p className="mt-1 text-[0.86rem] leading-snug text-muted">{tile.note}</p>
            {tile.attribution ? (
              <AttributionBadge attribution={tile.attribution} label={t.ui.attribution[tile.attribution]} className="mt-auto pt-4" />
            ) : null}
          </li>
        ))}
      </ul>

      <dl className="panel mt-3 grid grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={
              "px-5 py-4 " + (i % 2 ? "border-l border-line " : "") + (i > 1 ? "border-t border-line lg:border-t-0 " : "") + (i === 2 ? "lg:border-l" : "")
            }
          >
            <dt className="eyebrow text-muted">{f.label}</dt>
            <dd className="mt-1.5 text-[0.95rem] font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
