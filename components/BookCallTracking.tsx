"use client";

import { useEffect } from "react";
import { SCHEDULE_CONSULT_URL } from "@/config/scheduling";
import { trackEvent } from "@/lib/analytics";

// One delegated listener for every link to /book (or straight to cal.com), so a new booking link is counted without
// anyone remembering to wire it up. Mounted once in app/layout.tsx. public/hello.html is served
// outside React and carries its own copy.
export default function BookCallTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      // auxclick covers a middle click (new tab); its other buttons open nothing.
      if (e.type === "auxclick" && e.button !== 1) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link) return;
      // On /book itself the click that led there has been counted already.
      if (window.location.pathname === SCHEDULE_CONSULT_URL) return;
      const toBooking = link.origin === window.location.origin && link.pathname === SCHEDULE_CONSULT_URL;
      if (toBooking || link.hostname === "cal.com" || link.hostname.endsWith(".cal.com")) {
        trackEvent("book_call_click");
      }
    }
    // Capture phase, so a handler that stops propagation cannot hide the click.
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
