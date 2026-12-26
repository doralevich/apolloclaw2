"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

// The Weekly Claw sign-up as a small pop-up (David, Dec 25 2026: "the Weekly Claw is bad there", of
// the footer). A corner card, never a wall: the page behind it stays usable, which is also what Google
// asks of pop-ups on phones. It opens by itself once per visitor, after they have read a while, and
// again only when someone clicks The Weekly Claw in the footer.
const SEEN_KEY = "ac-weekly-claw-seen";
const CONSENT_KEY = "ac-cookie-consent-v2";
const OPEN_EVENT = "weekly-claw-open";
const MIN_SECONDS = 20;
const MIN_SCROLL = 0.4;

// Pages where a visitor is already in the middle of something, or came to read a policy. The signed-in
// app, login and the checkout never render this at all (components/layout/RootShell.tsx).
const QUIET = ["/call-booked", "/contact", "/get-started", "/demo", "/pricing", "/create-an-agent", "/careers", "/privacy", "/terms", "/cookies", "/accessibility"];

export function openNewsletterPopup() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    // Storage is off: act as if it was seen, or it would come back on every page.
    return key === SEEN_KEY ? "1" : null;
  }
}

export function NewsletterPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const quiet = QUIET.some((p) => pathname === p || pathname.startsWith(p + "/"));

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (quiet || open || read(SEEN_KEY)) return;
    let ready = false;
    let chatting = false;
    const check = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      // Wait for the cookie banner to be answered: it sits in the same place.
      if (!ready || chatting || room <= 0 || window.scrollY / room < MIN_SCROLL || !read(CONSENT_KEY)) return;
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setOpen(true);
    };
    const onChat = () => {
      chatting = true;
    };
    const timer = setTimeout(() => {
      ready = true;
      check();
    }, MIN_SECONDS * 1000);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("hero-chat-open", onChat);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", check);
      window.removeEventListener("hero-chat-open", onChat);
    };
  }, [quiet, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <aside
      aria-label="The Weekly Claw newsletter"
      // Left on desktop, because the chat bubble holds the right corner; above the bubble on phones.
      className="fixed inset-x-4 bottom-[96px] z-[55] overflow-hidden rounded-2xl bg-white motion-safe:animate-[fade-up_0.4s_ease-out] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[400px]"
      style={{ border: "1px solid rgba(0,0,0,0.12)", borderTop: "4px solid #E12E30", boxShadow: "0 24px 70px rgba(11,23,41,0.28)" }}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-2 top-2 z-10 flex size-10 items-center justify-center rounded-full text-black transition-colors hover:bg-black/5"
      >
        <X size={20} aria-hidden />
      </button>
      <div className="flex items-end gap-4 pl-6 pr-12 pt-6">
        <div className="min-w-0 flex-1 pb-4">
          <p className="font-heading text-[24px] font-extrabold leading-[1.1] tracking-tight text-black">The Weekly Claw</p>
          <p className="font-body mt-2 text-[16px] leading-[1.45] text-black">AI news for your business, every Monday.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/create-an-agent-how-built.png" alt="" className="h-[104px] w-auto shrink-0" />
      </div>
      <div className="border-t border-black/10 px-6 py-5">
        <NewsletterForm />
        <Link href="/notes" onClick={() => setOpen(false)} className="font-heading mt-4 inline-block text-[15px] font-bold text-black hover:underline">
          Read Past Issues <span aria-hidden style={{ color: "#E12E30" }}>→</span>
        </Link>
      </div>
    </aside>
  );
}
