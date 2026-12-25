"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Harvey's morning briefing from Donna on Telegram, a 46-second phone recording (David, Oct 4
// 2026), playing on the page in a phone frame. It has no sound and reads at phone size, so it
// starts on its own when scrolled to and stops when scrolled away. Visitors who ask for reduced
// motion get the still frame and press play themselves; everyone gets the pause button.
export default function BriefingVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  // Set once the visitor pauses, so scrolling back does not restart what they stopped.
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stopped.current) video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[44px] border-[10px]"
      style={{ borderColor: "#0B1729", background: "#0B1729", boxShadow: "0 40px 90px rgba(11,23,41,0.28)" }}
    >
      {/* MP4 first (Safari, Chrome, Edge); the WebM is for browsers without an H.264 decoder. */}
      <video
        ref={ref}
        poster="/video/donna-briefing-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Donna, an Apollo Claw agent, gives Harvey his morning briefing on Telegram"
        className="block w-full rounded-[34px]"
        style={{ aspectRatio: "9 / 16" }}
      >
        <source src="/video/donna-briefing.mp4" type="video/mp4" />
        <source src="/video/donna-briefing.webm" type="video/webm" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the video" : "Play the video"}
        className="absolute bottom-[72px] right-4 inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-opacity hover:opacity-90"
        style={{ background: "rgba(11,23,41,0.78)" }}
      >
        {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
      </button>
    </div>
  );
}
