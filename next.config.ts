import type { NextConfig } from "next";
import { BLOG_MERGES } from "./lib/blog-triage";

// Old /use-cases/* slug -> new path. "healthcare" is an older alias that used to hop to
// /use-cases/health; it now points straight at the final destination so there is no redirect
// chain.
const USE_CASE_MAP: Record<string, string> = {
  legal: "/industries/law-firms",
  health: "/industries/medical-practices",
  healthcare: "/industries/medical-practices",
  "real-estate": "/industries/real-estate",
  insurance: "/industries/insurance",
  accounting: "/industries/accounting-firms",
  ecommerce: "/ai-agents",
  nonprofit: "/ai-agents",
  finance: "/ai-agents/cfo",
  ceo: "/ai-agents/ceo",
  cfo: "/ai-agents/cfo",
  sales: "/ai-agents/sales",
  recruiting: "/ai-agents/recruiting",
  personal: "/ai-agents/personal-assistant",
  // construction, restaurants, brokers, and college are deliberately absent. Their destination
  // pages were removed (David's call), so a mapping here would 301 an old indexed URL straight
  // into a 404 — a soft-404 to Google, and worse for a visitor than an honest 404. Dropping the
  // entry lets /use-cases/<slug> 404 directly, which is the correct signal for content that is
  // genuinely gone. If any of these should instead point at a surviving page (brokers ->
  // /industries/real-estate is the closest real match), add the line back with that destination.
};

// Merged blog posts (triage approved Nov 14 2026): each old post URL 301s straight to its target,
// which is never itself a redirect, so there are no chains. See lib/blog-triage.ts.
const BLOG_MERGE_REDIRECTS = Object.entries(BLOG_MERGES).map(([slug, destination]) => ({
  source: `/blog/${slug}`,
  destination,
  statusCode: 301,
}));

const USE_CASE_REDIRECTS = Object.entries(USE_CASE_MAP).map(([slug, destination]) => ({
  source: `/use-cases/${slug}`,
  destination,
  permanent: true,
}));

// ─── Security headers (playbook Item 8) ──────────────────────────────────────
//
// The allow-list below covers only what the BROWSER loads. Server-side callers
// (api.anthropic.com, smtp.elasticemail.com, api.attio.com, api.telegram.org, api.agent37.com,
// ipapi.co, and the CRM Supabase project) are deliberately absent: CSP governs the page, not
// the Node runtime, and listing them would widen the policy for no benefit.
const SUPABASE_ORIGIN = "https://tbbzlloiigtepdwoquvy.supabase.co";
const SUPABASE_WS = "wss://tbbzlloiigtepdwoquvy.supabase.co";

const CSP_DIRECTIVES = [
  "default-src 'self'",
  // 'unsafe-inline' is required today by the inline GA config script and the JSON-LD blocks in
  // app/layout.tsx; 'unsafe-eval' by the Next.js runtime. Tightening these to a nonce is a
  // follow-up, and is the reason this ships report-only first.
  // bzrcdn.openai.com here, plus bzr.openai.com in connect-src: the ChatGPT Ads pixel
  // (lib/openai-pixel.ts).
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://bzrcdn.openai.com https://app.cal.com",
  // This codebase styles almost everything with inline `style={{...}}`, so 'unsafe-inline' here
  // is structural rather than incidental.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  // cdn.sanity.io: blog imagery. logos.composio.dev: the integration globe and marquee.
  // SUPABASE_ORIGIN: agent and sub-agent avatars are public objects in Supabase storage and are
  // rendered with plain <img> tags in the dashboard and admin views. Found by audit before this
  // policy was enforced (Oct 5, 2026);
  // the report-only run never had a dashboard session to catch the avatars. i.ytimg.com: the
  // video thumbnails on /podcast (Nov 10 2026).
  `img-src 'self' data: blob: ${SUPABASE_ORIGIN} https://cdn.sanity.io https://logos.composio.dev https://www.googletagmanager.com https://www.google-analytics.com https://i.ytimg.com`,
  // analytics.google.com: gtag's collect endpoint can land there as well as on the two
  // google-analytics.com hosts, depending on the visitor's region and GA's routing.
  `connect-src 'self' ${SUPABASE_ORIGIN} ${SUPABASE_WS} https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://bzrcdn.openai.com https://bzr.openai.com`,
  // 'self' covers the /demo.html lightbox. The YouTube domains are allowed so /karan.html can
  // embed the intro video (sent to Karan at Composio) inline via the YouTube player; the
  // cal.com calendar on /book (components/BookingCalendar.tsx) needs its two hosts here, and
  // app.cal.com in script-src for the embed script. They apply site-wide because a visitor who
  // clicks through to /book keeps the policy of the page they landed on. /podcast embeds its videos
  // through youtube-nocookie.com as well.
  "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://app.cal.com https://cal.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // 'self' to match X-Frame-Options above, so the demo lightbox keeps working when this
  // policy is promoted from report-only to enforced.
  "frame-ancestors 'self'",
  // Restored with enforcement (it was left out of the report-only policy because browsers
  // ignore it there and log a warning on every page load).
  "upgrade-insecure-requests",
].join("; ");

// The self-contained demo pages under public/ that need blob: (see headers() below).
const DEMO_PAGES = ["demo\\.html", "day-with-john\\.html"];

const DEMO_CSP_DIRECTIVES = CSP_DIRECTIVES
  .replace("script-src 'self'", "script-src 'self' blob:")
  .replace("font-src 'self'", "font-src 'self' blob:")
  .replace("connect-src 'self'", "connect-src 'self' blob:");

const securityHeaders = [
  // Two years, with preload, matching the playbook. Only meaningful over HTTPS, which Vercel
  // terminates for every deployment.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // SAMEORIGIN rather than DENY, deliberately. DENY blocks framing by ANY origin INCLUDING our
  // own, which broke the "A Day with John" lightbox: it iframes /demo.html from our own pages,
  // and the popup rendered blank. SAMEORIGIN still keeps every other site out, which is the
  // actual threat (clickjacking), while allowing the one same-origin frame we intend.
  //
  // A per-path override for /demo.html was tried first and did not work: when two header rules
  // match the same request, Next.js does not let the later one replace a key set by the
  // earlier catch-all. Verified by curl, not assumed.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // ENFORCED since Oct 5, 2026, after a report-only run and a crawl of every public route with
  // the console open. Anything the page loads that is not on the allow-list above is blocked,
  // so a new third-party script, image host or API has to be added here in the same commit.
  { key: "Content-Security-Policy", value: CSP_DIRECTIVES },
];

const demoPageHeaders = securityHeaders.map((h) =>
  h.key === "Content-Security-Policy" ? { ...h, value: DEMO_CSP_DIRECTIVES } : h
);

const nextConfig: NextConfig = {
  // Keep large native dependencies out of the serverless bundle;
  // they’re available in /var/task/node_modules at runtime on Vercel.
  serverExternalPackages: ['puppeteer', 'puppeteer-core', '@sparticuz/chromium'],
  async headers() {
    return [
      // Every route except the two self-contained demo pages gets the strict policy.
      { source: `/:path((?!${DEMO_PAGES.join("|")}).*)`, headers: securityHeaders },
      // public/demo.html and public/day-with-john.html are single-file exports (1.8 MB each)
      // that unpack their own fonts, worker scripts and data through blob: URLs, which the
      // strict policy blocks (found by the Oct 5, 2026 crawl; nothing in the app links to them
      // any more, but the URLs may still be in old emails). They get the same policy with
      // blob: allowed for scripts, fonts and connections, and nothing else loosened. Two rules
      // with disjoint sources, because Next.js will not let a later rule replace a header key
      // an earlier catch-all already set.
      { source: `/:path(${DEMO_PAGES.join("|")})`, headers: demoPageHeaders },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/elj68qgu/**`,
      },
    ],
  },
  async redirects() {
    return [
      // Three episodes whose YouTube videos went unavailable (checked Dec 25, 2026). Temporary,
      // so the pages can come back if the videos do.
      { source: "/podcast/the-college-agent", destination: "/podcast", permanent: false },
      { source: "/podcast/the-ai-college-hack", destination: "/podcast", permanent: false },
      { source: "/podcast/every-college-student-needs-an-agent", destination: "/podcast", permanent: false },
      {
        // The hosting comparison page left the site Dec 22, 2026 (AEO brief): marketing copy says
        // private and secure, and where an agent runs is a detail for /security, the one page
        // that keeps the hardware. Permanent, so its search history passes to /security.
        source: "/compare/mac-mini-vs-private-virtual-server",
        destination: "/security",
        permanent: true,
      },
      {
        // Case Studies folded into Use Cases (David's call); the results live on the hub now.
        source: "/case-studies",
        destination: "/use-cases#results",
        permanent: true,
      },
      // Industry pages with no agent of their own, removed (David, Dec 25 2026). Each goes to the
      // closest page that is still here.
      { source: "/industries/nonprofit", destination: "/ai-agents", permanent: true },
      { source: "/industries/ecommerce", destination: "/ai-agents", permanent: true },
      { source: "/industries/financial-services", destination: "/ai-agents/cfo", permanent: true },
      { source: "/industries/private-equity", destination: "/enterprise", permanent: true },
      { source: "/industries/professional-services", destination: "/enterprise", permanent: true },
      {
        // Page removed (David, Dec 25 2026); its four steps are on the home page beside the demo.
        source: "/how-it-works",
        destination: "/#how-it-works",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      // /agents (the self-serve storefront) was retired, David's call that it is no longer
      // relevant, alongside removing the Get Started buttons that pointed at it. Its
      // pricing-intent URLs moved to /contact rather than being dropped: someone searching for
      // our pricing still wants to reach a human, and a 301 into a 404 is worse than either.
      //
      // /pricing is HIDDEN again (David, Oct 26 2026: "hide it for now"). app/pricing/page.tsx
      // stays in the tree so the page comes back by deleting this one entry; the redirect wins
      // over the route, so the build still renders the page and nobody can reach it. Temporary
      // (307) on purpose: a 308 would tell Google the URL is gone for good, and "for now" says
      // otherwise. Every link to /pricing in the nav, the final CTA, the sitemap, llms.txt and the
      // industry and agent pages came off in the same commit, so the redirect only catches old
      // links and typed URLs. The earlier lesson stands: a route can exist, build and still be
      // invisible behind a redirect, which you only catch by fetching the URL.
      // No public checkout (David, Dec 29 2026). ?paid=1 stays reachable so anyone who already
      // paid can finish their setup.
      {
        source: "/onboard",
        missing: [{ type: "query", key: "paid" }],
        destination: "/contact",
        permanent: false,
      },
      {
        source: "/pricing",
        destination: "/contact",
        permanent: false,
      },
      {
        source: "/cost-estimator",
        destination: "/contact",
        permanent: true,
      },
      {
        // Retired URL. It went to /contact; the SEO brief (Donna, Oct 9 2026) found it still
        // getting traffic, and David sent it to the agents index instead.
        source: "/agents",
        destination: "/ai-agents",
        permanent: true,
      },
      {
        // Retired Dec 27 2026 with online signup (David). It was the email mailer's landing page, so
        // old links still arrive; the fleet page is the closest thing to what they were promised.
        source: "/create-an-agent",
        destination: "/ai-agents",
        permanent: true,
      },
      // /membership deleted (David: "not needed, just noise"). It was linked from the footer
      // Resources column, so it has been crawled. /contact is the honest destination: anyone
      // who landed there was looking for a way to work with us.
      {
        source: "/membership",
        destination: "/contact",
        permanent: true,
      },
      // The /use-cases/* tree was retired and split along the two axes the nav actually
      // presents: /industries/* (the business you run) and /ai-agents/* (the role you're
      // hiring). Every old path was indexed at sitemap priority 0.9, so each one 301s to its
      // new home to carry the ranking over. Do not remove these.
      ...USE_CASE_REDIRECTS,
      ...BLOG_MERGE_REDIRECTS,
      {
        source: "/ai-agents/personal",
        destination: "/ai-agents/personal-assistant",
        permanent: true,
      },
      // /about's content moved to /company (David's call: "Company" in the main nav with no
      // dropdown, rather than a group menu holding About + Security). Carries the ranking over.
      {
        source: "/about",
        destination: "/company",
        permanent: true,
      },
      // The onboarding doors were consolidated to two (Nov 5 2026, David's call: the entry points
      // had multiplied until they read as redundant). /onboard is the paid door and
      // /white-glove-onboarding the done-for-you one; each takes ?agent=<slug> for the role
      // (lib/buildFunnel.ts) and opens on a picker without it. Everything below was one of those
      // two with the role hard-coded, or a passcode-gated free build that a promotion code at the
      // paywall now covers. The addresses live on as redirects because they were printed in
      // mailers, on the agents' own sites and in links David handed out; the request's own query
      // (?pay=, ?name=) rides along.
      { source: "/build/:slug", destination: "/onboard?agent=:slug", permanent: true },
      { source: "/agent-build/apollo", destination: "/onboard", permanent: true },
      { source: "/agent-invite", destination: "/onboard", permanent: true },
      { source: "/agent-invite/:type", destination: "/onboard?agent=:type", permanent: true },
      { source: "/real-estate-invite", destination: "/onboard?agent=real-estate", permanent: true },
      { source: "/legal-onboarding", destination: "/white-glove-onboarding?agent=law", permanent: true },
      { source: "/cfo-onboarding", destination: "/white-glove-onboarding?agent=cfo", permanent: true },
      { source: "/recruiting-onboarding", destination: "/white-glove-onboarding?agent=recruiting", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Clean URL for the cold-email intro page. The page is a standalone static file at
      // /public/hello.html; this serves it at /hello so the mailer link has no extension.
      { source: "/hello", destination: "/hello.html" },
    ];
  },
};

export default nextConfig;
