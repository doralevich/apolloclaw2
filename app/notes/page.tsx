import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { RED, Section, TAN, TAN_INK, TAN_INK_MUTED } from "@/components/home/ui";
import { allLetters, type Letter } from "@/lib/letters";
import { OG_IMAGES, breadcrumbJsonLd, humanDate, webPageJsonLd } from "@/lib/seo";

const URL = "https://apolloclaw.ai/notes";
const TITLE = "Notes from Dave O | The Weekly Claw Archive";
const DESCRIPTION =
  "Every issue of The Weekly Claw, David Oralevich's Monday email on what is happening in AI and what it means for business owners.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: OG_IMAGES },
};

const month = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export default function NotesPage() {
  const [latest, ...rest] = allLetters();
  const months = new Map<string, Letter[]>();
  for (const l of rest) months.set(month(l.date), [...(months.get(month(l.date)) ?? []), l]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            { "@context": "https://schema.org", ...webPageJsonLd({ url: URL, name: "Notes from Dave O", dateModified: latest.date }) },
            breadcrumbJsonLd([{ name: "Home", url: "https://apolloclaw.ai" }, { name: "Notes from Dave O", url: URL }]),
          ]),
        }}
      />
      <PageHero title="Notes from" titleAccent="Dave O" description="Every issue of The Weekly Claw, my Monday email on AI and business." />

      <Section bg={TAN}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[3fr_2fr]">
          <Link href={`/notes/${latest.slug}`} className="group block rounded-2xl bg-white p-7 md:p-10" style={{ color: TAN_INK, borderTop: `4px solid ${RED}` }}>
            <span className="font-heading text-[15px] font-bold" style={{ color: RED }}>Latest: {humanDate(latest.date)}</span>
            <h2 className="font-heading mt-3 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.12] tracking-tight" style={{ textWrap: "balance" }}>
              {latest.title}
            </h2>
            <p className="font-body mt-3 max-w-[60ch] text-[18px] leading-[1.6]" style={{ color: TAN_INK_MUTED }}>{latest.summary}</p>
            <span className="font-heading mt-6 inline-block text-[15px] font-bold underline-offset-4 group-hover:underline">
              Read It <span aria-hidden style={{ color: RED }}>→</span>
            </span>
          </Link>
          <div className="rounded-2xl bg-white p-7 md:p-10" style={{ color: TAN_INK }}>
            <h2 className="font-heading text-[24px] font-bold leading-[1.2] tracking-tight">Get the Next One</h2>
            <p className="font-body mb-5 mt-2 text-[17px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>The Weekly Claw, in your inbox every Monday.</p>
            <NewsletterForm />
          </div>
        </div>
      </Section>

      <Section bg="#FFFFFF">
        <div className="flex flex-col gap-12">
          {[...months].map(([name, letters]) => (
            <section key={name} className="grid gap-x-10 gap-y-4 md:grid-cols-[200px_1fr]">
              <h2 className="font-heading text-[20px] font-bold md:pt-5" style={{ color: TAN_INK }}>{name}</h2>
              <ul>
                {letters.map((l) => (
                  <li key={l.slug} style={{ borderTop: "1px solid #DDDDDD" }}>
                    <Link href={`/notes/${l.slug}`} className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[72px_1fr_auto]" style={{ color: TAN_INK }}>
                      <time dateTime={l.date} className="font-body text-[16px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>
                        {new Date(`${l.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}
                      </time>
                      <span>
                        <span className="font-heading block text-[19px] font-bold leading-[1.3] underline-offset-4 group-hover:underline">{l.title}</span>
                        <span className="font-body mt-1 block text-[16px] leading-[1.5]" style={{ color: TAN_INK_MUTED }}>{l.summary}</span>
                      </span>
                      <span aria-hidden className="hidden font-bold sm:block" style={{ color: RED }}>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
