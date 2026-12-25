import { MetadataRoute } from "next";
import { sanityClient } from "@/lib/sanity";
import { SITEMAP_POSTS_QUERY } from "@/lib/sanity-queries";
import { USE_CASES } from "@/config/useCases";
import { isBlogMerged, isBlogNoindex } from "@/lib/blog-triage";
import { PODCAST_VIDEOS, videoDay } from "@/lib/podcast";
import { PAGE_DATES } from "@/lib/page-dates";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: Array<{ slug: string; _updatedAt: string }> = [];
  try {
    // Live posts only (lib/sanity-queries.ts): a scheduled post is not listed before its day.
    posts = await sanityClient.fetch(SITEMAP_POSTS_QUERY);
  } catch {
    // Sanity fetch may fail at build time without network — that's fine
  }

  // `changed` is the date the page's CONTENT last changed, kept by hand next to the page.
  //
  // Every entry used to carry `new Date()`, the build time, so all 152 URLs said they changed
  // at the same instant on every deploy and Google learned to ignore the field (the SEO brief,
  // Donna, Oct 9 2026). The dates below were read off git when this was written. The rule from
  // here: a change to a page's words or structure updates its date in the same commit. A
  // metadata-only edit, a style change or a shared component edit does not. Blog posts take
  // their date from Sanity below and are not listed here.
  const staticPages = [
    { path: "/",                 priority: 1.0, changed: "2026-10-19" },
    { path: "/how-it-works",     priority: 0.9, changed: "2026-09-27" },
    // /pricing is hidden (Oct 26 2026, redirects to /contact); it returns here with the page.
    { path: "/privacy",          priority: 0.3, changed: "2026-09-26" },
    { path: "/cookies",          priority: 0.3, changed: "2026-09-26" },
    { path: "/terms",            priority: 0.3, changed: "2026-11-12" },
    // The fleet page: the index every /ai-agents/* entry below hangs off.
    { path: "/ai-agents",              priority: 0.9, changed: "2026-10-27" },
    { path: "/ai-agents/ceo",          priority: 0.9, changed: "2026-10-20" },
    { path: "/ai-agents/cfo",          priority: 0.9, changed: "2026-11-30" },
    { path: "/ai-agents/legal",        priority: 0.9, changed: "2026-10-19" },
    { path: "/industries/medical-practices",       priority: 0.9, changed: "2026-10-19" },
    { path: "/industries/law-firms",        priority: 0.9, changed: "2026-10-27" },
    // The legal cluster under the hub (Oct 19 2026).
    { path: "/industries/law-firms/family-law",            priority: 0.8, changed: "2026-10-19" },
    { path: "/industries/law-firms/estate-planning",       priority: 0.8, changed: "2026-10-19" },
    { path: "/industries/law-firms/immigration",           priority: 0.8, changed: "2026-10-19" },
    { path: "/industries/law-firms/commercial-litigation", priority: 0.8, changed: "2026-10-19" },
    { path: "/industries/personal-injury-law", priority: 0.8, changed: "2026-11-30" },
    { path: "/industries/insurance",    priority: 0.9, changed: "2026-10-20" },
    { path: "/industries/real-estate",  priority: 0.9, changed: "2026-10-19" },
    { path: "/ai-agents/recruiting",   priority: 0.9, changed: "2026-09-08" },
    { path: "/industries/accounting-firms",   priority: 0.9, changed: "2026-09-04" },
    { path: "/industries/ecommerce",    priority: 0.9, changed: "2026-09-08" },
    { path: "/industries/financial-services",      priority: 0.9, changed: "2026-09-22" },
    { path: "/industries/nonprofit",    priority: 0.9, changed: "2026-09-04" },
    { path: "/ai-agents/sales",        priority: 0.9, changed: "2026-09-08" },
    { path: "/ai-agents/receptionist", priority: 0.9, changed: "2026-09-04" },
    { path: "/ai-agents/hr",           priority: 0.9, changed: "2026-09-22" },
    { path: "/industries/private-equity",        priority: 0.9, changed: "2026-09-22" },
    { path: "/industries/professional-services", priority: 0.9, changed: "2026-10-20" },
    { path: "/get-started",  priority: 0.9, changed: "2026-09-04" },
    { path: "/company",      priority: 0.8, changed: "2026-10-27" },
    { path: "/faq",          priority: 0.8, changed: "2026-10-19" },
    { path: "/blog",         priority: 0.8, changed: "2026-09-27" },
    { path: "/use-cases", priority: 0.8, changed: "2026-10-20" },
    { path: "/enterprise", priority: 0.8, changed: "2026-10-04" },
    { path: "/custom-software", priority: 0.8, changed: "2026-12-25" },
    ...USE_CASES.map((u) => ({ path: `/use-cases/${u.slug}`, priority: 0.7, changed: "2026-10-04" })),
    { path: "/ai-consulting-education",       priority: 0.8, changed: "2026-10-04" },
    { path: "/ai-agent-for-business",   priority: 0.9, changed: "2026-10-19" },
    // The comparison pages under the pillar (Oct 19 2026).
    { path: "/compare/ai-agent-vs-chatbot",                priority: 0.7, changed: "2026-10-19" },
    { path: "/compare/ai-consultant-vs-in-house",          priority: 0.7, changed: "2026-10-19" },
    { path: "/compare/harvey-alternative-for-law-firms", priority: 0.8, changed: "2026-12-25" },
    { path: "/compare/lexis-ai-vs-ai-agent-for-law-firms", priority: 0.8, changed: "2026-12-25" },
    { path: "/ai-consulting-long-island",     priority: 0.8, changed: "2026-10-27" },
    { path: "/ai-consulting-nyc",             priority: 0.8, changed: "2026-09-22" },
    { path: "/contact",      priority: 0.7, changed: "2026-09-21" },
    { path: "/what-we-do",       priority: 0.8, changed: "2026-09-27" },
    { path: "/ai-101",       priority: 0.7, changed: "2026-09-27" },
    { path: "/security",       priority: 0.6, changed: "2026-10-19" },
    { path: "/ai-agents/personal-assistant", priority: 0.8, changed: "2026-09-08" },
    { path: "/accessibility", priority: 0.3, changed: "2026-10-09" },
    { path: "/integrations", priority: 0.8, changed: "2026-09-27" },
    // Both of these are public, indexable pages that were simply never added here.
    { path: "/create-an-agent", priority: 0.8, changed: "2026-11-14" },
    { path: "/blog/ai-assistant-for-ceo", priority: 0.6, changed: "2026-09-21" },
    // Hand-built like the one above: the law-firm results write-up (Oct 27 2026).
    { path: "/blog/what-three-law-firms-got-back", priority: 0.6, changed: "2026-10-27" },
    // Donna, full size. High, because it is the page the whole site is trying to get somebody
    // to: every other page argues that the agents work and this one lets them find out.
    { path: "/demo", priority: 0.9, changed: "2026-09-26" },
    // The podcast (Nov 10 2026), built from docs/podcast-videos.json. The index changes when a
    // video is added, so its date is the newest upload's; each video page is dated by its upload.
    {
      path: "/podcast",
      priority: 0.7,
      changed: PODCAST_VIDEOS[0] ? videoDay(PODCAST_VIDEOS[0].uploadDate) : "2026-11-10",
    },
    ...PODCAST_VIDEOS.map((v) => ({
      path: `/podcast/${v.slug}`,
      priority: v.isShort ? 0.5 : 0.6,
      changed: videoDay(v.uploadDate),
    })),
  ].map(({ path, priority, changed }) => ({
    url: `https://apolloclaw.ai${path}`,
    // lib/page-dates.ts wins for every page it lists (Dec 21, 2026), so lastmod matches the
    // page's dateModified and its visible "Last updated". `changed` above is the fallback for
    // pages it does not list (the podcast, whose dates come from the uploads).
    lastModified: new Date(`${PAGE_DATES[path]?.modified ?? changed}T12:00:00Z`),
    changeFrequency: "monthly" as const,
    priority,
  }));

  // Deduplicate blog posts by slug before building URLs
  const seen = new Set<string>();
  const blogPages = posts
    .filter((post) => {
      if (!post.slug || seen.has(post.slug)) return false;
      // Merged posts 301 elsewhere and noindexed posts ask not to be indexed; neither belongs
      // in the sitemap (lib/blog-triage.ts).
      if (isBlogMerged(post.slug) || isBlogNoindex(post.slug)) return false;
      seen.add(post.slug);
      return true;
    })
    .map((post) => ({
      url: `https://apolloclaw.ai/blog/${post.slug}`,
      lastModified: new Date(post._updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

  // Dedupe across the whole sitemap, not just the Sanity posts. /contact and /what-we-do had
  // each been listed twice in the static array, and /blog/ai-assistant-for-ceo is a hand-built
  // post that may also exist in Sanity - either way the URL should appear once. First entry
  // wins, so the static priority is the one that survives a collision.
  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const page of [...staticPages, ...blogPages]) {
    if (!byUrl.has(page.url)) byUrl.set(page.url, page);
  }
  return [...byUrl.values()];
}
