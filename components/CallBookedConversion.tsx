"use client";

import { useEffect } from "react";

// Counts a booked call for ChatGPT Ads, once, on /call-booked/thanks. The pixel itself is loaded by
// lib/openai-pixel.ts and the consent choice is stored by components/CookieConsent.tsx.
//
// It checks until it can send, because two things may arrive late: the pixel script, and the visitor's
// Accept. The pixel drops anything measured before Accept instead of replaying it, so sending early
// would lose the booking.
export default function CallBookedConversion() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const ref = url.searchParams.get("ref");
    if (!ref) return;

    const timer = window.setInterval(() => {
      const { oaiq } = window as unknown as { oaiq?: (...args: unknown[]) => void };
      let accepted = false;
      try {
        accepted = localStorage.getItem("ac-cookie-consent-v2") === "accepted";
      } catch {}
      if (!oaiq || !accepted) return;

      window.clearInterval(timer);
      oaiq("measure", "appointment_scheduled", { type: "customer_action" }, { event_id: ref });
      // Spent: a reload or a shared link must not count again.
      url.searchParams.delete("ref");
      window.history.replaceState(window.history.state, "", url);
    }, 400);
    return () => window.clearInterval(timer);
  }, []);

  return null;
}
