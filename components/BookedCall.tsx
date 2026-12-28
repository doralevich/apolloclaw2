"use client";

import { useSyncExternalStore } from "react";
import { CalendarPlus, Video } from "lucide-react";
import { RED } from "@/components/home/ui";
import { callFile, parseBookedCall } from "@/lib/booked-call";

// The call someone just booked, on /call-booked/thanks: when it is, a file for their calendar, and the
// meeting link. /book leaves it in this tab's session storage (components/BookingCalendar.tsx) rather than
// in the address, so no analytics tag sees it. Without one (the page opened directly, storage off) both
// parts show nothing, and the confirmation email covers it.
export const BOOKED_CALL_KEY = "ac-booked-call";

function read(): string | null {
  try {
    return sessionStorage.getItem(BOOKED_CALL_KEY);
  } catch {
    return null;
  }
}

function useBookedCall() {
  return parseBookedCall(useSyncExternalStore(() => () => {}, read, () => null));
}

export function BookedTime() {
  const call = useBookedCall();
  if (!call) return null;
  return (
    <time
      dateTime={call.start.toISOString()}
      className="font-heading mb-3 block text-[clamp(1.125rem,2vw,1.5rem)] font-bold leading-snug text-white"
    >
      {call.start.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      {" at "}
      <span className="whitespace-nowrap">
        {call.start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" })}
      </span>
    </time>
  );
}

const BUTTON =
  "inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[8px] border px-6 py-3.5 text-[15px] font-bold text-white sm:w-auto";

// Both are buttons, not links: a meeting link can carry its passcode, and analytics records the address of
// outside links people click.
export function BookedCallActions() {
  const call = useBookedCall();
  if (!call) return null;
  const { link } = call;

  function download() {
    const url = URL.createObjectURL(new Blob([callFile(call!)], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "apollo-claw-call.ics";
    a.click();
    // Safari reads the file after the click returns.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  return (
    <div className="mx-auto mt-8 flex max-w-xs flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
      <button
        type="button"
        onClick={download}
        className={`${BUTTON} transition-opacity hover:opacity-90`}
        style={{ background: RED, borderColor: RED }}
      >
        <CalendarPlus size={19} aria-hidden />
        Add to Calendar
      </button>
      {link && (
        <button
          type="button"
          onClick={() => window.open(link, "_blank", "noopener,noreferrer")}
          className={`${BUTTON} border-white/40 transition-colors hover:bg-white/10`}
        >
          <Video size={19} aria-hidden />
          {/(^|\.)zoom\.us$/.test(new URL(link).hostname) ? "Join on Zoom" : "Join Online"}
        </button>
      )}
    </div>
  );
}
