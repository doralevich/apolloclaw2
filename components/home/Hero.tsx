import { NAVY, TextureBackground } from "@/components/home/ui";
import { HeroRotator } from "@/components/home/HeroRotator";
import { HOME_AGENTS } from "@/components/home/agents";

// The dark navy hero: one agent at a time, robot and words changing together. See HeroRotator.
export function Hero() {
  return (
    <section style={{ background: NAVY }} className="relative overflow-hidden">
      <TextureBackground />
      <div className="container relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <HeroRotator slides={HOME_AGENTS.map(({ label, hero, to, robot }) => ({ label, hero, to, robot }))} />
      </div>
    </section>
  );
}
