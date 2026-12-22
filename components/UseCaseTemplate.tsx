import ScrollReveal from "@/components/ScrollReveal";
import AgentHero from "@/components/AgentHero";
import { CheckCircle } from "lucide-react";
import { ORG_REF } from "@/lib/seo";

interface UseCase {
  /** No longer rendered. Hero banners carry no category tag per David's call. */
  label: string;
  title: string;
  subtitle: string;
  description: string;
  challenges: string[];
  solutions: { title: string; desc: string }[];
  results: string[];
  /** No longer rendered. Hero banners carry no sub-brand wordmark per David's call. */
  logo?: { name: string; accent: string };
  /** OPT IN to the agent-branded hero the standalone sites use: the agent's own colour and
   *  mascot, a badge, a brand-coloured punch line and a Build My Agent button.
   *
   *  Opt-in rather than automatic because this template also serves pages with no agent behind
   *  them - receptionist and hr are functions, not products, and have no site, no mascot and no
   *  /build funnel to send anybody to. Those keep the plain centred hero. */
  agent?: { typeId: string; buildSlug?: string; badge: string; punch: string };
}

// Hero is headline + description only: no category pill, no sub-brand wordmark.
//
// `path` (Dec 21, 2026, AEO brief): the page's own path, for a Service node that names Apollo Claw
// as the provider by reference (lib/seo.ts ORG_REF). The agent and industry pages built on this
// template had none, while the hand-built ones did. Optional, so a page without it renders as
// before.
export default function UseCaseTemplate({ uc, path }: { uc: UseCase; path?: string }) {
  const service = path
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `https://apolloclaw.ai${path}#service`,
        name: `${uc.title} ${uc.subtitle}`,
        description: uc.description,
        provider: ORG_REF,
        url: `https://apolloclaw.ai${path}`,
        areaServed: "United States",
      }
    : null;
  return (
    <>
      {service && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />}
      {/* HERO - the agent's own brand when there is one, plain dark navy otherwise */}
      {uc.agent ? (
        <AgentHero
          agentTypeId={uc.agent.typeId}
          buildSlug={uc.agent.buildSlug}
          badge={uc.agent.badge}
          title={<>{uc.title} {uc.subtitle}</>}
          punch={uc.agent.punch}
          sub={uc.description}
        />
      ) : (
        <section
          style={{ background: "#0B1729", color: "#ffffff" }}
          className="relative overflow-hidden"
        >
          {/* grid overlay */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              pointerEvents: "none",
            }}
          />
          {/* red glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "-20%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "70%",
              height: "120%",
              background:
                "radial-gradient(ellipse at center, rgba(215,43,43,0.10) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />
          <div className="container mx-auto px-5 md:px-8 py-10 md:py-14 text-center max-w-7xl relative z-10">
            <h1
              className="font-display leading-[1.05] tracking-tight"
              style={{
                fontSize: "clamp(32px, 4.4vw, 56px)",
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
                textWrap: "balance",
              }}
            >
              {uc.title}{" "}
              <span style={{ color: "#D72B2B" }}>{uc.subtitle}</span>
            </h1>
            <p
              className="font-body"
              style={{
                fontSize: "clamp(15px, 1.15vw, 18px)",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.7)",
                margin: "16px auto 0",
              }}
            >
              {uc.description}
            </p>
            <div style={{ marginTop: 24 }}>
              <a
                href="https://cal.com/therealdaveo/dbdo-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-bold uppercase transition-all hover:brightness-110"
                style={{
                  background: "#D72B2B",
                  color: "#ffffff",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  padding: "14px 30px",
                  borderRadius: 4,
                  textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(215,43,43,0.35)",
                }}
              >
                Book a Discovery Call
              </a>
            </div>
          </div>
        </section>
      )}

      {/* CHALLENGES - cream */}
      <section style={{ background: "#F2F1ED", color: "#1A1A1A" }} className="relative overflow-hidden">
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-24 max-w-7xl">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span
                className="inline-block font-mono uppercase mb-4"
                style={{ fontSize: 11, letterSpacing: "0.16em", color: "#888888" }}
              >
                [ The Problem ]
              </span>
              <h2
                className="font-display leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(28px, 3.6vw, 44px)", fontWeight: 800, color: "#1A1A1A", margin: 0 }}
              >
                The Daily <span style={{ color: "#D72B2B" }}>Challenges</span>
              </h2>
            </div>
          </ScrollReveal>

          <style>{`
            #uc-challenges-grid {
              display: grid;
              gap: 14px;
              grid-template-columns: 1fr;
            }
            @media (min-width: 768px) {
              #uc-challenges-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
            }
            .uc-challenge-card {
              background: #FFFFFF;
              border: 1px solid rgba(0,0,0,0.07);
              border-radius: 10px;
              padding: 18px 20px;
              display: flex;
              align-items: flex-start;
              gap: 12px;
              transition: border-color 0.18s;
            }
            .uc-challenge-card:hover { border-color: rgba(215,43,43,0.3); }
          `}</style>

          <div id="uc-challenges-grid">
            {uc.challenges.map((c, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="uc-challenge-card">
                  <span
                    style={{
                      color: "#D72B2B",
                      fontWeight: 700,
                      fontSize: 16,
                      lineHeight: 1,
                      marginTop: 2,
                      flexShrink: 0,
                    }}
                  >
                    →
                  </span>
                  <p className="font-body" style={{ fontSize: 14.5, lineHeight: 1.6, color: "#333333", margin: 0 }}>
                    {c}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS - dark navy */}
      <section style={{ background: "#0B1729", color: "#ffffff" }} className="relative overflow-hidden">
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(215,43,43,0.08) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-24 max-w-7xl relative z-10">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span
                className="inline-block font-mono uppercase mb-4"
                style={{ fontSize: 11, letterSpacing: "0.16em", color: "rgba(255,255,255,0.5)" }}
              >
                [ The Solution ]
              </span>
              <h2
                className="font-display leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(28px, 3.6vw, 44px)", fontWeight: 800, color: "#ffffff", margin: 0 }}
              >
                How Apollo[Claw] <span style={{ color: "#D72B2B" }}>Helps</span>
              </h2>
            </div>
          </ScrollReveal>

          <style>{`
            #uc-solutions-grid {
              display: grid;
              gap: 20px;
              grid-template-columns: 1fr;
            }
            @media (min-width: 768px) {
              #uc-solutions-grid { grid-template-columns: repeat(3, 1fr); gap: 24px; }
            }
            .uc-solution-card {
              background: rgba(255,255,255,0.03);
              border: 1px solid rgba(255,255,255,0.08);
              border-radius: 12px;
              padding: 24px 22px;
              transition: border-color 0.18s, background 0.18s;
            }
            .uc-solution-card:hover {
              border-color: rgba(215,43,43,0.4);
              background: rgba(255,255,255,0.05);
            }
          `}</style>

          <div id="uc-solutions-grid">
            {uc.solutions.map((s, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="uc-solution-card">
                  <div style={{ width: 28, height: 3, background: "#D72B2B", borderRadius: 2, marginBottom: 16 }} />
                  <h3
                    className="font-display"
                    style={{ fontSize: 17, fontWeight: 800, color: "#ffffff", margin: "0 0 10px", letterSpacing: "-0.01em" }}
                  >
                    {s.title}
                  </h3>
                  <p className="font-body" style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.65)", margin: 0 }}>
                    {s.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS - cream */}
      <section style={{ background: "#FAFAF7", color: "#1A1A1A" }} className="relative overflow-hidden">
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-24 max-w-7xl">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span
                className="inline-block font-mono uppercase mb-4"
                style={{ fontSize: 11, letterSpacing: "0.16em", color: "#888888" }}
              >
                [ The Outcome ]
              </span>
              <h2
                className="font-display leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(28px, 3.6vw, 44px)", fontWeight: 800, color: "#1A1A1A", margin: 0 }}
              >
                What You <span style={{ color: "#D72B2B" }}>Get Back</span>
              </h2>
            </div>
          </ScrollReveal>

          <style>{`
            #uc-results-grid {
              display: grid;
              gap: 14px;
              grid-template-columns: 1fr;
            }
            @media (min-width: 768px) {
              #uc-results-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
            }
          `}</style>

          <div id="uc-results-grid">
            {uc.results.map((r, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: 10,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                  }}
                >
                  <CheckCircle size={18} color="#D72B2B" strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
                  <p className="font-body" style={{ fontSize: 14.5, lineHeight: 1.6, color: "#333333", margin: 0 }}>
                    {r}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
