import Link from "next/link";
import { sanityClient } from "@/lib/sanity";
import { RECENT_POSTS_QUERY } from "@/lib/sanity-queries";
import { isBlogMerged } from "@/lib/blog-triage";
import { PostImage, titleCard } from "@/components/blog/PostImage";
import { H2, Section, SoftLink, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";

// From the Blog (David, Dec 25 2026): the three newest posts, back on the home page after the
// agents. Each card is the post's image, which carries the title, then its excerpt and date (Dec 26
// 2026). Same published filter as /blog (RECENT_POSTS_QUERY), and merged posts are skipped because
// they 301 elsewhere. If Sanity is unreachable or has no posts, the section renders nothing, so the
// home page never shows an empty shelf or breaks on a CMS outage.

type Post = {
  _id: string;
  title: string;
  slug?: { current?: string };
  publishedAt?: string;
  excerpt?: string;
  image?: string;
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
  // Pictures only when every card has one, so the row never mixes the two.
  const cards = posts.map((p) => ({ ...p, card: titleCard(p.image) }));
  const withImages = cards.every((p) => p.card);

  return (
    <Section bg="#FFFFFF">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <H2 light>Guides for Putting AI to Work.</H2>
        <SoftLink light href="/blog">
          See All Posts →
        </SoftLink>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {cards.map(({ card, ...post }) => (
          <Link key={post._id} href={`/blog/${post.slug?.current}`} className="group block" style={{ textDecoration: "none" }}>
            <h3
              className="font-heading text-[1.25rem] font-bold leading-[1.3] underline-offset-4 group-hover:underline"
              style={{ color: TAN_INK, textWrap: "balance" }}
            >
              {withImages && card ? (
                <PostImage url={card} title={post.title} width={600} className="rounded-xl transition-opacity group-hover:opacity-90" />
              ) : (
                post.title
              )}
            </h3>
            {post.excerpt && (
              <p className="font-body mt-4 line-clamp-3 text-[17px] leading-[1.55]" style={{ color: TAN_INK }}>{post.excerpt}</p>
            )}
            <p className="font-body mt-2 text-[14px]" style={{ color: TAN_INK_MUTED }}>
              {humanDate(post.publishedAt)}
            </p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
