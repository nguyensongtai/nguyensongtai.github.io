import Image from "next/image";
import { BRIEF_PATH, type Content, type Locale } from "@/content";
import { CopyEmail } from "@/components/sections/CopyEmail";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "@/components/ui/icons";

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function Contact({ locale, t }: { locale: Locale; t: Content }) {
  const { contact: c, profile } = t;
  const l = t.ui.contact;
  const links = [
    { label: l.email, value: profile.email, href: `mailto:${profile.email}` },
    { label: l.linkedin, value: bare(profile.links.linkedin), href: profile.links.linkedin },
    { label: l.github, value: bare(profile.links.github), href: profile.links.github },
    { label: l.website, value: bare(profile.links.website), href: profile.links.website },
  ];
  return (
    <div className="panel grid lg:grid-cols-12">
      <div className="flex gap-5 p-5 lg:col-span-7 lg:p-7">
        <Image
          src="/images/portrait.jpg"
          alt={l.portrait}
          width={572}
          height={900}
          sizes="112px"
          className="hidden aspect-[4/5] w-28 shrink-0 self-start rounded-lg object-cover object-[50%_22%] sm:block"
        />
        <div>
          <p className="text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.1] font-semibold tracking-[-0.035em]">{c.title}</p>
          <p className="mt-3 max-w-[40ch] text-[1.05rem] leading-relaxed text-ink-2">{c.cta}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <ButtonLink href={`mailto:${profile.email}`} icon={<Mail />}>
              {c.write}
            </ButtonLink>
            <CopyEmail email={profile.email} label={l.copy} done={l.copied} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <ButtonLink href={profile.cv} download variant="secondary" icon={<ArrowDown />}>
              {t.ui.header.downloadCv}
            </ButtonLink>
            <ButtonLink href={BRIEF_PATH[locale]} variant="secondary" icon={<ArrowRight />}>
              {t.ui.header.brief}
            </ButtonLink>
          </div>
        </div>
      </div>
      <dl className="border-t border-line lg:col-span-5 lg:border-t-0 lg:border-l">
        {links.map((link) => (
          <div key={link.label} className="border-b border-line px-5 py-3.5 last:border-0">
            <dt className="eyebrow text-muted">{link.label}</dt>
            <dd className="mt-1">
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="group inline-flex items-center gap-1.5 font-medium break-all hover:text-accent"
              >
                {link.value}
                <ArrowUpRight width={14} height={14} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
