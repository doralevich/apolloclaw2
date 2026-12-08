import "server-only";
import { agent37 } from "@/lib/agent37";

// "The 'openclaw' harness is not available on this instance."
//
// That sentence comes from the instance's own Agents API (POST /v1/responses on the box), not from
// this app: the box is up and answering, but the OpenClaw runtime behind it is not. Our chat route
// passes it through verbatim. The box being "running" in the hosting API says nothing about it, and
// neither does any table here, so until now finding out why meant guessing (Dec 8, 2026: David hit
// it on a December box that no admin action had touched).
//
// This reads the box and reports what a person needs to tell the causes apart:
//   - is an OpenClaw process running at all (crashed, or never started)
//   - does openclaw.json parse (a bad edit stops the gateway from starting)
//   - disk and memory (a full disk or an out-of-memory kill stops it too)
//   - the newest OpenClaw log lines, which usually name the reason outright
//
// READ-ONLY. It changes nothing on the box. Recovery stays with the existing actions (Revert
// defaults removes our config keys and restarts; Resize gives a small box more room).
//
// SECRETS. Logs and process command lines can carry tokens. Everything is masked on the box
// before it leaves, and again here, so the response is safe to paste into a chat or a ticket.

export const RUNTIME_CHECK_SCRIPT = [
  "# apolloclaw-runtime-check",
  'ROOT="${OPENCLAW_STATE_DIR:-/home/node/.openclaw}"',
  // Token-shaped strings only; quotes inside a sed program in a JS string are not worth the risk.
  // The fuller mask (token=..., key: ...) runs on our side, below.
  "mask() { sed -E 's/(sk-[A-Za-z0-9_-]{4})[A-Za-z0-9_-]+/\\1***/g; s/[A-Za-z0-9_-]{32,}/***/g'; }",
  'echo "== whoami"; id -un 2>/dev/null; uptime 2>/dev/null',
  'echo "== state dir"; [ -d "$ROOT" ] && echo "$ROOT" || echo "MISSING $ROOT"',
  'echo "== disk"; df -h / "$ROOT" 2>/dev/null',
  'echo "== memory"; free -m 2>/dev/null || head -3 /proc/meminfo',
  // This script's own shell carries the word "openclaw" in its text, so it would count itself as
  // a running runtime on a box whose runtime is down. The marker on the first line lets it skip
  // itself (and the subshells it spawns, which inherit the same command line).
  'echo "== openclaw processes"; n=0; g=0; for p in /proc/[0-9]*; do c=$(tr "\\0\\n" "  " < "$p/cmdline" 2>/dev/null); case "$c" in *apolloclaw-runtime-check*) ;; *openclaw*) n=$((n+1)); case "$c" in *openclaw-gateway*|*"openclaw gateway"*) g=$((g+1));; esac; echo "${p#/proc/} $(echo "$c" | cut -c1-160 | mask)";; esac; done; echo "count=$n"; echo "gateway=$g"',
  'echo "== config"; node -e \'const f=process.argv[1];try{const s=require("fs").readFileSync(f,"utf8");const c=JSON.parse(s);console.log("valid JSON, "+s.length+" bytes, keys: "+Object.keys(c).join(", "))}catch(e){console.log("INVALID: "+String(e.message).slice(0,300))}\' "$ROOT/openclaw.json" 2>&1',
  'echo "== listening"; (ss -ltn 2>/dev/null || netstat -ltn 2>/dev/null) | head -15',
  'echo "== logs"; for f in $(ls -t "$ROOT"/logs/*.log "$ROOT"/*.log /tmp/openclaw*/*.log /tmp/openclaw*.log 2>/dev/null | head -3); do echo "--- $f"; tail -n 40 "$f" | cut -c1-300 | mask; done',
  'echo "== end"',
].join("\n");

export type RuntimeCheck = {
  /** Plain-language reading of the sections, most likely cause first. Empty if nothing stood out. */
  findings: string[];
  /** Raw section text, masked, keyed by section name ("disk", "config", "logs"...). */
  sections: Record<string, string>;
  /** Set when the box could not be read at all. */
  error?: string;
};

/** Mask anything token-shaped, again, after it reaches us. */
function mask(text: string): string {
  return text
    .replace(/(sk-[A-Za-z0-9_-]{4})[A-Za-z0-9_-]+/g, "$1***")
    .replace(/((?:token|key|secret|password|authorization)["' :=]+)[^"' ,}]+/gi, "$1***")
    .replace(/[A-Za-z0-9_-]{32,}/g, "***");
}

function split(stdout: string): Record<string, string> {
  const out: Record<string, string> = {};
  let name = "";
  for (const line of stdout.split("\n")) {
    const m = /^== (.+)$/.exec(line);
    if (m) {
      name = m[1];
      out[name] = "";
    } else if (name) {
      out[name] += (out[name] ? "\n" : "") + line;
    }
  }
  delete out.end;
  return out;
}

function read(sections: Record<string, string>): string[] {
  const findings: string[] = [];
  const procs = sections["openclaw processes"] ?? "";
  // The gateway is the process the chat goes through; matched by name the way lib/gateway-chat.ts
  // finds it. Other OpenClaw processes are listed for context but do not answer chat.
  const gateways = Number(/gateway=(\d+)/.exec(procs)?.[1] ?? "-1");
  if (gateways === 0) findings.push("No OpenClaw gateway process is running: the runtime crashed or never started. The log section below usually says why.");
  if (/^INVALID/m.test(sections.config ?? "")) findings.push("openclaw.json does not parse, so the gateway cannot start. Revert defaults, or restore the file from its backup.");
  if (/^MISSING/m.test(sections["state dir"] ?? "")) findings.push("The OpenClaw state directory is missing: this box may not be running the OpenClaw image.");
  // A filesystem at 95% or more: OpenClaw cannot write its state, sessions or logs.
  for (const m of (sections.disk ?? "").matchAll(/(\d{2,3})%\s+(\S+)\s*$/gm)) {
    if (Number(m[1]) >= 95) findings.push(`Disk ${m[2]} is ${m[1]}% full. A full disk stops the runtime; Resize gives the box more room.`);
  }
  const avail = /Mem:\s+(\d+)\s+\d+\s+\d+\s+\d+\s+\d+\s+(\d+)/.exec(sections.memory ?? "");
  if (avail && Number(avail[2]) < 200) findings.push(`Only ${avail[2]} MB of memory is available. The runtime may be getting killed for memory; Resize to a larger size.`);
  if (/out of memory|heap limit|ENOSPC|EACCES|Invalid config|config.*invalid|unknown key|failed to start|EADDRINUSE/i.test(sections.logs ?? "")) {
    findings.push("The log names an error (out of memory, disk full, permissions, a bad config key or a port clash): see the log section.");
  }
  return findings;
}

/** The script's output, masked, split into sections and read into findings. Pure, for testing. */
export function readRuntimeOutput(stdout: string): RuntimeCheck {
  const sections = split(mask(stdout));
  return { findings: read(sections), sections };
}

/** Read why an instance's OpenClaw runtime is down. Never throws; a box that cannot be read says so. */
export async function checkRuntime(agentId: string): Promise<RuntimeCheck> {
  try {
    const { stdout } = await agent37.exec(agentId, RUNTIME_CHECK_SCRIPT);
    return readRuntimeOutput(stdout);
  } catch (err) {
    return { findings: [], sections: {}, error: `Could not read the box: ${mask((err as Error).message)}` };
  }
}
