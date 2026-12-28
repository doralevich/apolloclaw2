"use client";

import { useSyncExternalStore } from "react";

// The time someone just booked, on /call-booked/thanks. /book leaves it in this tab's session storage
// (components/BookingCalendar.tsx) rather than in the address, so no analytics tag sees it. Without one
// (the page opened directly, storage off) it shows nothing.
export const BOOKED_AT_KEY = "ac-booked-at";

function read(): string | null {
  try {
    return sessionStorage.getItem(BOOKED_AT_KEY);
  } catch {
    return null;
  }
}

export default function BookedTime() {
  const start = useSyncExternalStore(() => () => {}, read, () => null);
  const when = start ? new Date(start) : null;
  if (!when || Number.isNaN(when.getTime())) return null;

  return (
    <time
      dateTime={when.toISOString()}
      className="font-heading mb-3 block text-[clamp(1.125rem,2vw,1.5rem)] font-bold leading-snug text-white"
    >
      {when.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      {" at "}
      <span className="whitespace-nowrap">
        {when.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" })}
      </span>
    </time>
  );
}
