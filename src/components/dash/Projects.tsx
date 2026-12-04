import type { Content } from "@/content";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Plus } from "@/components/ui/icons";

/**
 * Each project is a native <details>, so the full case study is in the HTML for
 * search engines and opens without JavaScript.
 */
export function Projects({ t }: { t: Content }) {
  const l = t.ui.projects;
  return (
    <>
      {t.caseStudies.map((study) => (
        <details key={study.id} className="case-file panel group">
          <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-5 gap-y-1 px-5 py-4">
            <span className="text-[1.2rem] font-semibold tracking-[-0.025em] group-hover:text-accent">{study.title}</span>
            <span className="text-[0.9rem] text-muted">{study.kicker}</span>
            <span className="hidden font-mono text-[0.72rem] text-muted md:inline">{study.period}</span>
            <span className="ml-auto flex items-center gap-2.5 text-[0.85rem] text-ink-2">
              <span className="group-open:hidden">{l.open}</span>
              <span className="hidden group-open:inline">{l.close}</span>
              <span className="grid h-8 w-8 place-items-center rounded-md border border-line transition-colors group-hover:border-accent">
                <Plus width={15} height={15} className="transition-transform duration-300 group-open:rotate-45" />
              </span>
            </span>
          </summary>
          <div className="border-t border-line p-5 pb-8 lg:p-7 lg:pb-10">
            <CaseStudy study={study} labels={t.ui.caseStudy} attribution={t.ui.attribution} />
          </div>
        </details>
      ))}
    </>
  );
}
