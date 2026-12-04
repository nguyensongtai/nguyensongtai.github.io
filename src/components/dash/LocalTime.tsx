"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
const now = () => format.format(new Date());

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

/** The time in Ho Chi Minh City right now; the static HTML shows only the UTC offset. */
export function LocalTime({ timezone }: { timezone: string }) {
  const time = useSyncExternalStore(subscribe, now, () => "");
  return (
    <>
      {time ? <span className="tabular-nums">{time} · </span> : null}
      {timezone}
    </>
  );
}
