"use client";

import { useEffect } from "react";
import { startAdVisit } from "@/lib/ad-visit";

// Mounted once in app/layout.tsx. See lib/ad-visit.ts.
export default function AdVisitTracking() {
  useEffect(() => {
    startAdVisit();
  }, []);

  return null;
}
