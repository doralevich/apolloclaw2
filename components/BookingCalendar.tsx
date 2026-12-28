"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKED_CALL_KEY } from "@/components/BookedCall";
import { CAL_EVENT, CAL_EVENT_URL } from "@/config/scheduling";

// The cal.com calendar, on our own page (/book).
//
// cal.com's embed script tells this page when someone books. Its "Redirect on booking" setting would do the
// same job but needs the paid Teams plan (seen in David's account, Dec 28 2026). A booking then goes through
// /call-booked exactly as that redirect would: the booking id is hashed there, before any analytics tag can
// see it, and the thank-you page counts the call once. A rescheduled call is a different event
// (rescheduleBookingSuccessfulV2) and is deliberately not listened for.
//
// Nothing about the booker is read here except the booking id, the time they picked and the meeting link.
// They stay in this tab, for the confirmation page to show (components/BookedCall.tsx).

const EMBED_JS = "https://app.cal.com/embed/embed.js";
const NAMESPACE = "discovery";

type CalFn = ((...args: unknown[]) => void) & {
  q?: unknown[][];
  ns?: Record<string, CalFn>;
  loaded?: boolean;
};
type CalWindow = Window & { Cal?: CalFn };
type BookedEvent = { detail?: { data?: { uid?: string; startTime?: string; endTime?: string; videoCallUrl?: string } } };

// cal.com's loader, unminified: calls are queued until the script arrives.
function loadCal(onError: () => void): CalFn {
  const w = window as CalWindow;
  if (!w.Cal) {
    const cal: CalFn = (...args) => {
      const [action, ns] = args;
      if (action === "init" && typeof ns === "string") {
        const api: CalFn = (...a) => void api.q!.push(a);
        api.q = [];
        cal.ns![ns] = cal.ns![ns] ?? api;
        cal.ns![ns].q!.push(args);
        cal.q!.push(["initNamespace", ns]);
        return;
      }
      cal.q!.push(args);
    };
    cal.ns = {};
    cal.q = [];
    cal.loaded = true;
    w.Cal = cal;
    const script = document.createElement("script");
    script.src = EMBED_JS;
    script.async = true;
    script.onerror = () => {
      // Lets a later visit to the page try again.
      delete w.Cal;
      script.remove();
      onError();
    };
    document.head.appendChild(script);
  }
  return w.Cal;
}

export default function BookingCalendar() {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Its own mount point per run, so leaving and coming back never stacks two calendars.
    const mount = document.createElement("div");
    mount.style.minHeight = "inherit";
    el.appendChild(mount);

    let left = false;
    const onReady = () => setState("ready");
    const onFailed = () => setState("failed");
    const onBooked = (e: BookedEvent) => {
      if (left) return;
      left = true;
      const to = new URL("/call-booked", window.location.origin);
      to.searchParams.set("from", "cal");
      const { uid, startTime, endTime, videoCallUrl } = e.detail?.data ?? {};
      if (uid) to.searchParams.set("uid", uid);
      try {
        sessionStorage.setItem(BOOKED_CALL_KEY, JSON.stringify({ uid, startTime, endTime, videoCallUrl }));
      } catch {}
      window.location.assign(to);
    };

    const Cal = loadCal(onFailed);
    Cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    const cal = Cal.ns![NAMESPACE];
    cal("on", { action: "linkReady", callback: onReady });
    cal("on", { action: "linkFailed", callback: onFailed });
    cal("on", { action: "bookingSuccessfulV2", callback: onBooked });
    cal("inline", { elementOrSelector: mount, calLink: CAL_EVENT, config: { layout: "month_view", theme: "light" } });
    cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#E12E30" }, dark: { "cal-brand": "#E12E30" } } });

    return () => {
      left = true;
      cal("off", { action: "linkReady", callback: onReady });
      cal("off", { action: "linkFailed", callback: onFailed });
      cal("off", { action: "bookingSuccessfulV2", callback: onBooked });
      mount.remove();
    };
  }, []);

  return (
    <div>
      <div className="relative" style={{ minHeight: state === "failed" ? 0 : 560 }}>
        {state === "loading" && (
          <p className="font-body absolute inset-x-0 top-24 text-center text-[17px]" style={{ color: "#000000" }} role="status">
            Loading the calendar…
          </p>
        )}
        <div ref={box} style={{ minHeight: "inherit", display: state === "failed" ? "none" : undefined }} />
      </div>
      <p className="font-body mt-6 text-center text-[15px]" style={{ color: "#000000" }}>
        {state === "failed" ? "The calendar did not load here. " : "Calendar not showing? "}
        <a href={CAL_EVENT_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
          Open it on cal.com
        </a>{" "}
        or call <a href="tel:+15168149976" className="font-semibold underline underline-offset-4">516-814-9976</a>.
      </p>
    </div>
  );
}
