import type { Content } from "@/content";
import live from "@/content/live-perf.json";
import { ArrowUpRight } from "@/components/ui/icons";
import { PanelHead } from "./Section";

type Reading = { at: string; lcp: number; score: number };
type LivePage = {
  id: string;
  site: string;
  url: string;
  lcp: number;
  cls: number;
  score: number;
  runs: number;
  measuredAt: string;
  history: Reading[];
};
type Rating = "good" | "mid" | "poor";

/** Google's Core Web Vitals thresholds for LCP, in seconds. */
const rate = (lcp: number): Rating => (lcp <= 2.5 ? "good" : lcp <= 4 ? "mid" : "poor");

/** State is never colour alone: each rating has its own shape, and the label sits beside it. */
function RatingIcon({ rating }: { rating: Rating }) {
  const common = { width: 14, height: 14, viewBox: "0 0 16 16", "aria-hidden": true, className: "shrink-0" } as const;
  if (rating === "good")
    return (
      <svg {...common}>
        <circle cx="8" cy="8" r="7" fill="var(--good)" />
        <path d="M4.8 8.2l2.2 2.2 4.2-4.6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (rating === "mid")
    return (
      <svg {...common}>
        <path d="M8 1.5l7 12.5H1z" fill="var(--warn)" />
        <path d="M8 6v4M8 11.6v.4" stroke="#0b0b0b" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="1.5" y="1.5" width="13" height="13" rx="3" fill="var(--crit)" />
      <path d="M5.4 5.4l5.2 5.2M10.6 5.4l-5.2 5.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** LCP across the stored readings; only drawn once there are enough to show a direction. */
function Trend({ history, label }: { history: Reading[]; label: string }) {
  if (history.length < 3) return null;
  const max = Math.max(...history.map((h) => h.lcp), 4);
  const x = (i: number) => (i / (history.length - 1)) * 92 + 4;
  const y = (v: number) => 21 - (v / max) * 18;
  const last = history[history.length - 1];
  return (
    <svg role="img" aria-label={label} viewBox="0 0 100 24" className="h-6 w-24">
      <polyline
        points={history.map((h, i) => `${x(i)},${y(h.lcp)}`).join(" ")}
        fill="none"
        stroke="var(--dim)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={x(history.length - 1)} cy={y(last.lcp)} r="3.5" fill="var(--accent)" stroke="var(--paper-2)" strokeWidth="2" />
    </svg>
  );
}

/**
 * The current state of the live pages, re-measured every week by
 * .github/workflows/measure.yml. Nothing here is curated: the table shows
 * whatever the last run found.
 */
export function LiveCheck({ data, locale, historyUrl }: { data: Content["moso"]["live"]; locale: string; historyUrl: string }) {
  const pages = live.pages as LivePage[];
  if (!pages.length) return null;
  const day = (iso: string) =>
    new Date(iso).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });
  const runs = Math.max(...pages.map((p) => p.runs));
  const cols = "sm:grid sm:grid-cols-[minmax(0,1fr)_13.5rem_3rem_3.25rem_minmax(7.5rem,auto)] sm:items-center sm:gap-x-5";

  return (
    <div className="panel">
      <PanelHead title={data.label}>
        <p className="font-mono text-[0.68rem] text-muted">
          {data.measured}: <span className="text-ink-2">{day(live.measuredAt)}</span>
        </p>
      </PanelHead>
      <div className="border-b border-line px-5 py-4">
        <p className="text-[1.15rem] font-semibold tracking-[-0.02em]">{data.title}</p>
        <p className="mt-1.5 max-w-[78ch] text-[0.95rem] leading-relaxed text-ink-2">{data.intro}</p>
      </div>

      <div className="px-5 pt-1 pb-2">
        <div aria-hidden className={`hidden border-b border-line py-2 font-mono text-[0.66rem] tracking-wide text-muted uppercase ${cols}`}>
          <span />
          <span>{data.lcp}</span>
          <span className="text-right">{data.cls}</span>
          <span className="text-right">{data.score}</span>
          <span />
        </div>
        <ul>
          {pages.map((p) => {
            const rating = rate(p.lcp);
            return (
              <li key={p.id} className={`border-b border-line/70 py-3.5 last:border-0 ${cols}`}>
                <div className="min-w-0">
                  <p>
                    <span className="font-medium">{p.site}</span>
                    <span className="text-muted"> · {data.pages[p.id] ?? p.id}</span>
                  </p>
                  {day(p.measuredAt) !== day(live.measuredAt) ? (
                    <p className="mt-0.5 font-mono text-[0.64rem] text-muted">{day(p.measuredAt)}</p>
                  ) : null}
                </div>
                <dl className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 tabular-nums sm:contents">
                  <div className="flex items-center gap-2">
                    <dt className="font-mono text-[0.66rem] text-muted uppercase sm:sr-only">{data.lcp}</dt>
                    <dd className="flex items-center gap-2">
                      <span className="text-[1.05rem] font-semibold">{p.lcp.toFixed(1)}s</span>
                      <RatingIcon rating={rating} />
                      <span className="text-[0.82rem] whitespace-nowrap text-ink-2">{data.rating[rating]}</span>
                    </dd>
                  </div>
                  <div className="flex items-center gap-2 sm:block sm:text-right">
                    <dt className="font-mono text-[0.66rem] text-muted uppercase sm:sr-only">{data.cls}</dt>
                    <dd>{p.cls < 0.005 ? "0" : p.cls.toFixed(2)}</dd>
                  </div>
                  <div className="flex items-center gap-2 sm:block sm:text-right">
                    <dt className="font-mono text-[0.66rem] text-muted uppercase sm:sr-only">{data.score}</dt>
                    <dd>{p.score}</dd>
                  </div>
                </dl>
                <div className="mt-2 flex items-center justify-between gap-3 sm:mt-0 sm:justify-end">
                  <Trend history={p.history} label={data.trend} />
                  <a
                    href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(p.url)}&form_factor=mobile`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={data.verifyHint}
                    className="inline-flex items-center gap-1 text-[0.8rem] whitespace-nowrap text-ink-2 underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {data.verify}
                    <ArrowUpRight width={12} height={12} />
                    <span className="sr-only">
                      : {p.site} {data.pages[p.id]} ({data.verifyHint})
                    </span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid gap-x-10 gap-y-3 border-t border-line px-5 py-4 text-[0.84rem] text-muted lg:grid-cols-2">
        <p className="font-mono text-[0.7rem] leading-relaxed">
          {live.tool} · {data.method.replace("{runs}", String(runs))} · {data.environments[live.environment] ?? live.environment} ·{" "}
          <a href={historyUrl} target="_blank" rel="noopener noreferrer" className="text-ink-2 underline underline-offset-4 hover:text-accent">
            {data.history}
          </a>
        </p>
        <p className="leading-relaxed">{data.caveat}</p>
      </div>
    </div>
  );
}
