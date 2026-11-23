import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JourneyRail } from "@/components/layout/JourneyRail";
import { JourneyCanvas } from "@/components/journey/JourneyCanvas";
import { CaseFile } from "@/components/film/CaseFile";
import { Chapter, ChapterStory } from "@/components/film/Chapter";
import { Ecosystem } from "@/components/film/Ecosystem";
import { Ending } from "@/components/film/Ending";
import { Frontier } from "@/components/film/Frontier";
import { Opening } from "@/components/film/Opening";
import { PerformanceReel } from "@/components/film/PerformanceReel";
import { Standard } from "@/components/film/Standard";
import { content, type Locale } from "@/content";

export type ChapterLink = { id: string; number: string; title: string; meta: string };

/** One way through the film: opening, chapters 01–05, then the ending. */
function chapterIndex(locale: Locale): ChapterLink[] {
  const t = content[locale];
  return [
    { id: "opening", number: "00", title: t.ui.parts.opening, meta: t.opening.title.join(" ") },
    ...t.chapters.map((c) => ({ id: c.id, number: c.index, title: c.title, meta: c.company ? `${c.company} · ${c.period}` : c.period })),
    { id: "ending", number: "06", title: t.ui.parts.ending, meta: t.ending.title },
  ];
}

export function Home({ locale }: { locale: Locale }) {
  const t = content[locale];
  const index = chapterIndex(locale);
  const caseFile = (id?: string) => {
    const study = t.caseStudies.find((s) => s.id === id);
    return study ? (
      <div className="shell pb-24 lg:pb-32">
        <CaseFile study={study} labels={t.ui} />
      </div>
    ) : null;
  };
  const [foundation, scale, complexity, moso, frontier] = t.chapters;

  return (
    <>
      <JourneyCanvas labels={t.ui.canvas} />
      <SiteHeader locale={locale} profile={t.profile} chapters={index} labels={t.ui.header} />
      <JourneyRail chapters={index} label={t.ui.rail.label} />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Opening opening={t.opening} profile={t.profile} />

        <Chapter chapter={foundation} labels={t.ui}>
          <ChapterStory chapter={foundation} labels={t.ui} />
        </Chapter>

        <Chapter chapter={scale} labels={t.ui}>
          <ChapterStory chapter={scale} labels={t.ui} />
          {caseFile(scale.caseStudy)}
        </Chapter>

        <Chapter chapter={complexity} labels={t.ui}>
          <ChapterStory chapter={complexity} labels={t.ui} />
          {caseFile(complexity.caseStudy)}
        </Chapter>

        <Chapter chapter={moso} labels={t.ui}>
          <ChapterStory chapter={moso} labels={t.ui} />
          <div className="shell space-y-28 pb-28 lg:space-y-36 lg:pb-36">
            <Ecosystem data={t.moso.ecosystem} labels={t.ui.ecosystem} />
            <PerformanceReel data={t.moso.performance} labels={t.ui.performance} />
            <Standard data={t.moso.standard} attribution={t.ui.attribution} />
          </div>
          {caseFile(moso.caseStudy)}
        </Chapter>

        <Chapter chapter={frontier} labels={t.ui}>
          <ChapterStory chapter={frontier} labels={t.ui} />
          <Frontier data={t.frontier} />
        </Chapter>

        <Ending ending={t.ending} profile={t.profile} labels={t.ui.ending} parts={t.ui.parts} />
      </main>
      <SiteFooter profile={t.profile} labels={t.ui.footer} />
    </>
  );
}
