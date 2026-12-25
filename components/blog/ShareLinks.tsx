"use client";

import { useEffect, useState } from "react";
import { Check, Facebook, Link as LinkIcon, Linkedin, Mail } from "lucide-react";

// The share row on every blog post (David, Dec 25 2026), under the title and again after the last
// paragraph. Plain links to each network's own share page: no third-party script or tracking, so
// nothing loads until a reader clicks. The picture and text a network shows come from the post's
// Open Graph tags.

function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

const SHAPE = "inline-flex size-10 items-center justify-center rounded-full border transition-colors";
const TONES = {
  light: `${SHAPE} border-border text-foreground hover:border-primary hover:text-primary`,
  dark: `${SHAPE} border-white/25 text-white hover:border-white hover:bg-white/10`,
};

export function ShareLinks({
  url,
  title,
  tone = "light",
  className = "",
}: {
  url: string;
  title: string;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const button = TONES[tone];
  const outside = { target: "_blank", rel: "noopener noreferrer", className: button };

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard access refused: hand the reader the address to copy themselves.
      window.prompt("Copy this link", url);
    }
  }

  return (
    <div role="group" aria-label="Share this post" className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className={`mr-1 font-body text-sm font-semibold ${tone === "dark" ? "text-white" : "text-foreground"}`}>
        Share
      </span>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} aria-label="Share on LinkedIn" title="LinkedIn" {...outside}>
        <Linkedin className="size-4" fill="currentColor" strokeWidth={0} aria-hidden />
      </a>
      <a href={`https://x.com/intent/post?url=${u}&text=${t}`} aria-label="Share on X" title="X" {...outside}>
        <XMark className="size-3.5" />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} aria-label="Share on Facebook" title="Facebook" {...outside}>
        <Facebook className="size-4" fill="currentColor" strokeWidth={0} aria-hidden />
      </a>
      <a href={`mailto:?subject=${t}&body=${u}`} aria-label="Share by email" title="Email" className={button}>
        <Mail className="size-4" aria-hidden />
      </a>
      <button type="button" onClick={copy} aria-label="Copy link" title="Copy link" className={button}>
        {copied ? <Check className="size-4" aria-hidden /> : <LinkIcon className="size-4" aria-hidden />}
      </button>
      <span role="status" className={`sr-only font-body sm:not-sr-only text-sm ${tone === "dark" ? "text-white/80" : "text-muted-foreground"}`}>
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
