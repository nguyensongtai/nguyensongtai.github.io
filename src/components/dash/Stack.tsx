import type { Content } from "@/content";

/** The toolkit as a plain table: a group per row, no skill bars. */
export function Stack({ data }: { data: Content["frontier"] }) {
  return (
    <dl className="panel">
      {data.toolkit.map((g) => (
        <div key={g.group} className="grid gap-x-6 gap-y-2 border-b border-line px-5 py-3.5 last:border-0 sm:grid-cols-[11rem_1fr] sm:items-baseline">
          <dt className="eyebrow text-muted">{g.group}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {g.items.map((item) => (
              <span key={item} className="rounded-md border border-line bg-paper px-2.5 py-1 text-[0.86rem] text-ink-2">
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
