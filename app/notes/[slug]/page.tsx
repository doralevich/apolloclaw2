import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LetterBody from "@/components/letters/LetterBody";
import { RED, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";
import { allLetters } from "@/lib/letters";
import { OG_IMAGES, ORG_REF, PERSON_REF, breadcrumbJsonLd, humanDate } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Every issue is built ahead of time from content/letters; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allLetters().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const letter = allLetters().find((l) => l.slug === slug);
  if (!letter) return {};
  const url = `https://apolloclaw.ai/notes/${slug}`;
  return {
    title: { absolute: letter.title.length > 46 ? letter.title : `${letter.title} | Apollo Claw` },
    description: letter.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: letter.title, description: letter.summary, url, publishedTime: letter.date, images: OG_IMAGES },
  };
}

export default async function LetterPage({ params }: Props) {
  const { slug } = await params;
  const letters = allLetters();
  const at = letters.findIndex((l) => l.slug === slug);
  if (at < 0) notFound();
  const letter = letters[at];
  const url = `https://apolloclaw.ai/notes/${slug}`;
  const around = [
    { label: "Earlier", letter: letters[at + 1] },
    { label: "Later", letter: letters[at - 1] },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: letter.title,
      description: letter.summary,
      datePublished: letter.date,
      dateModified: letter.date,
      author: PERSON_REF,
      publisher: ORG_REF,
      mainEntityOfPage: url,
    },
    breadcrumbJsonLd([
      { name: "Home", url: "https://apolloclaw.ai" },
      { name: "Notes from Dave O", url: "https://apolloclaw.ai/notes" },
      { name: letter.title, url },
    ]),
  ];

  return (
    <article className="bg-white" style={{ color: TAN_INK }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header style={{ background: TAN }}>
        <div className="mx-auto max-w-[760px] px-5 py-12 md:py-16">
          <Link href="/notes" className="font-heading text-[15px] font-bold underline-offset-4 hover:underline">
            <span aria-hidden style={{ color: RED }}>←</span> Notes from Dave O
          </Link>
          <h1 className="font-heading mt-6 text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.08] tracking-tight" style={{ textWrap: "balance" }}>
            {letter.title}
          </h1>
          <div className="mt-7 flex items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/david-oralevich.png" alt="" width={48} height={48} className="size-12 rounded-full object-cover object-top" />
            <p className="font-body text-[16px] leading-[1.4]">
              <strong className="block">David Oralevich</strong>
              <span style={{ color: TAN_INK_MUTED }}>
                The Weekly Claw, <time dateTime={letter.date}>{humanDate(letter.date)}</time>
              </span>
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[760px] px-5 py-12 md:py-16">
        <LetterBody blocks={letter.blocks} />

        <nav aria-label="More notes" className="mt-14 grid gap-4 sm:grid-cols-2">
          {around.map(({ label, letter: l }) =>
            l ? (
              <Link key={label} href={`/notes/${l.slug}`} className="group rounded-2xl p-6" style={{ background: TAN, gridColumnStart: label === "Later" ? "-2" : undefined }}>
                <span className="font-body block text-[15px]" style={{ color: TAN_INK_MUTED }}>{label}</span>
                <span className="font-heading mt-1 block text-[18px] font-bold leading-[1.3] underline-offset-4 group-hover:underline">{l.title}</span>
              </Link>
            ) : null,
          )}
        </nav>
      </div>
    </article>
  );
}
