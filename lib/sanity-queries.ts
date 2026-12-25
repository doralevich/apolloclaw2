// Which posts are live (AEO brief, Dec 21, 2026). One rule for every query that reads posts: the
// list, the home strip, the post page, the static params and the sitemap. Before this, only the
// list and the home strip checked publishedAt, so a scheduled post was reachable by its URL and
// listed in the sitemap before its day; and a post with no publishedAt (two live ones) failed the
// list's check and dropped out. A missing publishedAt now means "published when created".
//
// Scheduled posts (publishedAt in the future, 09:00Z) stay out until then. The post page caches for
// an hour (revalidate), so a post can take up to an hour after its time to appear.
const LIVE = `coalesce(publishedAt, _createdAt) <= now()`;
const PUBLISHED_AT = `"publishedAt": coalesce(publishedAt, _createdAt)`;

export const POSTS_QUERY = `*[_type == "post" && ${LIVE}] | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  title,
  slug,
  ${PUBLISHED_AT},
  author,
  category,
  excerpt,
  featuredImage {
    asset->{_id, url},
    alt
  }
}`;

// The home page's newest posts (HomeBlog shows three). Same published filter and order as
// POSTS_QUERY, sliced in the query so the home page never pulls the whole archive; six, so three
// remain after HomeBlog skips merged posts.
export const RECENT_POSTS_QUERY = `*[_type == "post" && ${LIVE}] | order(coalesce(publishedAt, _createdAt) desc)[0...6] {
  _id,
  title,
  slug,
  ${PUBLISHED_AT},
  category,
  excerpt,
  "image": featuredImage.asset->url
}`;

// A future-dated post is null here, so the page returns 404 until its day.
// summary and faqs are optional fields Donna fills in (AEO brief): the summary renders under the
// H1 and is the schema description; faqs render under the article with FAQPage markup.
export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug && ${LIVE}][0] {
  _id,
  _updatedAt,
  title,
  slug,
  ${PUBLISHED_AT},
  summary,
  faqs[] { question, answer },
  author,
  category,
  excerpt,
  featuredImage {
    asset->{_id, url},
    alt
  },
  body[] {
    ...,
    _type == "image" => {
      ...,
      asset->{_id, url}
    }
  },
  seoTitle,
  seoDescription
}`;

export const ALL_POST_SLUGS_QUERY = `*[_type == "post" && ${LIVE}] { "slug": slug.current }`;

/** For the sitemap: live posts only, dated by their last edit. */
export const SITEMAP_POSTS_QUERY = `*[_type == "post" && ${LIVE}] { "slug": slug.current, _updatedAt }`;
