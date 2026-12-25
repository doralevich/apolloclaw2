import Link from "next/link";
import { sanityClient } from "@/lib/sanity";
import { RECENT_POSTS_QUERY } from "@/lib/sanity-queries";
import { isBlogMerged } from "@/lib/blog-triage";
import { BracketLabel, H2, RED, Section, SoftLink, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";

// From the Blog (David, Dec 25 2026): the three newest posts, back on the home page between Proof
// and the FAQ. Same published filter as /blog (RECENT_POSTS_QUERY), and merged posts are skipped
// because they 301 elsewhere. If Sanity is unreachable or has no posts, the section renders
// nothing, so the home page never shows an empty shelf or breaks on a CMS outage.

type Post = {
  _id: string;
  title: string;
  slug?: { current?: string };
  publishedAt?: string;
  category?: string;
  excerpt?: string;
};

async function getRecentPosts(): Promise<Post[]> {
  try {
    const posts: Post[] = (await sanityClient.fetch(RECENT_POSTS_QUERY)) || [];
    return posts.filter((p) => p.slug?.current && !isBlogMerged(p.slug.current)).slice(0, 3);
  } catch {
    return [];
  }
}

const humanDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "";

export async function HomeBlog() {
  const posts = await getRecentPosts();
  if (posts.length === 0) return null;

  return (
    <Section bg={TAN}>
      <div className="mx-auto max-w-7xl text-center">
        <BracketLabel light>From the Blog</BracketLabel>
        <H2 light>Guides for Putting AI to Work.</H2>
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slug?.current}`}
            className="group flex flex-col rounded-xl bg-white p-7 transition-shadow hover:shadow-[0_10px_30px_rgba(11,23,41,0.08)]"
            style={{ border: "1px solid rgba(11,23,41,0.1)", textDecoration: "none" }}
          >
            {post.category && (
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
                {post.category}
              </span>
            )}
            <h3 className="font-heading mt-3 text-[1.15rem] font-bold leading-snug" style={{ color: TAN_INK }}>
              {post.title}
            </h3>
            {post.excerpt && (
              <p className="font-body mt-2 line-clamp-3 text-[15px] leading-[1.65]" style={{ color: TAN_INK_MUTED }}>
                {post.excerpt}
              </p>
            )}
            <span className="mt-auto flex items-center justify-between pt-5">
              <span className="font-mono text-[12px]" style={{ color: TAN_INK_MUTED }}>
                {humanDate(post.publishedAt)}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: TAN_INK }}>
                Read &rarr;
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-center">
        <SoftLink light href="/blog">
          See All Posts →
        </SoftLink>
      </div>
    </Section>
  );
}
