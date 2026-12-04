#!/usr/bin/env node
/**
 * Re-measures the live MOSO pages with Lighthouse (mobile) and writes the result
 * to src/content/live-perf.json, which the site renders as "Live check".
 *
 * Run by .github/workflows/measure.yml every week; `node scripts/measure-live.mjs`
 * runs it by hand. A page that fails to measure keeps its previous reading.
 */
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LIGHTHOUSE = "lighthouse@12.8.2";
const RUNS = 3;
const HISTORY = 26; // half a year of weekly readings
const OUT = new URL("../src/content/live-perf.json", import.meta.url);

/** `discover` picks the first matching link on another page, for URLs that change. */
const TARGETS = [
  { id: "video-home", site: "video.moso.vn", url: "https://video.moso.vn/" },
  { id: "video-watch", site: "video.moso.vn", discover: { from: "https://video.moso.vn/", href: /href="(\/watch\/[^"?#]+)"/ } },
  { id: "video-shorts", site: "video.moso.vn", url: "https://video.moso.vn/shorts" },
  { id: "web-home", site: "moso.vn", url: "https://moso.vn/" },
  { id: "web-search", site: "moso.vn", url: "https://moso.vn/mua-ban-nha-dat" },
];

const UA = "Mozilla/5.0 (Linux; Android 11; moto g power) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";

async function resolveUrl(target) {
  if (target.url) return target.url;
  const res = await fetch(target.discover.from, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`${target.discover.from} answered ${res.status}`);
  const match = (await res.text()).match(target.discover.href);
  if (!match) throw new Error(`no link matching ${target.discover.href} on ${target.discover.from}`);
  return new URL(match[1], target.discover.from).href;
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    child.stderr.on("data", (d) => (err += d));
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve() : reject(new Error(err.trim().split("\n").slice(-3).join(" | ") || `exit ${code}`))));
  });
}

async function lighthouse(url, dir, n) {
  const out = join(dir, `run-${n}.json`);
  await run("npx", [
    "--yes",
    LIGHTHOUSE,
    url,
    "--only-categories=performance",
    "--output=json",
    `--output-path=${out}`,
    "--quiet",
    "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
  ]);
  const report = JSON.parse(await readFile(out, "utf8"));
  if (report.runtimeError) throw new Error(report.runtimeError.message);
  const audit = (id) => report.audits[id]?.numericValue;
  const lcp = audit("largest-contentful-paint");
  if (typeof lcp !== "number") throw new Error("no LCP in the report");
  return {
    lcp: Math.round(lcp / 10) / 100, // seconds
    cls: Math.round((audit("cumulative-layout-shift") ?? 0) * 1000) / 1000,
    tbt: Math.round(audit("total-blocking-time") ?? 0), // ms
    score: Math.round((report.categories.performance.score ?? 0) * 100),
    version: report.lighthouseVersion,
  };
}

/** The run with the median LCP, so one slow or lucky run does not decide the reading. */
const median = (runs) => [...runs].sort((a, b) => a.lcp - b.lcp)[Math.floor(runs.length / 2)];

const previous = await readFile(OUT, "utf8").then(JSON.parse, () => ({ pages: [] }));
const now = new Date().toISOString();
const dir = await mkdtemp(join(tmpdir(), "live-perf-"));
const pages = [];
let measured = 0;
let version;

for (const target of TARGETS) {
  const old = previous.pages.find((p) => p.id === target.id);
  try {
    const url = await resolveUrl(target);
    const runs = [];
    for (let n = 0; n < RUNS; n++) {
      try {
        runs.push(await lighthouse(url, dir, n));
      } catch (e) {
        console.warn(`  ${target.id} run ${n + 1} failed: ${e.message}`);
      }
    }
    if (!runs.length) throw new Error("every run failed");
    const { version: v, ...reading } = median(runs);
    version = v;
    const day = now.slice(0, 10);
    const history = [...(old?.history ?? []).filter((h) => h.at !== day), { at: day, lcp: reading.lcp, score: reading.score }].slice(-HISTORY);
    pages.push({ id: target.id, site: target.site, url, ...reading, runs: runs.length, measuredAt: now, history });
    measured++;
    console.log(`${target.id}: LCP ${reading.lcp}s · CLS ${reading.cls} · score ${reading.score} (${runs.length} runs)`);
  } catch (e) {
    console.warn(`${target.id}: not measured (${e.message})${old ? ", keeping the previous reading" : ""}`);
    if (old) pages.push(old);
  }
}

await rm(dir, { recursive: true, force: true });
if (!measured) {
  console.error("Nothing could be measured; live-perf.json left untouched.");
  process.exit(1);
}

const result = {
  tool: `Lighthouse ${version}`,
  environment: process.env.GITHUB_ACTIONS ? "github-actions" : "local",
  measuredAt: now,
  pages,
};
await writeFile(OUT, JSON.stringify(result, null, 2) + "\n");
console.log(`Wrote ${measured}/${TARGETS.length} pages to src/content/live-perf.json`);
