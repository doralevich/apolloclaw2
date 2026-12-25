import Link from "next/link";

// The slim strip that stands where a page's own question list used to be (Dec 25 2026). The
// questions and their FAQPage markup live on /faq only; `group` is the id of a section there
// (GROUPS in app/faq/page.tsx).
export default function FaqLink({ group, text, dark = false }: { group: string; text: string; dark?: boolean }) {
  return (
    <section style={{ background: dark ? "#101F38" : "#F2F1ED" }}>
      <div className="container mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 py-9 text-center md:px-8">
        <p className="font-body text-[17px]" style={{ color: dark ? "rgba(245,246,248,0.72)" : "#000000" }}>
          {text}
        </p>
        <Link
          href={`/faq#${group}`}
          className="font-heading text-[16px] font-bold transition-opacity hover:opacity-70"
          style={{ color: dark ? "#FFFFFF" : "#000000" }}
        >
          Read the FAQ <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
