import type { Content } from "@/content";
import type { CaseStudy as Study } from "@/content/types";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Plus } from "@/components/ui/icons";

/**
 * An expandable technical case study. A native <details>, so the content is in
 * the HTML for search engines and works without JavaScript.
 */
export function CaseFile({ study, labels }: { study: Study; labels: Content["ui"] }) {
  return (
    <details className="case-file group border-y border-line">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-5 gap-y-1 py-6 hover:text-accent">
        <span className="eyebrow text-accent">
          {labels.chapter.caseFile} {study.index}
        </span>
        <span className="text-[clamp(1.3rem,2.2vw,1.7rem)] font-semibold tracking-[-0.03em]">{study.title}</span>
        <span className="hidden text-[0.92rem] text-muted sm:inline">{study.kicker}</span>
        <span className="ml-auto flex items-center gap-2 text-[0.85rem] text-muted">
          <span className="group-open:hidden">{labels.chapter.open}</span>
          <span className="hidden group-open:inline">{labels.chapter.close}</span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors group-hover:border-accent">
            <Plus width={16} height={16} className="transition-transform duration-300 group-open:rotate-45" />
          </span>
        </span>
      </summary>
      <div className="pt-4 pb-14">
        <p className="eyebrow mb-10 text-muted">{labels.chapter.caseNote}</p>
        <CaseStudy bare study={study} labels={labels.caseStudy} attribution={labels.attribution} />
      </div>
    </details>
  );
}
