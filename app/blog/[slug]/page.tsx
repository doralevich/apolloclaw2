import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PortableText, toPlainText } from "@portabletext/react";
import { sanityClient } from "@/lib/sanity";
import { POST_BY_SLUG_QUERY, ALL_POST_SLUGS_QUERY, POSTS_QUERY } from "@/lib/sanity-queries";
import { PostImage } from "@/components/blog/PostImage";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { Button } from "@/components/ui/button";
import { isBlogMerged, isBlogNoindex } from "@/lib/blog-triage";
import { OG_IMAGES, ORG_REF, PERSON_REF, breadcrumbJsonLd } from "@/lib/seo";

export const revalidate = 3600;

type Faq = { question: string; answer: string };

/** An FAQ answer as plain text: a string as given, or the text of Portable Text blocks. The FAQ
 *  markup must match the visible words exactly, so both read from this. */
function answerText(answer: unknown): string {
  if (typeof answer === "string") return answer.trim();
  if (Array.isArray(answer)) {
    return answer
      .map((block: { children?: Array<{ text?: string }> }) => (block.children ?? []).map((c) => c.text ?? "").join(""))
      .filter(Boolean)
      .join("\n\n")
      .trim();
  }
  return "";
}

/** The post's FAQ pairs with both halves present. */
function postFaqs(raw: unknown): Faq[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((f: { question?: unknown; answer?: unknown }) => ({
      question: typeof f?.question === "string" ? f.question.trim() : "",
      answer: answerText(f?.answer),
    }))
    .filter((f) => f.question && f.answer);
}

export async function generateStaticParams() {
  try {
    const slugs: Array<{ slug: string }> = await sanityClient.fetch(ALL_POST_SLUGS_QUERY);
    return slugs.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

// Sanity titles tend to arrive already branded ("... | Apollo Claw"), and the root layout's
// title template appends the brand again, so every post went out as "X | Apollo Claw | Apollo
// Claw" (the SEO brief, Donna, Oct 9 2026). Strip whatever brand suffix the editor typed,
// in any spelling, then add the one suffix ourselves and mark the title absolute so the
// template stays out of it.
const BRAND_SUFFIX = /\s*[|\-–—:]\s*apollo\s*\[?\s*claw\s*\]?\s*$/i;

function stripBrand(title: string): string {
  return title.replace(BRAND_SUFFIX, "").trim();
}

// Length limits for the snippet (the audit, Nov 12 2026: 81 titles over 60 characters, 44
// descriptions over 160). Both are shortening only, never rewording: the brand suffix is dropped
// when that alone brings the title to 60, and a long description is cut at a word boundary with
// an ellipsis. A title still over 60 without the brand is left as the editor wrote it; shortening
// those is a Sanity edit.
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

function postTitle(raw: string): string {
  const base = stripBrand(raw);
  const branded = `${base} | Apollo Claw`;
  return branded.length > TITLE_MAX && base.length <= TITLE_MAX ? base : branded;
}

function snippet(text: string): string {
  const t = text.trim();
  if (t.length <= DESCRIPTION_MAX) return t;
  const cut = t.slice(0, DESCRIPTION_MAX - 2);
  const at = cut.lastIndexOf(" ");
  return `${(at > 80 ? cut.slice(0, at) : cut).replace(/[\s,;:\-\u2013\u2014]+$/, "")}…`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await sanityClient.fetch(POST_BY_SLUG_QUERY, { slug });
    if (!post) return { title: "Post Not Found" };
    // Use the post's own featured image for link previews (LinkedIn, Telegram, iMessage).
    // A post without one shows the site-wide image, but always under its own title: left out, a
    // shared link would carry the home page's title and address from the root layout.
    const ogImageUrl: string | undefined = post.featuredImage?.asset?.url;
    const ogImages = ogImageUrl
      ? [{ url: ogImageUrl, width: 1200, height: 627, alt: post.featuredImage?.alt || post.title }]
      : OG_IMAGES;
    return {
      title: { absolute: postTitle(post.seoTitle || post.title || "") },
      description: snippet(post.seoDescription || post.excerpt || ""),
      openGraph: {
        type: "article",
        title: post.seoTitle || post.title,
        description: post.seoDescription || post.excerpt || "",
        url: `https://apolloclaw.ai/blog/${slug}`,
        images: ogImages,
      },
      twitter: {
        card: "summary_large_image",
        title: post.seoTitle || post.title,
        description: post.seoDescription || post.excerpt || "",
        images: ogImages,
      },
      // Without this every post inherits the root layout's canonical, which points at the
      // homepage - so each post told Google it was a duplicate of apolloclaw.ai and none of
      // them could rank on their own.
      alternates: { canonical: `https://apolloclaw.ai/blog/${slug}` },
      // Triage rows marked NOINDEX stay live but stay out of search; links are still followed.
      ...(isBlogNoindex(slug) && { robots: { index: false, follow: true } }),
    };
  } catch {
    return { title: "Blog Post" };
  }
}

const ptComponents = {
  // No imagery in the body of a post, per David's call; the featured image is the header. Sanity image blocks in the post body render
  // as nothing rather than a broken/missing type-handler warning.
  types: {
    image: () => null,
  },
  block: {
    h2: ({ children }: any) => (
      <h2 className="font-display text-2xl md:text-3xl text-foreground mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="font-display text-xl md:text-2xl text-foreground mt-8 mb-3">{children}</h3>
    ),
    normal: ({ children }: any) => (
      <p className="font-body text-base text-foreground leading-relaxed mb-4">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-primary pl-6 italic my-6 text-muted-foreground">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-outside ml-6 space-y-2 mb-4 font-body text-foreground">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-outside ml-6 space-y-2 mb-4 font-body text-foreground">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-semibold text-foreground">{children}</strong>,
    link: ({ value, children }: any) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline hover:no-underline"
      >
        {children}
      </a>
    ),
  },
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post: any = null;
  try {
    post = await sanityClient.fetch(POST_BY_SLUG_QUERY, { slug });
  } catch {
    notFound();
  }

  if (!post) notFound();

  let recentPosts: Array<{slug: string; title: string; publishedAt: string}> = [];
  try {
    const allPosts = await sanityClient.fetch(POSTS_QUERY);
    recentPosts = (allPosts || [])
      .filter((p: any) => p.slug?.current !== slug && !isBlogMerged(p.slug?.current))
      .slice(0, 5)
      .map((p: any) => ({ slug: p.slug?.current || "", title: p.title, publishedAt: p.publishedAt || "" }));
  } catch {}

  const useCaseLinks = [
    { label: "Healthcare", href: "/industries/medical-practices" },
    { label: "Legal", href: "/industries/law-firms" },
    { label: "Real Estate", href: "/industries/real-estate" },
    { label: "Accounting", href: "/industries/accounting-firms" },
  ];

  const serviceLinks = [
    { label: "The Personal Agent", href: "/ai-agents/personal-assistant" },
    { label: "The CEO Agent", href: "/ai-agents/ceo" },
    { label: "The CFO Agent", href: "/ai-agents/cfo" },
  ];

  // Answer-first fields (AEO brief, Dec 21, 2026), both optional until Donna fills them in:
  // `summary` (40 to 80 words) shows under the H1 and is the schema description; `faqs` show
  // under the article and become FAQPage markup from the same text.
  const summary: string = typeof post.summary === "string" ? post.summary.trim() : "";
  const faqs = postFaqs(post.faqs);

  // The line under the header: the summary, or the excerpt when the article does not already open with it.
  const excerpt: string = typeof post.excerpt === "string" ? post.excerpt.trim() : "";
  const opening = Array.isArray(post.body) ? toPlainText(post.body.slice(0, 3)).trim() : "";
  const intro = summary || (post.body && !opening.startsWith(excerpt.replace(/[.\u2026\s]+$/, "").slice(0, 60)) ? excerpt : "");
  const headerImage: string | undefined = post.featuredImage?.asset?.url;

  // BlogPosting structured data. Posts carried no schema at all, so Google had no author, no
  // dates and no image to show. dateModified falls back to publishedAt when Sanity gives us
  // nothing newer, so the two dates stay consistent rather than one being blank.
  const postUrl = `https://apolloclaw.ai/blog/${slug}`;
  const blogPosting = {
    "@type": "BlogPosting",
    headline: post.title,
    description: summary || post.seoDescription || post.excerpt || undefined,
    url: postUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    image: post.featuredImage?.asset?.url || "https://apolloclaw.ai/og-image.png",
    datePublished: post.publishedAt || undefined,
    dateModified: post._updatedAt || post.publishedAt || undefined,
    // David's Person node lives in app/layout.tsx; a post by anyone else names them inline.
    author: !post.author || post.author === "David Oralevich"
      ? PERSON_REF
      : { "@type": "Person", name: post.author },
    // The Organization node itself is in app/layout.tsx on every page; this points at it.
    publisher: ORG_REF,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      blogPosting,
      breadcrumbJsonLd([
        { name: "Home", url: "https://apolloclaw.ai/" },
        { name: "Blog", url: "https://apolloclaw.ai/blog" },
        { name: post.title, url: postUrl },
      ]),
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${postUrl}#faq`,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-background pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* The post's own image is the header, and the title is printed on it (PostImage). */}
      {headerImage && (
        <div style={{ background: "#0B0F1A" }}>
          <h1 className="container mx-auto max-w-5xl md:px-8">
            <PostImage url={headerImage} title={post.title} width={960} eager />
          </h1>
        </div>
      )}
      <div className="container mx-auto max-w-6xl px-4 pt-8 md:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          &larr; Back to Blog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">
          {/* Main article */}
          <div>
            {post.category && (
              <span className="inline-block text-xs font-mono border border-border rounded-full px-3 py-1 mb-4 text-foreground">
                {post.category}
              </span>
            )}
            {!headerImage && (
              <h1 className="font-display text-3xl md:text-5xl text-foreground leading-tight mb-4">
                {post.title}
              </h1>
            )}
            {intro && (
              <p className="font-body text-xl md:text-2xl font-medium text-foreground leading-[1.5] mb-6">{intro}</p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground">
              {post.author && <span>By {post.author}</span>}
              {post.publishedAt && (
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
            <ShareLinks url={postUrl} title={post.title} className="mt-5 mb-8 pb-6 border-b border-border/40" />

            <article className="prose-content">
              {post.body ? (
                <PortableText value={post.body} components={ptComponents} />
              ) : (
                post.excerpt && (
                  <p className="font-body text-base text-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                )
              )}
            </article>

            {faqs.length > 0 && (
              <section className="mt-16" aria-labelledby="post-faq">
                <h2 id="post-faq" className="font-display text-2xl md:text-3xl text-foreground mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {faqs.map((f) => (
                    <div key={f.question}>
                      <h3 className="font-body text-lg font-semibold text-foreground mb-2">{f.question}</h3>
                      <p className="font-body text-base text-foreground leading-relaxed whitespace-pre-line">{f.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <ShareLinks url={postUrl} title={post.title} className="mt-12" />

            <div className="mt-16 bauhaus-card p-8 text-center">
              <h2 className="font-display text-2xl text-foreground mb-3">
                Ready to put AI to work?
              </h2>
              <p className="font-body text-muted-foreground mb-6">
                Schedule a consultation and let&apos;s talk about your business.
              </p>
              <a href="https://cal.com/therealdaveo/dbdo-consultation" target="_blank" rel="noopener noreferrer">
                <Button variant="cta" size="lg">Book a Discovery Call</Button>
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 self-start space-y-6">
            {recentPosts.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Recent Posts</h3>
                <div className="space-y-4">
                  {recentPosts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="block group">
                      <p className="font-body text-sm text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">{p.title}</p>
                      {p.publishedAt && (
                        <span className="font-mono text-xs text-muted-foreground">
                          {new Date(p.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
                <Link href="/blog" className="block font-body text-xs text-primary hover:underline mt-4">View all posts &rarr;</Link>
              </div>
            )}

            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Industry Use Cases</h3>
              <div className="space-y-2">
                {useCaseLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block font-body text-sm text-foreground hover:text-primary transition-colors py-0.5">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
              <div className="font-mono text-xs text-primary uppercase tracking-widest mb-2">Free Consultation</div>
              <h3 className="font-display text-base text-foreground mb-2">See AI working in your business</h3>
              <p className="font-body text-xs text-muted-foreground mb-4">30 minutes to an hour. No obligation.</p>
              <a href="https://cal.com/therealdaveo/dbdo-consultation" target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="cta" size="sm" className="w-full">Book a Discovery Call</Button>
              </a>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Our Services</h3>
              <div className="space-y-2">
                {serviceLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block font-body text-sm text-foreground hover:text-primary transition-colors py-0.5">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
