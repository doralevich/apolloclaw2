"use client";

import { usePathname } from "next/navigation";
import { PAGE_DATES } from "@/lib/page-dates";
import { humanDate } from "@/lib/seo";

// "Last updated: <date>" at the end of a page's content (AEO brief, Dec 21, 2026: every key page
// shows its date, matching dateModified and the sitemap lastmod). The date is the one in
// lib/page-dates.ts, the same entry the structured data and the sitemap read, so the three always
// agree. A page that already shows its date in its own layout is marked `shown` and skipped.
// Server-rendered like any client component, so it is in the HTML without JavaScript.
export default function LastUpdated() {
  const pathname = usePathname() || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const page = PAGE_DATES[path];
  if (!page || page.shown) return null;
  return (
    <div className="container mx-auto max-w-7xl px-5 py-6 md:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "rgba(11,23,41,0.5)" }}>
        <time dateTime={page.modified}>Last updated: {humanDate(page.modified)}</time>
      </p>
    </div>
  );
}
