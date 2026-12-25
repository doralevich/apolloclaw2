import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { LetterBlock } from "@/lib/letters";
import { TAN_INK } from "@/components/home/ui";

/** **bold**, *italic* and [links](url), the only inline marks a letter uses. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const cls = "font-bold underline underline-offset-4";
      return link[2].startsWith("/") ? (
        <Link key={i} href={link[2]} className={cls}>{link[1]}</Link>
      ) : (
        <a key={i} href={link[2]} {...(link[2].startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>{link[1]}</a>
      );
    }
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function LetterBody({ blocks }: { blocks: LetterBlock[] }) {
  return (
    <div className="font-body flex flex-col gap-5 text-[18px] leading-[1.7]" style={{ color: TAN_INK }}>
      {blocks.map((b, i) => {
        if (b.kind === "heading")
          return <h2 key={i} className="font-heading mt-6 text-[26px] font-bold leading-[1.2] tracking-tight">{inline(b.text)}</h2>;
        if (b.kind === "paragraph") return <p key={i}>{inline(b.text)}</p>;
        const List = b.ordered ? "ol" : "ul";
        return (
          <List key={i} className={`flex flex-col gap-2.5 pl-6 ${b.ordered ? "list-decimal" : "list-disc"}`}>
            {b.items.map((item, j) => <li key={j}>{inline(item)}</li>)}
          </List>
        );
      })}
    </div>
  );
}
