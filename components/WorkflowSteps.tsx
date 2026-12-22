// A numbered walk through one job, start to finish, in the same timeline style as "The Process"
// on the law firms hub. Used by the legal pages so each one shows what the agent does in order.

const NAVY = "#0B1729";
const RED = "#D72B2B";

export type Workflow = {
  heading: string;
  intro: string;
  steps: { title: string; desc: string }[];
};

export default function WorkflowSteps({ heading, intro, steps, background }: Workflow & { background: string }) {
  return (
    <section style={{ background }} className="py-20">
      <div className="container mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center mb-14">
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: RED }}>The Workflow</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: NAVY }}>{heading}</h2>
          <p className="font-body text-lg leading-relaxed" style={{ color: "rgba(11,23,41,0.65)" }}>{intro}</p>
        </div>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-8">
              <div className="flex flex-col items-center">
                <div aria-hidden className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold" style={{ background: NAVY, color: "#fff" }}>{i + 1}</div>
                {i < steps.length - 1 && <div className="w-[1px] flex-1 my-1" style={{ background: "rgba(11,23,41,0.12)" }} />}
              </div>
              <div className="pb-8">
                <h3 className="font-display text-xl font-bold mb-2" style={{ color: NAVY }}>{s.title}</h3>
                <p className="font-body text-base leading-relaxed" style={{ color: "rgba(11,23,41,0.6)" }}>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
