// A post's featured image, which has the post's title printed on it (Donna makes one per post). So
// wherever it shows, it stands in for the title: the heading wraps the image and the alt text is the
// title, and no second title is printed beside it (David, Dec 26 2026: "now there are duplicate titles").
export function PostImage({ url, title, width, eager = false, className = "" }: { url: string; title: string; width: number; eager?: boolean; className?: string }) {
  const src = (w: number) => `${url}?w=${w}&auto=format`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src(width)}
      srcSet={`${src(width)} 1x, ${src(Math.min(width * 2, 1200))} 2x`}
      alt={title}
      width={1200}
      height={627}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`aspect-[1200/627] h-auto w-full object-cover ${className}`}
    />
  );
}
