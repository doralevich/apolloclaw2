// Attio is cancelled and nothing may be sent to it, so these are no-op stubs that keep callers compiling.

export async function createAttioDeal(opts: {
  name: string;
  email: string;
  firstName: string;
  lastName: string;
  company?: string;
  industry?: string;
  phone?: string;
  referralSource?: string;
}): Promise<string | null> {
  return null;
}

export async function updateAttioDealStage(dealId: string, stage: string, onboardingStatus?: string): Promise<void> {}

export async function findAttioDealByEmail(email: string): Promise<string | null> {
  return null;
}

export async function addAttioNote(dealId: string, title: string, content: string): Promise<void> {}
