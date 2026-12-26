// A post's featured image, which has the post's title printed on it (Donna makes one per post). So
// wherever it shows, it stands in for the title: the heading wraps the image and the alt text is the
// title, and no second title is printed beside it (David, Dec 26 2026: "now there are duplicate titles").

/** Width and height from a Sanity asset URL ("...-1200x627.png"). */
function imageSize(url: string): { width: number; height: number } | null {
  const m = url.match(/-(\d+)x(\d+)\.\w+$/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}

/** The image when it is a title card, which is always wide. A square picture (the College Agent logo)
 *  has no title on it, so that post keeps its written heading and shows no header image. */
export function titleCard(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  const size = imageSize(url);
  return size && size.width / size.height > 1.5 ? url : undefined;
}

export function PostImage({ url, title, width, eager = false, className = "" }: { url: string; title: string; width: number; eager?: boolean; className?: string }) {
  const src = (w: number) => `${url}?w=${w}&fit=max&auto=format`;
  const size = imageSize(url) ?? { width: 1200, height: 627 };
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src(width)}
      srcSet={`${src(width)} 1x, ${src(width * 2)} 2x`}
      alt={title}
      width={size.width}
      height={size.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`h-auto w-full ${className}`}
    />
  );
}
