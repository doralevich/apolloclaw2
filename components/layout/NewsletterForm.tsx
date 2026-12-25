"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

// Posts to /api/subscribe, which subscribes the address to the Sendy list "Apollo Claw: The AI Edge". This is
// the real signup, not a placeholder. Sits small under Let's Talk in the footer (David, Dec 25 2026),
// hence the dark-background styling.
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        // Someone already on the list is not a new lead.
        if (!data.alreadySubscribed) trackEvent("generate_lead", { form_name: "newsletter" });
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="font-body text-[13.5px] font-semibold" style={{ color: "#FFFFFF" }}>
        You&apos;re in. Look out for The Weekly Claw.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex rounded border focus-within:border-white" style={{ borderColor: "rgba(255,255,255,0.3)" }}>
        <label htmlFor="weekly-claw-email" className="sr-only">
          Email address for The Weekly Claw
        </label>
        {/* 16px on phones, or iOS zooms the page when the field is tapped. */}
        <input
          id="weekly-claw-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          required
          disabled={status === "loading"}
          className="font-body min-w-0 flex-1 bg-transparent px-3 py-2 text-[16px] text-white outline-none placeholder:text-white/60 sm:text-[13.5px]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="font-body shrink-0 px-3 text-[13px] font-bold text-white transition-opacity hover:opacity-70 disabled:opacity-60"
        >
          {status === "loading" ? "Joining…" : "Join"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-2 text-xs" style={{ color: "#FF8A8B" }}>
          {errorMsg}
        </p>
      )}
    </form>
  );
}
