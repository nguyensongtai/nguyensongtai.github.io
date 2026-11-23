import Image from "next/image";
import type { Content } from "@/content";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { CopyEmail } from "@/components/sections/CopyEmail";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowDown, ArrowUpRight, Mail } from "@/components/ui/icons";

/** The last shot over the sunrise, then the end credits: who, and how to reach me. */
export function Ending({
  ending,
  profile,
  labels,
  parts,
}: {
  ending: Content["ending"];
  profile: Content["profile"];
  labels: Content["ui"]["ending"];
  parts: Content["ui"]["parts"];
}) {
  const credits = [
    { label: labels.email, value: profile.email, href: `mailto:${profile.email}` },
    { label: labels.linkedin, value: "linkedin.com/in/tainguyen99", href: profile.links.linkedin },
    { label: labels.github, value: "github.com/nguyensongtai", href: profile.links.github },
    { label: labels.website, value: "nguyensongtai.github.io", href: profile.links.website },
  ];
  return (
    <section id="ending" aria-labelledby="ending-title" className="relative">
      <div className="relative flex min-h-[100svh] flex-col justify-end pt-28 pb-14 md:pb-20">
        <div aria-hidden className="scrim-card pointer-events-none absolute inset-0" />
        <div className="shell relative">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink-2">
              <span className="text-accent">{parts.ending}</span>
              <span aria-hidden className="h-px w-8 bg-line" />
              {ending.title}
            </p>
          </Reveal>
          <h2
            id="ending-title"
            aria-label={ending.headline.join(" ")}
            className="mt-5 max-w-[18ch] text-[clamp(2.6rem,6.6vw,6.2rem)] leading-[0.95] font-semibold tracking-[-0.05em]"
          >
            <RevealWords text={ending.headline[0]} />{" "}
            <span aria-hidden className="font-serif font-normal tracking-[-0.02em] text-accent italic">
              <RevealWords text={ending.headline[1]} />
            </span>
          </h2>
        </div>
      </div>

      <div className="relative border-t border-line bg-paper">
        <div className="shell grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-4">
            <figure>
              <Image
                src="/images/portrait.jpg"
                alt={labels.portrait}
                width={572}
                height={900}
                sizes="(min-width: 1024px) 320px, 60vw"
                className="aspect-[4/5] w-full max-w-[320px] rounded-[6px] object-cover object-[50%_22%] grayscale-[0.35]"
              />
              <figcaption className="mt-3 font-mono text-[0.7rem] text-muted">{labels.caption}</figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-muted">{ending.credits}</p>
              <p className="mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-none font-semibold tracking-[-0.045em]">{profile.name}</p>
              <p className="mt-3 text-[1.1rem] text-ink-2">
                {profile.role} <span className="text-accent">|</span> {profile.disciplines.join(" | ")}
              </p>
            </Reveal>

            <Reveal>
              <dl className="mt-10 border-t border-line">
                {credits.map((c) => (
                  <div key={c.label} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4">
                    <dt className="eyebrow w-28 shrink-0 text-muted">{c.label}</dt>
                    <dd className="min-w-0 flex-1">
                      <a
                        href={c.href}
                        target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={c.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="group inline-flex items-center gap-1.5 text-[1.05rem] font-medium break-all hover:text-accent"
                      >
                        {c.value}
                        <ArrowUpRight width={15} height={15} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12">
              <p className="max-w-[30ch] font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.25] italic">{ending.cta}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={`mailto:${profile.email}`} icon={<Mail />}>
                  {ending.write}
                </ButtonLink>
                <CopyEmail email={profile.email} label={labels.copy} done={labels.copied} />
                <ButtonLink href={profile.cv} download variant="secondary" icon={<ArrowDown />}>
                  {labels.downloadCv}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
