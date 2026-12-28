// The call someone just booked on /book, as kept in their tab, and the calendar file made from it.

export type BookedCall = { start: Date; end?: Date; link?: string; uid?: string };

const day = (v: unknown) => {
  const d = typeof v === "string" ? new Date(v) : null;
  return d && !Number.isNaN(d.getTime()) ? d : undefined;
};

/** Only an https address is ever offered as the meeting link. */
function httpsLink(v: unknown): string | undefined {
  if (typeof v !== "string") return undefined;
  try {
    const u = new URL(v);
    return u.protocol === "https:" ? u.href : undefined;
  } catch {
    return undefined;
  }
}

export function parseBookedCall(raw: string | null): BookedCall | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    const start = day(v?.startTime);
    if (!start) return null;
    const end = day(v.endTime);
    return {
      start,
      end: end && end > start ? end : undefined,
      link: httpsLink(v.videoCallUrl),
      uid: typeof v.uid === "string" && /^[\w-]+$/.test(v.uid) ? v.uid : undefined,
    };
  } catch {
    return null;
  }
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
const text = (s: string) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
// Calendar files cap a line at 75 characters; a longer one continues on the next after a space.
const fold = (line: string) => line.match(/.{1,74}/g)!.join("\r\n ");

/** An .ics file, which Apple Calendar, Google Calendar and Outlook all open. */
export function callFile({ start, end, link, uid }: BookedCall): string {
  const about = `${link ? `Join the call: ${link}\n\n` : ""}Questions before then? Call 516-814-9976.`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Apollo Claw//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    // cal.com's own form of the id, so a calendar that already took the emailed invitation can match the two.
    `UID:${uid ?? stamp(start)}@Cal.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    ...(end ? [`DTEND:${stamp(end)}`] : []),
    "SUMMARY:Discovery Call With Apollo Claw",
    `DESCRIPTION:${text(about)}`,
    ...(link ? [`LOCATION:${text(link)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map((l) => (l ? fold(l) : l))
    .join("\r\n");
}
