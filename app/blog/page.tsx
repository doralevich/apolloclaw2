import type { Metadata } from "next";
import Link from "next/link";
import { sanityClient } from "@/lib/sanity";
import { POSTS_QUERY } from "@/lib/sanity-queries";
import { PostImage, titleCard } from "@/components/blog/PostImage";
import ScrollReveal from "@/components/ScrollReveal";
import PageHero from "@/components/PageHero";
import { isBlogMerged } from "@/lib/blog-triage";
import { OG_IMAGES } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "AI Agent Guides & Insights | Apollo Claw" },
  description:
    "Guides on how AI agents handle client intake, follow-ups, scheduling and reporting for law firms, insurance agencies, medical practices and real estate teams.",
  keywords: ["AI blog", "AI automation tips", "AI for business", "Apollo Claw insights", "AI agents for law firms", "AI agents for real estate", "AI agents for insurance"],
  alternates: {
    canonical: "https://apolloclaw.ai/blog",
  },
  openGraph: {
    images: OG_IMAGES,
    title: "Apollo Claw Blog: AI Agent Guides for Law, Real Estate & Insurance",
    description:
      "Guides on how AI agents handle client intake, follow-ups, scheduling and reporting for law firms, insurance agencies, medical practices and real estate teams.",
  },
};

async function getPosts() {
  try {
    const all = await sanityClient.fetch(POSTS_QUERY);
    // A merged post 301s to its target, so listing it would link to a redirect.
    return (all || []).filter(
      (p: { slug?: { current?: string } }) => !isBlogMerged(p.slug?.current ?? ""),
    );
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        label="Research Hub"
        title="AI"
        titleAccent="Insights"
        description="Expert thoughts on AI automation, strategy, and implementation for business owners."
      />
      <div className="bg-background py-16">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-body text-muted-foreground text-lg">Posts coming soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post: any, i: number) => (
              <ScrollReveal key={post._id || post.slug?.current} delay={i * 50}>
                <Link href={`/blog/${post.slug?.current || post.slug}`} className="block group">
                  <div className="bg-card border border-border rounded-2xl overflow-hidden h-full hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                    {titleCard(post.featuredImage?.asset?.url) && (
                      <h2>
                        <PostImage url={post.featuredImage.asset.url} title={post.title} width={600} eager={i < 2} />
                      </h2>
                    )}
                    <div className="p-6 md:p-8">
                      {post.category && (
                        <span className="inline-block text-xs font-mono border border-border rounded-full px-3 py-1 mb-4 text-foreground">
                          {post.category}
                        </span>
                      )}
                      {!titleCard(post.featuredImage?.asset?.url) && (
                        <h2 className="font-display text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors mb-3">
                          {post.title}
                        </h2>
                      )}
                      {post.excerpt && (
                        <p className="font-body text-[17px] leading-[1.55] text-foreground mb-5 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-muted-foreground">
                          {post.publishedAt
                            ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })
                            : ""}
                        </span>
                        <span className="font-body text-sm text-primary group-hover:underline">
                          Read More
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}

      </div>
    </div>
    </>
  );
}
