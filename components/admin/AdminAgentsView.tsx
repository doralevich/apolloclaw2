"use client";

import { useCallback, useEffect, useState } from "react";
import { Clock, CornerDownRight, DoorOpen, ExternalLink, Gauge, Link2, RotateCcw, Sparkles, Trash2, Users, Wrench } from "lucide-react";
import { timezoneOptions } from "@/config/timezones";
import { INSTANCE_SIZES, instanceSizeId, runtimeForTemplate, type InstanceSizeId } from "@/config/agents";
import { openWorkspaceInApolloClaw } from "@/components/admin/workspace-instances";
import { SecondAgentDialog } from "@/components/admin/SecondAgentDialog";
import { TwoAgentLabButton } from "@/components/admin/TwoAgentLab";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { formatDate, statusVariant } from "@/lib/format";
import { AGENT_TYPES, getAgentType, LICENSE_AGENT_TYPE_ID } from "@/config/agent-types";
import type { AdminAgentOverview, AdminWorkspaceSummary } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Agents — everything that exists, in the database or in Agent37, in one list.
//
// The two systems drift: an instance deleted in the Agent37 dashboard leaves a GHOST row that
// answers "Instance not found" to every button in the product, and a swept database row whose
// VPS delete was missed leaves an ORPHAN instance that nothing shows but hosting still runs.
// Both burned an afternoon each before this page existed. The presence badge names the case,
// and one Delete handles all of them - it removes whichever halves exist.
//
// Cards grouped by workspace rather than a table, per David: each workspace is a section with
// its main agents as full cards and member-seat agents nested beneath them - so "whose seat is
// that" is visible in the shape of the page, not deduced from a column.

const PRESENCE: Record<
  AdminAgentOverview["presence"],
  { label: string; variant: "success" | "warning" | "destructive" | "muted"; hint: string }
> = {
  ok: { label: "in sync", variant: "success", hint: "Database row and Agent37 instance both exist." },
  ghost: {
    label: "no instance",
    variant: "destructive",
    hint: "Database row with no Agent37 instance behind it - the product shows an agent that answers \"Instance not found\". Delete purges the row.",
  },
  orphan: {
    label: "orphan instance",
    variant: "warning",
    hint: "Agent37 instance with no database row - invisible in the product but still hosted. Delete removes the instance.",
  },
  unattributed: {
    label: "unattributed",
    variant: "muted",
    hint: "Agent37 instance with no database row here and no app stamp. This Agent37 account is shared with the College Agent, and this box predates the stamp, so it may belong to that app - do not delete it unless you know it is ours. Adopt it to give it a home here.",
  },
  external: {
    label: "The College Agent",
    variant: "muted",
    hint: "Provisioned by thecollegeagent.ai on the Agent37 account we share with it. Listed here because this page is the source of truth for the whole fleet - but it is read-only: that app owns the box, and its student records live in a different database this one cannot read.",
  },
  unknown: { label: "unverified", variant: "muted", hint: "Agent37 could not be reached to compare." },
};

// The fleet filter: one bucket per state that matters, plus "all". Trash is its own bucket, so a
// trashed agent never also counts as running/ghost. External (College Agent) boxes show only under
// "all" - they are reference, not something to act on here.
type FleetFilter = "all" | "ok" | "ghost" | "orphan" | "trash";

const FILTERS: { key: FleetFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ok", label: "Running" },
  { key: "ghost", label: "No instance" },
  { key: "orphan", label: "Orphan" },
  { key: "trash", label: "In trash" },
];

function matchesFilter(a: AdminAgentOverview, f: FleetFilter): boolean {
  const trashed = Boolean(a.deleted_at);
  switch (f) {
    case "all":
      return true;
    case "trash":
      return trashed;
    case "ok":
      return !trashed && a.presence === "ok";
    case "ghost":
      return !trashed && a.presence === "ghost";
    case "orphan":
      return !trashed && (a.presence === "orphan" || a.presence === "unattributed");
  }
}

// Sort key: the states that need a human first, healthy in the middle, the other product's boxes
// and trash last.
function severity(a: AdminAgentOverview): number {
  if (Boolean(a.deleted_at)) return 5;
  if (a.presence === "orphan" || a.presence === "unattributed") return 0;
  if (a.presence === "ghost") return 1;
  if (a.presence === "ok") return 2;
  if (a.presence === "external") return 4;
  return 3;
}

export function AdminAgentsView() {
  const [agents, setAgents] = useState<AdminAgentOverview[] | null>(null);
  const [liveChecked, setLiveChecked] = useState(true);
  const [deleting, setDeleting] = useState<AdminAgentOverview | null>(null);
  const [adopting, setAdopting] = useState<AdminAgentOverview | null>(null);
  const [workspaces, setWorkspaces] = useState<AdminWorkspaceSummary[] | null>(null);
  const [adoptWs, setAdoptWs] = useState("");
  const [adoptType, setAdoptType] = useState<string>(LICENSE_AGENT_TYPE_ID);
  const [adoptBusy, setAdoptBusy] = useState(false);
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [revertingId, setRevertingId] = useState<string | null>(null);
  const [tzBusyId, setTzBusyId] = useState<string | null>(null);
  const [resizingId, setResizingId] = useState<string | null>(null);
  // A resize waits on a confirm: it restarts a customer's box, and a select fires on one click.
  const [pendingResize, setPendingResize] = useState<{ agent: AdminAgentOverview; size: InstanceSizeId } | null>(null);
  const [filter, setFilter] = useState<FleetFilter>("all");

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ agents: AdminAgentOverview[]; live_checked: boolean }>(
        "/api/admin/agents"
      );
      setAgents(data.agents);
      setLiveChecked(data.live_checked);
    } catch (e) {
      toast.error((e as Error).message);
      setAgents([]);
    }
  }, []);

  useEffect(() => {
    // Initial fetch on mount; setState happens after the await, not synchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  async function destroy(agent: AdminAgentOverview) {
    const result = await apiFetch<{
      id: string;
      mode: "soft_deleted" | "purged";
      purge_after?: string;
      vps_deleted?: boolean;
      db_deleted?: boolean;
    }>(`/api/admin/agents/${agent.agent37_id}`, { method: "DELETE" });
    if (result.mode === "soft_deleted") {
      toast.success("Moved to trash. Its instance is stopped and it can be restored until it purges.");
    } else {
      toast.success(
        [
          result.vps_deleted ? "Instance deleted." : "Instance was already gone.",
          result.db_deleted ? "Records purged." : "No records to purge.",
        ].join(" ")
      );
    }
    await load();
  }

  // Backfill capability defaults (memory embeddings, Tavily search, browser, clock) onto an
  // existing box, then it restarts to pick them up. New agents get these at provision
  // automatically. The note carries what was SKIPPED and why (no Tavily key, no Chrome on the
  // image), which is the part worth reading - "applied" on its own hides a half-configured box.
  async function applyDefaults(agent: AdminAgentOverview) {
    setApplyingId(agent.agent37_id);
    try {
      const r = await apiFetch<{
        applied: boolean;
        memory: boolean;
        webSearch: boolean;
        browser: boolean;
        timezone: boolean;
        note?: string;
      }>(`/api/admin/agents/${agent.agent37_id}/apply-defaults`, { method: "POST" });
      if (r.applied) {
        const landed = [
          r.memory ? "memory" : null,
          r.webSearch ? "web search" : null,
          r.browser ? "browser" : null,
          r.timezone ? "clock" : null,
        ].filter(Boolean);
        toast.success(
          `Defaults applied: ${landed.join(" + ") || "nothing"}. Instance restarting.` +
            (r.note ? ` (${r.note})` : "")
        );
      } else {
        toast.error(`Could not apply defaults${r.note ? `: ${r.note}` : ""}.`);
      }
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setApplyingId(null);
    }
  }

  // Move a box to one of the preset sizes (config/agents.ts). Super Admin only, no price change:
  // the first use is David's own instance, to learn whether a bigger box is worth selling.
  // Reloads afterwards because the resize restarts the instance, so its status moved too.
  async function resize(agent: AdminAgentOverview, size: InstanceSizeId) {
    setResizingId(agent.agent37_id);
    try {
      const r = await apiFetch<{
        label: string;
        before: { cpu: number; memory: number; disk: number } | null;
        after: { cpu: number; memory: number; disk: number };
        status: string;
      }>(`/api/admin/agents/${agent.agent37_id}/resize`, {
        method: "POST",
        body: JSON.stringify({ size }),
      });
      toast.success(
        `Resized to ${r.label}: ${r.after.cpu} vCPU, ${r.after.memory} GB memory, ${r.after.disk} GB disk. Instance ${r.status}.`
      );
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setResizingId(null);
    }
  }

  // Record the customer's timezone on an agent set up before the onboarding gate asked for one,
  // and push it. The agent's AGENTS.md carries a "Their day" section built from this answer, so
  // until it exists that instruction is blank and the box clock was never set - which is every
  // agent provisioned before the question was added.
  //
  // Reloads afterwards rather than patching state locally: the route also restarts the instance,
  // so presence and live_status may have moved too, and a stale card is how somebody ends up
  // setting the same zone twice.
  async function setTimezone(agent: AdminAgentOverview, timezone: string) {
    setTzBusyId(agent.agent37_id);
    try {
      const r = await apiFetch<{
        timezone: string;
        profile: boolean;
        files: string[];
        clock: boolean;
        note?: string;
      }>(`/api/admin/agents/${agent.agent37_id}/set-timezone`, {
        method: "POST",
        body: JSON.stringify({ timezone }),
      });
      if (r.profile) {
        // The clock is the part that has never worked, so it is named explicitly either way
        // rather than folded into a generic success - "set" on its own would hide a box whose
        // filesystem we could not write to.
        //
        // AND IT SAYS WHY, from the box rather than from here. This used to read "Clock not set
        // (no write access on the box)" - a hardcoded guess, written before anything measured it,
        // and printed identically whatever the real reason was. The route now returns the
        // diagnostic in `note`; a guess that cannot be wrong on screen is a guess nobody can
        // correct.
        toast.success(
          `Timezone set: ${r.timezone}. ${r.clock ? "Clock set." : `Clock not set: ${r.note ?? "no reason reported"}`}` +
            ` ${r.files.length} file${r.files.length === 1 ? "" : "s"} updated. Instance restarting.`
        );
      } else {
        toast.error("Saved the answer, but could not write the profile to the instance.");
      }
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setTzBusyId(null);
    }
  }

  // Undo the capability defaults on a box whose harness they took down. Removes exactly the
  // openclaw.json keys Apply defaults set and restarts, bringing the agent runtime back.
  async function revertDefaults(agent: AdminAgentOverview) {
    setRevertingId(agent.agent37_id);
    try {
      const r = await apiFetch<{ reverted: boolean; removed: string[]; note?: string }>(
        `/api/admin/agents/${agent.agent37_id}/revert-defaults`,
        { method: "POST" }
      );
      if (r.reverted) {
        toast.success(
          r.removed.length
            ? `Reverted: removed ${r.removed.join(", ")}. Instance restarting.`
            : "Nothing to revert - our keys were not present. Instance restarting."
        );
      } else {
        toast.error(`Could not revert${r.note ? `: ${r.note}` : ""}.`);
      }
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setRevertingId(null);
    }
  }

  async function restore(agent: AdminAgentOverview) {
    try {
      const result = await apiFetch<{ id: string; restored: boolean; started: boolean; startError?: string }>(
        `/api/admin/agents/${agent.agent37_id}/restore`,
        { method: "POST" }
      );
      toast.success(
        result.started
          ? "Restored. The instance is starting back up."
          : "Restored. The instance did not start - start it from the instance controls." +
              (result.startError ? ` (${result.startError})` : "")
      );
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  // Adopt an orphan: open the picker, lazily loading the workspace list the first time.
  function openAdopt(agent: AdminAgentOverview) {
    setAdopting(agent);
    setAdoptWs("");
    setAdoptType(LICENSE_AGENT_TYPE_ID);
    if (!workspaces) {
      apiFetch<{ workspaces: AdminWorkspaceSummary[] }>("/api/admin/workspaces")
        .then((d) => setWorkspaces(d.workspaces))
        .catch((e) => toast.error((e as Error).message));
    }
  }

  async function adopt() {
    if (!adopting || !adoptWs) return;
    setAdoptBusy(true);
    try {
      await apiFetch(`/api/admin/agents/${adopting.agent37_id}/adopt`, {
        method: "POST",
        body: JSON.stringify({ workspace_id: adoptWs, agent_type: adoptType }),
      });
      toast.success("Instance adopted - it now belongs to the workspace.");
      setAdopting(null);
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setAdoptBusy(false);
    }
  }

  // One flat, filterable list of every instance - no workspace grouping (that lives on the
  // Customers tab now). Each row still names its owner and workspace; the filter chips slice the
  // fleet by the state that actually needs you.
  const all = agents ?? [];
  const counts: Record<FleetFilter, number> = {
    all: all.length,
    ok: all.filter((a) => matchesFilter(a, "ok")).length,
    ghost: all.filter((a) => matchesFilter(a, "ghost")).length,
    orphan: all.filter((a) => matchesFilter(a, "orphan")).length,
    trash: all.filter((a) => matchesFilter(a, "trash")).length,
  };
  // Needs-attention first (orphans, ghosts), then healthy, then the other product's, then trash.
  const sorted = [...all].sort((a, b) => severity(a) - severity(b) || (a.name || a.agent37_id).localeCompare(b.name || b.agent37_id));
  const visible = sorted.filter((a) => matchesFilter(a, filter));

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Fleet</h1>
          {/* The two-agent proof on a throwaway box, kept off every customer's instance. */}
          <TwoAgentLabButton />
        </div>
        <p className="text-sm text-muted-foreground">
          Every instance on the Agent37 account, checked against this database. This is where the
          two can drift: a record with no live instance, or a live instance still billing with no
          record. The College Agent&apos;s boxes are listed read-only so this matches the Agent37
          dashboard exactly. Delete removes whichever halves exist - instance, records, or both.
        </p>
        {!liveChecked && (
          <p className="mt-2 text-sm text-amber-700">
            Agent37 could not be reached - showing database records only, without liveness.
          </p>
        )}
      </div>

      {agents === null ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : agents.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <p className="text-sm text-muted-foreground">No agents anywhere.</p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={filter === f.key}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  filter === f.key
                    ? "border-foreground bg-foreground text-background"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
                <span className={`rounded-full px-1.5 text-xs ${filter === f.key ? "bg-background/20" : "bg-muted"}`}>
                  {counts[f.key]}
                </span>
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="rounded-lg border border-dashed p-10 text-center">
              <p className="text-sm text-muted-foreground">Nothing in this state.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {visible.map((a) => (
                <AgentCard key={a.agent37_id} agent={a} onDelete={() => setDeleting(a)} onRestore={() => restore(a)} onAdopt={() => openAdopt(a)} onApplyDefaults={() => applyDefaults(a)} applying={applyingId === a.agent37_id} onRevertDefaults={() => revertDefaults(a)} reverting={revertingId === a.agent37_id} onSetTimezone={tz => setTimezone(a, tz)} settingTimezone={tzBusyId === a.agent37_id} onResize={(size) => setPendingResize({ agent: a, size })} resizing={resizingId === a.agent37_id} />
              ))}
            </div>
          )}
        </>
      )}

      {pendingResize && (() => {
        const { agent, size } = pendingResize;
        const target = INSTANCE_SIZES[size];
        const cur = agent.resources;
        return (
          <ConfirmDialog
            open
            onOpenChange={(open) => {
              if (!open) setPendingResize(null);
            }}
            title={`Resize ${agent.name || agent.agent37_id} to ${target.label}?`}
            description={
              `${cur ? `${cur.cpu} vCPU, ${cur.memory} GB memory, ${cur.disk} GB disk` : "Current size unknown"}` +
              ` becomes ${target.cpu} vCPU, ${target.memory} GB memory, ${target.disk} GB disk. The instance restarts, so the agent is away for a minute or two. Disk can grow but cannot shrink.`
            }
            confirmText={`Resize to ${target.label}`}
            onConfirm={async () => {
              setPendingResize(null);
              await resize(agent, size);
            }}
          />
        );
      })()}

      {deleting && (() => {
        // Three outcomes: an already-trashed agent purges for good (skips the wait); an orphan
        // instance (no row) is deleted from Agent37 outright; anything else moves to the trash,
        // reversibly. Only the first two are irreversible.
        const isTrashed = Boolean(deleting.deleted_at);
        const isOrphan = deleting.presence === "orphan";
        // No row here either, so this is a hard Agent37 delete - but an unattributed box
        // may be the College Agent's, and deleting it would destroy a live customer's agent.
        const isUnattributed = deleting.presence === "unattributed";
        const hard = isTrashed || isOrphan || isUnattributed;
        return (
          <ConfirmDialog
            open
            onOpenChange={(open) => {
              if (!open) setDeleting(null);
            }}
            title={hard ? `Purge ${deleting.name || deleting.agent37_id} for good?` : `Delete ${deleting.name || deleting.agent37_id}?`}
            description={
              isTrashed
                ? "This agent is already in the trash. Purging destroys its instance and records now, skipping the retention window. This cannot be undone."
                : isUnattributed
                  ? "This instance has no records here AND no app stamp. This Agent37 account is shared with the College Agent, so it may be one of that app's agents - deleting it would destroy a live customer's agent there. Only continue if you know it is ours. This cannot be undone."
                  : isOrphan
                  ? "This instance has no records in the product; this deletes it from Agent37 so it stops hosting. This cannot be undone."
                  : `This moves the agent to the trash: its instance is stopped (not destroyed) and it can be restored until it purges${deleting.workspace_name ? `, in "${deleting.workspace_name}"` : ""}. If the workspace keeps another agent, one hosting seat is credited back.`
            }
            confirmText={hard ? "Purge for good" : "Move to trash"}
            destructive={hard}
            onConfirm={() => destroy(deleting)}
          />
        );
      })()}

      <Dialog open={!!adopting} onOpenChange={(open) => { if (!open) setAdopting(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adopt this instance</DialogTitle>
            <DialogDescription>
              Give this orphaned Agent37 instance a home. It gets a record in the workspace you
              pick and shows up in the product as that workspace&apos;s agent - use this to
              reconnect an instance Agent37 restored, or one a swept row left stranded.
            </DialogDescription>
          </DialogHeader>
          {adopting && (
            <div className="space-y-4 py-2">
              <div className="rounded-md border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <span className="font-mono">{adopting.agent37_id}</span>
                {adopting.name ? ` · ${adopting.name}` : ""}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="adopt-ws">Workspace</Label>
                <select
                  id="adopt-ws"
                  value={adoptWs}
                  onChange={(e) => setAdoptWs(e.target.value)}
                  className="h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="" disabled>
                    {workspaces === null ? "Loading workspaces..." : "Select a workspace"}
                  </option>
                  {(workspaces ?? []).map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                      {w.owner_email ? ` — ${w.owner_email}` : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="adopt-type">Agent type</Label>
                <select
                  id="adopt-type"
                  value={adoptType}
                  onChange={(e) => setAdoptType(e.target.value)}
                  className="h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {AGENT_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-muted-foreground">
                  The instance keeps its own persona - this only sets the label the product shows.
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setAdopting(null)} disabled={adoptBusy}>
              Cancel
            </Button>
            <Button onClick={adopt} disabled={adoptBusy || !adoptWs}>
              {adoptBusy ? "Adopting..." : "Adopt instance"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// "in 6 days", "today", or "overdue" for a purge_after timestamp.
function purgeCountdown(purgeAfter: string | null): string {
  if (!purgeAfter) return "soon";
  const ms = new Date(purgeAfter).getTime() - Date.now();
  if (ms <= 0) return "any time now";
  const days = Math.round(ms / (24 * 60 * 60 * 1000));
  if (days <= 0) return "today";
  return `in ${days} day${days === 1 ? "" : "s"}`;
}

function AgentCard({
  agent,
  member = false,
  onDelete,
  onRestore,
  onAdopt,
  onApplyDefaults,
  applying = false,
  onRevertDefaults,
  onSetTimezone,
  settingTimezone,
  onResize,
  resizing = false,
  reverting = false,
}: {
  agent: AdminAgentOverview;
  member?: boolean;
  onDelete: () => void;
  onRestore: () => void;
  onAdopt: () => void;
  onApplyDefaults: () => void;
  applying?: boolean;
  onRevertDefaults: () => void;
  onSetTimezone: (timezone: string) => void;
  settingTimezone?: boolean;
  onResize: (size: InstanceSizeId) => void;
  resizing?: boolean;
  reverting?: boolean;
}) {
  const sizeId = instanceSizeId(agent.resources);
  const presence = PRESENCE[agent.presence];
  // The College Agent owns this box. We list it so the fleet view is complete, and "Instance"
  // stays available because read-only support access is the whole point - it is the only door
  // into a student's agent. Everything that WRITES is withheld: adopting one would hand a live
  // student's agent to a workspace in a database that has never heard of them, and Delete
  // would destroy it outright.
  const readOnly = agent.presence === "external";
  const trashed = Boolean(agent.deleted_at);
  const initial = (agent.name || agent.agent37_id).slice(0, 1).toUpperCase();
  const [opening, setOpening] = useState<"apolloclaw" | "instance" | null>(null);
  const [secondAgentOpen, setSecondAgentOpen] = useState(false);
  // The two-agent test needs OpenClaw's multi-agent config; a Hermes box has no such thing, and
  // an unknown template is not worth a button that fails on click.
  const canTestSecondAgent = runtimeForTemplate(agent.template) === "OpenClaw";

  // Two doors into a customer's agent. "Open" is the ApolloClaw dashboard - support access
  // via workspace membership, where product gets installed and the checklist lives. "Instance"
  // is the raw OpenClaw Control UI (signed URL + token, audit-logged server-side) for when the
  // product isn't the surface you need. A ghost has neither; an orphan has only the instance.
  async function openApolloClaw() {
    if (!agent.workspace_id) return;
    setOpening("apolloclaw");
    try {
      await openWorkspaceInApolloClaw(agent.workspace_id);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setOpening(null);
    }
  }

  async function openInstance() {
    setOpening("instance");
    // Open the tab SYNCHRONOUSLY inside the click. Once we await below, the browser stops
    // treating the call as user-initiated and silently blocks window.open() — it returns
    // null, throws nothing and shows no toast, so the button simply appeared to do nothing.
    // (Same idiom BillingView already uses for the Stripe portal.) opener is nulled to keep
    // the noopener guarantee the direct call used to provide.
    const tab = window.open("", "_blank");
    if (tab) tab.opener = null;
    try {
      const { url } = await apiFetch<{ url: string }>(`/api/admin/agents/${agent.agent37_id}/open`, {
        method: "POST",
      });
      if (tab) tab.location.href = url;
      else window.location.assign(url); // popup blocked anyway → fall back to this tab
    } catch (e) {
      tab?.close();
      toast.error((e as Error).message);
    } finally {
      setOpening(null);
    }
  }
  return (
    <div
      className={`flex flex-wrap items-center gap-3 rounded-xl border bg-card p-4${
        trashed ? " border-dashed opacity-70" : ""
      }`}
    >
      {member && <CornerDownRight className="h-4 w-4 shrink-0 text-muted-foreground" />}
      {agent.avatar_url ? (
        // eslint-disable-next-line @next/next/no-img-element -- storage URLs and data: URIs; next/image adds nothing here
        <img src={agent.avatar_url} alt="" className="h-10 w-10 shrink-0 rounded-full border object-cover" />
      ) : (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-muted font-semibold text-muted-foreground">
          {initial}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{agent.name || "Untitled agent"}</span>
          {member && <Badge variant="secondary">Member seat</Badge>}
          {trashed && (
            <Badge
              variant="destructive"
              title={`Soft-deleted - the instance is stopped, not destroyed. The purge cron removes it for good ${purgeCountdown(agent.purge_after)}.`}
            >
              In trash · purges {purgeCountdown(agent.purge_after)}
            </Badge>
          )}
          <span title={presence.hint}>
            <Badge variant={presence.variant}>{presence.label}</Badge>
          </span>
          <Badge variant={statusVariant(agent.live_status ?? agent.db_status)}>
            {agent.live_status ?? agent.db_status ?? "unknown"}
          </Badge>
        </div>
        <div className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
          <span className="font-mono">{agent.agent37_id}</span>
          {agent.agent_type && <span>{getAgentType(agent.agent_type)?.label ?? agent.agent_type}</span>}
          {agent.template && <span className="font-mono">{agent.template}</span>}
          {agent.resources && (
            <span title={sizeId ? `${INSTANCE_SIZES[sizeId].label} size` : "Sized by hand; matches no preset"}>
              {agent.resources.cpu} vCPU · {agent.resources.memory} GB · {agent.resources.disk} GB disk
              {sizeId ? ` (${INSTANCE_SIZES[sizeId].label})` : ""}
            </span>
          )}
          {agent.owner_email && <span>{agent.owner_email}</span>}
          {agent.workspace_name && <span>{agent.workspace_name}</span>}
          {agent.created_at && <span>Created {formatDate(agent.created_at)}</span>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {readOnly && (
          <span className="px-2 text-xs text-muted-foreground">Read-only · College Agent</span>
        )}
        {agent.workspace_id && (
          <Button variant="outline" size="sm" onClick={openApolloClaw} disabled={opening !== null}>
            <DoorOpen className="h-4 w-4" />
            {opening === "apolloclaw" ? "Opening..." : "Open"}
          </Button>
        )}
        {agent.presence !== "ghost" && (
          <Button variant="ghost" size="sm" onClick={openInstance} disabled={opening !== null}>
            <ExternalLink className="h-4 w-4" />
            {opening === "instance" ? "Opening..." : "Instance"}
          </Button>
        )}
        {/* Orphan only: a live instance with no row can be adopted into a workspace instead of
            deleted. The reconnect path for a restored or stranded instance. */}
        {(agent.presence === "orphan" || agent.presence === "unattributed") && (
          <Button variant="outline" size="sm" onClick={onAdopt}>
            <Link2 className="h-4 w-4" />
            Adopt
          </Button>
        )}
        {/* Backfill capability defaults (memory, web search, clock) onto a box that has a live
            instance. New agents get these at provision; this catches up the older ones. */}
        {agent.presence !== "ghost" && !trashed && !readOnly && (
          <Button variant="ghost" size="sm" onClick={onApplyDefaults} disabled={applying} title="Apply memory + web search + clock defaults, then restart">
            <Sparkles className="h-4 w-4" />
            {applying ? "Applying..." : "Apply defaults"}
          </Button>
        )}
        {/* The customer's timezone. Shown as a select rather than a button because there is
            nothing to guess: the value IS the action. An agent with none is the common case for
            anything set up before the onboarding gate asked, and until it is set that agent's
            "Their day" section is blank and its clock was never set — so the empty state says
            "Set timezone" rather than pretending a default. */}
        {agent.presence !== "ghost" && !trashed && !readOnly && agent.workspace_id && (
          <div className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <select
              className="h-8 rounded-md border border-input bg-background px-2 text-xs"
              value={agent.timezone ?? ""}
              disabled={settingTimezone}
              title={
                agent.timezone
                  ? `Timezone: ${agent.timezone}. Changing it rewrites the agent's files and restarts the instance.`
                  : "No timezone recorded — this agent's “Their day” section is blank and its clock was never set."
              }
              onChange={(e) => {
                const tz = e.target.value;
                // A select fires on every change including one back to the placeholder, and this
                // action restarts a customer's box. Only act on a real zone.
                if (tz) onSetTimezone(tz);
              }}
            >
              <option value="">{settingTimezone ? "Setting…" : "Set timezone"}</option>
              {timezoneOptions(agent.timezone).map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* The box's size, as a select of the presets in config/agents.ts. Picking one opens a
            confirm (the instance restarts) and then calls the Super Admin resize route. The
            current preset is selected; a hand-sized box shows "Custom" and can still be moved
            to a preset. Disk only grows, which the route enforces with a plain message. */}
        {agent.presence !== "ghost" && !trashed && !readOnly && (
          <div className="inline-flex items-center gap-1.5">
            <Gauge className="h-4 w-4 text-muted-foreground" />
            <select
              className="h-8 rounded-md border border-input bg-background px-2 text-xs"
              value={sizeId ?? ""}
              disabled={resizing}
              title={
                agent.resources
                  ? `Size: ${agent.resources.cpu} vCPU, ${agent.resources.memory} GB memory, ${agent.resources.disk} GB disk. Changing it restarts the instance.`
                  : "Size unknown until Agent37 answers."
              }
              onChange={(e) => {
                const next = e.target.value as InstanceSizeId | "";
                // The select reports every change, including back to the current value; only a
                // move to a different preset is an action.
                if (next && next !== sizeId) onResize(next);
              }}
            >
              {!sizeId && <option value="">{resizing ? "Resizing…" : "Custom size"}</option>}
              {(Object.keys(INSTANCE_SIZES) as InstanceSizeId[]).map((id) => {
                const sz = INSTANCE_SIZES[id];
                return (
                  <option key={id} value={id}>
                    {resizing && id === sizeId ? "Resizing…" : `${sz.label} · ${sz.cpu} vCPU / ${sz.memory} GB`}
                  </option>
                );
              })}
            </select>
          </div>
        )}
        {/* The two-agents-on-one-box test: add Atlas with its own Telegram bot and agent-to-agent
            messaging, check what the gateway loaded, remove it again. Proof for the Command
            Center plan before product code depends on it. */}
        {agent.presence !== "ghost" && !trashed && !readOnly && canTestSecondAgent && (
          <>
            <Button variant="ghost" size="sm" onClick={() => setSecondAgentOpen(true)} title="Add a second agent (Atlas) with its own Telegram bot and let the two talk">
              <Users className="h-4 w-4" />
              Second agent
            </Button>
            <SecondAgentDialog
              agentId={agent.agent37_id}
              agentName={agent.name || agent.agent37_id}
              open={secondAgentOpen}
              onOpenChange={setSecondAgentOpen}
            />
          </>
        )}
        {/* Diagnosis first: why is the runtime down? Opens the read-only check in a tab, with
            findings at the top. "The 'openclaw' harness is not available" is the box's own
            message; this says which of a crash, a bad config, a full disk or memory caused it. */}
        {agent.presence !== "ghost" && !trashed && (
          <Button variant="ghost" size="sm" asChild title="Read the box: is the OpenClaw runtime running, and if not, why (read-only)">
            <a href={`/api/admin/agents/${agent.agent37_id}/runtime-check`} target="_blank" rel="noreferrer">
              <ExternalLink className="h-4 w-4" />
              Runtime check
            </a>
          </Button>
        )}
        {/* Recovery: undo the defaults on a box whose harness they took down. Removes exactly the
            keys Apply defaults set and restarts the instance. */}
        {agent.presence !== "ghost" && !trashed && !readOnly && (
          <Button variant="ghost" size="sm" onClick={onRevertDefaults} disabled={reverting} title="Remove the memory/web-search config we wrote and restart (harness recovery)">
            <Wrench className="h-4 w-4" />
            {reverting ? "Reverting..." : "Revert defaults"}
          </Button>
        )}
        {!readOnly && (trashed ? (
          <>
            <Button variant="outline" size="sm" onClick={onRestore} disabled={opening !== null}>
              <RotateCcw className="h-4 w-4" />
              Restore
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive hover:text-destructive"
              onClick={onDelete}
            >
              <Trash2 className="h-4 w-4" />
              Purge now
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        ))}
      </div>
    </div>
  );
}
