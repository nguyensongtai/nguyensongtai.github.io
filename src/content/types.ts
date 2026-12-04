/** Who a number belongs to — lets the page separate personal work from team outcomes. */
export type Attribution = "personal" | "outcome" | "team";

export interface Metric {
  value: string;
  label: string;
  context: string;
  attribution: Attribution;
}

export interface Decision {
  title: string;
  body: string;
}

export interface DetailGroup {
  title: string;
  items: string[];
}

export type PreviewKind = "moso" | "salon" | "okxe";

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  kicker: string;
  company: string;
  role: string;
  period: string;
  url?: string;
  stack: string[];
  summary: string;
  challenge: string;
  decisions: Decision[];
  owned: string[];
  teamContext: string[];
  metrics: Metric[];
  details: DetailGroup[];
  preview: PreviewKind;
  /** Drop an approved product screenshot here to show it instead of the interactive recreation. */
  image?: { src: string; alt: string; width: number; height: number };
}

/** A large number set inside a chapter, with who it belongs to. */
export interface Figure {
  value: string;
  label: string;
  attribution: Attribution;
}

/** One stretch of the career: a company (or, for the last one, a direction). */
export interface Chapter {
  id: string;
  index: string;
  title: string;
  period: string;
  company?: string;
  role?: string;
  /** What the company or product is, from the CV. */
  context?: string;
  /** First and last month, "YYYY-MM"; no end means it is the current job. */
  span?: [start: string, end?: string];
  lead: string;
  points?: string[];
  stack?: string[];
  /** Product or company scale. Always shown as a team outcome. */
  scale?: string;
  figures?: Figure[];
  caseStudy?: string;
}

/** How much of a part of MOSO was mine, as the CV states it. */
export type RoleLevel = "lead" | "core" | "contrib";

export interface SystemNode {
  id: string;
  tier: "product" | "service" | "platform";
  name: string;
  kind: string;
  level: RoleLevel;
  role: string;
  points: string[];
  stack: string[];
}

export interface PerfRow {
  site: string;
  page: string;
  before: number;
  after: number;
  source: string;
}

export interface PerfGroup {
  metric: string;
  unit: "s" | "KB" | "";
  max: number;
  /** Google's "good" threshold, drawn on the axis. */
  good?: number;
  goodLabel?: string;
  rows: PerfRow[];
}
