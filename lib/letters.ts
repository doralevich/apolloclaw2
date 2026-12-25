import fs from "node:fs";
import path from "node:path";

// Notes from Dave O: every issue of The Weekly Claw as a page (David, Dec 25 2026: "a history of all of
// the newsletters we've ever done"). One markdown file per issue in content/letters, named
// <send date>-<url slug>.md. To add an issue, add a file: the index, the sitemap and the previous and next
// links all read this folder. The markdown is deliberately small: "## " headings, paragraphs, "- " and
// "1. " lists, **bold**, *italic* and [links](url). Read at build time only.
const DIR = path.join(process.cwd(), "content/letters");

export type LetterBlock =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] };

export type Letter = { slug: string; date: string; title: string; summary: string; blocks: LetterBlock[] };

function parseBody(body: string): LetterBlock[] {
  return body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .flatMap((chunk): LetterBlock[] => {
      if (chunk.startsWith("## ")) {
        const [first, ...rest] = chunk.split("\n");
        const heading: LetterBlock = { kind: "heading", text: first.slice(3).trim() };
        return rest.length ? [heading, ...parseBody(rest.join("\n"))] : [heading];
      }
      const lines = chunk.split("\n").map((l) => l.trim());
      const marker = lines.every((l) => l.startsWith("- ")) ? /^- / : lines.every((l) => /^\d+\. /.test(l)) ? /^\d+\. / : null;
      if (marker) return [{ kind: "list", ordered: marker.source !== "^- ", items: lines.map((l) => l.replace(marker, "")) }];
      return [{ kind: "paragraph", text: lines.join(" ") }];
    });
}

function parseLetter(file: string): Letter {
  const name = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/.exec(file);
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const parts = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if (!name || !parts) throw new Error(`content/letters/${file}: expected <date>-<slug>.md with a title and summary on top`);
  const field = (key: string) => {
    const value = new RegExp(`^${key}: (.+)$`, "m").exec(parts[1])?.[1].trim().replace(/^"([\s\S]*)"$/, "$1");
    if (!value) throw new Error(`content/letters/${file}: no ${key}`);
    return value;
  };
  return { date: name[1], slug: name[2], title: field("title"), summary: field("summary"), blocks: parseBody(parts[2]) };
}

let cache: Letter[] | undefined;

/** Every issue, latest first. */
export function allLetters(): Letter[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parseLetter)
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}
