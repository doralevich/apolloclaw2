import { Children, Fragment, createElement, type ReactNode } from "react";

/** Links inside a blog post's own text (Dec 30, 2026).
 *
 *  Twelve posts had a link typed into Sanity as Markdown, "[Schedule a discovery call](/contact)",
 *  which Portable Text prints literally. One pointed at a retired Calendly page. The blog renders
 *  those as real links, and anything that books a call goes to /book, the only page that counts a
 *  booking. */

const MARKDOWN_LINK = /\[([^\]\n]+)\]\(([^()\s]+)\)/g;
const OLD_CALENDAR = /^https?:\/\/(?:[\w-]+\.)*(?:calendly\.com|cal\.com)\/therealdaveo(?:[/?#]|$)/i;
const BOOKS_A_CALL = /\b(?:book|schedule)\b.*\bcall\b/i;

const LINK_CLASS = "text-primary underline hover:no-underline";

/** Where a link in a post goes: our old calendar pages to /book, a site path or web address as
 *  written, and null for anything else, so typed text can never become a script link. */
export function postHref(href: string | undefined): string | null {
  const url = (href ?? "").trim();
  if (OLD_CALENDAR.test(url)) return "/book";
  return /^(?:https?:\/\/|\/(?![/\\])|#|mailto:|tel:)/i.test(url) ? url : null;
}

/** A post link: pages on this site open in place, other sites in a tab of their own. */
export function postLink(href: string | undefined, children: ReactNode, key?: string): ReactNode {
  const to = postHref(href);
  if (!to) return createElement(Fragment, { key }, children);
  const outside = /^https?:/i.test(to) ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return createElement("a", { key, href: to, className: LINK_CLASS, ...outside }, children);
}

function linkText(text: string): ReactNode {
  const out: ReactNode[] = [];
  let from = 0;
  for (const m of text.matchAll(MARKDOWN_LINK)) {
    const [whole, label, href] = m;
    if (!postHref(href)) continue;
    // The retired calendar's label promised a 20-minute call, so it takes the site's own wording.
    const old = OLD_CALENDAR.test(href);
    const to = href === "/contact" && BOOKS_A_CALL.test(label) ? "/book" : href;
    out.push(text.slice(from, m.index), postLink(to, old ? "Book a Discovery Call" : label, `l${m.index}`));
    from = m.index + whole.length;
  }
  return out.length ? createElement(Fragment, null, ...out, text.slice(from)) : text;
}

/** A block's children, with any Markdown link left in the plain text made a real link. */
export function withLinks(children: ReactNode): ReactNode {
  return Children.map(children, (c) => (typeof c === "string" ? linkText(c) : c));
}
