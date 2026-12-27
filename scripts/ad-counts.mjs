// Prints the last 14 days (America/New_York) of ChatGPT ad counts.
//
//   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/ad-counts.mjs
//
// These are the dashboard project's variables. SUPABASE_URL is deliberately not read: elsewhere
// it names the CRM project.

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

// Today in New York, then back 13 days, so the window is 14 days including today.
const since = new Date(new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" }));
since.setUTCDate(since.getUTCDate() - 13);
const from = since.toISOString().slice(0, 10);

const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const PAGE = 1000;
const rows = [];
for (let start = 0; ; start += PAGE) {
  const { data, error } = await supabase
    .from("ad_event_counts")
    .select("day, ad_id, event, path, count")
    .gte("day", from)
    .order("day", { ascending: false })
    .order("ad_id")
    .order("event")
    .order("path")
    .range(start, start + PAGE - 1);
  if (error) {
    console.error("Could not read ad_event_counts:", error.message);
    process.exit(1);
  }
  rows.push(...data);
  if (data.length < PAGE) break;
}

if (rows.length === 0) {
  console.log(`No ad counts since ${from}.`);
} else {
  console.table(rows);
  const totals = {};
  for (const { event, count } of rows) totals[event] = (totals[event] ?? 0) + count;
  console.log(`Totals since ${from}:`, totals);
}
