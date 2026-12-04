import { Contact } from "@/components/dash/Contact";
import { Experience } from "@/components/dash/Experience";
import { LiveCheck } from "@/components/dash/LiveCheck";
import { Overview } from "@/components/dash/Overview";
import { Performance } from "@/components/dash/Performance";
import { Projects } from "@/components/dash/Projects";
import { Roadmap } from "@/components/dash/Roadmap";
import { Section } from "@/components/dash/Section";
import { Sidebar } from "@/components/dash/Sidebar";
import { Stack } from "@/components/dash/Stack";
import { Standard } from "@/components/dash/Standard";
import { Systems } from "@/components/dash/Systems";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { content, type Locale } from "@/content";

export type SectionLink = { id: string; label: string };

const SECTIONS = ["overview", "experience", "systems", "performance", "projects", "stack", "roadmap", "contact"] as const;

/** The whole portfolio as one dashboard: a sidebar of sections, and panels in each. */
export function Home({ locale }: { locale: Locale }) {
  const t = content[locale];
  const nav = t.ui.nav;
  const sections: SectionLink[] = SECTIONS.map((id) => ({ id, label: nav[id] }));
  const no = (id: (typeof SECTIONS)[number]) => String(SECTIONS.indexOf(id) + 1).padStart(2, "0");
  const moso = t.chapters.find((c) => c.id === "job-moso");
  const next = t.chapters.find((c) => c.id === "next");

  return (
    <>
      <Sidebar locale={locale} profile={t.profile} sections={sections} labels={t.ui} />
      <div className="lg:pl-64">
        <main id="main" tabIndex={-1} className="mx-auto max-w-[80rem] px-5 pb-24 outline-none sm:px-8 lg:px-10">
          <Overview locale={locale} t={t} />

          <Section id="experience" index={no("experience")} title={nav.experience} note={t.ui.experience.note}>
            <Experience t={t} />
          </Section>

          <Section id="systems" index={no("systems")} title={nav.systems} note={t.ui.systems.note}>
            <Systems data={t.moso.ecosystem} labels={t.ui.systems} scale={moso?.scale} scaleNote={t.ui.experience.scaleNote} />
            <Standard data={t.moso.standard} attribution={t.ui.attribution} />
          </Section>

          <Section id="performance" index={no("performance")} title={nav.performance} note={t.moso.performance.intro}>
            <Performance data={t.moso.performance} labels={t.ui.performance} />
            <LiveCheck
              data={t.moso.live}
              locale={t.ui.footer.dateLocale}
              historyUrl={`${t.profile.links.source}/commits/master/src/content/live-perf.json`}
            />
          </Section>

          <Section id="projects" index={no("projects")} title={nav.projects} note={t.ui.projects.note}>
            <Projects t={t} />
          </Section>

          <Section id="stack" index={no("stack")} title={nav.stack} note={t.frontier.toolkitNote}>
            <Stack data={t.frontier} />
          </Section>

          <Section id="roadmap" index={no("roadmap")} title={nav.roadmap} note={next?.lead}>
            <Roadmap data={t.frontier} />
          </Section>

          <Section id="contact" index={no("contact")} title={nav.contact}>
            <Contact locale={locale} t={t} />
          </Section>
        </main>
        <SiteFooter profile={t.profile} labels={t.ui.footer} />
      </div>
    </>
  );
}
