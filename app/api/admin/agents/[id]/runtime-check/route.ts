import { assertNotOtherApp, requirePlatformAdmin } from "@/lib/admin";
import { checkRuntime } from "@/lib/runtime-check";
import { logAudit } from "@/lib/audit";
import { json, route } from "@/lib/http";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/admin/agents/{id}/runtime-check: why does this box say "The 'openclaw' harness is not
// available on this instance"? Reads the box (OpenClaw processes, openclaw.json, disk, memory, the
// newest log lines, all masked) and returns plain-language findings plus the raw sections.
// Platform admins only. Read-only: it changes nothing on the box. GET so an admin can open it in a
// tab, like config-inspect.
//
// exec on a waking box can take a moment, so match the other exec-heavy admin routes.
export const maxDuration = 120;

export const GET = route(async (request: Request, { params }: Ctx) => {
  const { user } = await requirePlatformAdmin();
  const { id } = await params;
  // The College Agent's boxes are listed in the overview but are not ours to touch.
  await assertNotOtherApp(id);
  const result = await checkRuntime(id);
  await logAudit({
    actorEmail: user.email,
    action: "agent.runtime_checked",
    target: id,
    metadata: { findings: result.findings, error: result.error ?? null },
    request,
  });
  return json(result);
});
