"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, measureAppointment, rememberClickId, startPixel } from "@/lib/openai-pixel";

// Marketing pages only: never the signed-in app, login or a questionnaire, where people type
// business details.
const OFF = ["/dashboard", "/login", "/auth", "/invite", "/admin", "/reset-password", "/pre-call", "/setup", "/onboard", "/white-glove-onboarding"];

/** Mounted once in app/layout.tsx. See lib/openai-pixel.ts for the rules it follows. */
export default function OpenAIPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (OFF.some((p) => pathname === p || pathname.startsWith(p + "/"))) return;
    rememberClickId();

    const run = () => {
      if (!startPixel() || pathname !== "/call-booked/thanks") return;
      const url = new URL(window.location.href);
      const ref = url.searchParams.get("ref");
      if (!ref) return;
      measureAppointment(ref);
      // Spent: a reload or a shared link must not count again.
      url.searchParams.delete("ref");
      window.history.replaceState(window.history.state, "", url);
    };

    run();
    window.addEventListener(CONSENT_EVENT, run);
    return () => window.removeEventListener(CONSENT_EVENT, run);
  }, [pathname]);

  return null;
}
