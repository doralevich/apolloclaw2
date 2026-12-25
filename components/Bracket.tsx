import { RED } from "@/components/home/ui";

// The logo's bracket, drawn large enough for a robot to stand in. Goes inside a relative box.
export function Bracket({ side, color = RED }: { side: "left" | "right"; color?: string }) {
  const edge = side === "left" ? { left: 0, borderRight: "none" } : { right: 0, borderLeft: "none" };
  return (
    <span
      aria-hidden
      className="absolute bottom-10 top-6 w-[52px] border-[12px] md:bottom-14 md:top-20 md:w-[76px] md:border-[18px]"
      style={{ borderColor: color, ...edge }}
    />
  );
}
