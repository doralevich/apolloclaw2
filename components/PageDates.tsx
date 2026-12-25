import { FOUNDER_BYLINE, PERSON_REF, webPageJsonLd } from "@/lib/seo";

// The page's real dates, as a WebPage node with dateModified for crawlers. Readers see no date: David
// had the "Last updated" lines taken off the site (Dec 25 2026). Every page used to carry the build
// time or nothing (the SEO brief, Donna, Oct 9 2026), so Google had no way to tell a
// policy edited last week from one untouched since August.
//
// `dateModified` is the day the page's WORDS last changed, kept by hand beside the page like
// `changed` in app/sitemap.ts. A metadata or style edit leaves it alone.
//
// `byline` shows "By David Oralevich, Founder" and names him as the page's author in the WebPage
// node (David, Oct 27 2026).
export default function PageDates({
  url,
  name,
  description,
  datePublished,
  dateModified,
  type,
  mainEntity,
  byline = false,
  tone = "light",
  align = "left",
}: {
  url: string;
  name: string;
  description?: string;
  /** ISO day, YYYY-MM-DD. */
  datePublished?: string;
  /** ISO day, YYYY-MM-DD. */
  dateModified: string;
  type?: "WebPage" | "AboutPage" | "ContactPage";
  mainEntity?: { "@id": string };
  /** Show the founder byline, and set him as the page's author. */
  byline?: boolean;
  /** Which ground the byline sits on. */
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  const node = {
    "@context": "https://schema.org",
    ...webPageJsonLd({
      url,
      name,
      description,
      datePublished,
      dateModified,
      type,
      mainEntity,
      author: byline ? PERSON_REF : undefined,
    }),
  };
  const color = tone === "dark" ? "rgba(250,250,247,0.55)" : "#000000";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      {byline && (
        <p className="font-mono text-xs uppercase tracking-widest" style={{ color, textAlign: align, margin: 0 }}>
          {FOUNDER_BYLINE}
        </p>
      )}
    </>
  );
}
