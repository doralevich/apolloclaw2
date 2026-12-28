import { createHash, randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

// Where /book sends someone the moment their call is booked (components/BookingCalendar.tsx), as
// /call-booked?from=cal&uid=<booking id>. The same address works as cal.com's own "Redirect on booking"
// setting, which needs its paid Teams plan.
//
// cal.com can add the booker's name and email to that address. This drops everything before any page or
// analytics tag loads, and passes on only a reference that identifies the booking and names nobody.
// Without from=cal (a typed address, a crawler) there is no reference, so nothing is counted; the same
// goes for a call cal.com marks as rescheduled, which was counted when it was first booked. (Its help pages do
// not list that marker, so a reschedule may still arrive as a booking.)
export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const to = new URL("/call-booked/thanks", req.nextUrl.origin);
  if (params.get("from") === "cal" && !params.get("rescheduleUid")) {
    const uid = params.get("uid") ?? params.get("bookingUid");
    to.searchParams.set("ref", uid ? createHash("sha256").update(uid).digest("hex").slice(0, 32) : randomUUID());
  }
  const res = NextResponse.redirect(to, 303);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex");
  return res;
}
