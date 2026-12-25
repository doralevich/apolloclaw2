"use client";

import { useId, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// Posts to /api/subscribe, which subscribes the address to the Sendy list "Apollo Claw: The AI Edge". This is
// the real signup, not a placeholder. Shown in components/layout/NewsletterPopup.tsx
// and on /notes, on white.
export function NewsletterForm() {
  // The letters page can show this and the pop-up at once, so the field id is per copy.
  const id = useId();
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
      <p role="status" className="font-body text-[16px] font-semibold text-black">
        You&apos;re in. Look out for The Weekly Claw.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-2">
        <label htmlFor={id} className="sr-only">
          Email address for The Weekly Claw
        </label>
        {/* 16px on phones, or iOS zooms the page when the field is tapped. */}
        <input
          id={id}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          required
          disabled={status === "loading"}
          className="font-body h-11 min-w-0 flex-1 rounded-lg border border-black/25 bg-white px-3.5 text-[16px] text-black outline-none placeholder:text-black/50 focus:border-black"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="font-body h-11 shrink-0 rounded-lg px-5 text-[14px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ background: "#D72B2B" }}
        >
          {status === "loading" ? "Joining…" : "Join"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="font-body mt-2 text-[14px]" style={{ color: "#B42318" }}>
          {errorMsg}
        </p>
      )}
    </form>
  );
}
