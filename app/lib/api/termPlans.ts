import { apiFetch } from "../apiClient";

export type Plan = { id: string; name: string; createdAt: string };
export type Session = { id: string; planId: string; sortOrder: number; date: string | null; eventType: string | null; timeFrom: string | null; timeTo: string | null; venue: string | null };
export type FocusItem = { id: string; sessionId: string; sortOrder: number; songId: string | null; songName: string | null; comment: string | null };
export type SessionWithFocus = { session: Session; focusItems: FocusItem[] };
export type PlanWithSessions = { plan: Plan; sessions: SessionWithFocus[] };

// Plans

export async function listPlans(): Promise<Plan[]> {
  const res = await apiFetch("/term-plans");
  return res.ok ? res.json() : [];
}

export async function createPlan(name: string): Promise<Plan | null> {
  const res = await apiFetch("/term-plans", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
  return res.ok ? res.json() : null;
}

export async function getPlanWithSessions(planId: string): Promise<PlanWithSessions | null> {
  const res = await apiFetch(`/term-plans/${planId}`);
  return res.ok ? res.json() : null;
}

export async function renamePlan(planId: string, name: string): Promise<boolean> {
  const res = await apiFetch(`/term-plans/${planId}/name`, {
    method: "PUT",
    body: JSON.stringify({ name }),
  });
  return res.ok;
}

export async function deletePlan(planId: string): Promise<boolean> {
  const res = await apiFetch(`/term-plans/${planId}`, { method: "DELETE" });
  return res.ok;
}

// Sessions

export async function createSession(planId: string): Promise<Session | null> {
  const res = await apiFetch(`/term-plans/${planId}/sessions`, { method: "POST" });
  return res.ok ? res.json() : null;
}

export async function updateSession(sessionId: string, fields: Partial<Pick<Session, "date" | "eventType" | "timeFrom" | "timeTo" | "venue">>): Promise<boolean> {
  const res = await apiFetch(`/term-plan-sessions/${sessionId}`, {
    method: "PUT",
    body: JSON.stringify(fields),
  });
  return res.ok;
}

export async function deleteSession(sessionId: string): Promise<boolean> {
  const res = await apiFetch(`/term-plan-sessions/${sessionId}`, { method: "DELETE" });
  return res.ok;
}

export async function reorderSessions(planId: string, ids: string[]): Promise<boolean> {
  const res = await apiFetch(`/term-plans/${planId}/sessions/order`, {
    method: "PUT",
    body: JSON.stringify({ ids }),
  });
  return res.ok;
}

// Focus Items

export async function createFocusItem(sessionId: string): Promise<FocusItem | null> {
  const res = await apiFetch(`/term-plan-sessions/${sessionId}/focus-items`, { method: "POST" });
  return res.ok ? res.json() : null;
}

export async function updateFocusItem(itemId: string, songId: string | null, comment: string | null): Promise<boolean> {
  const res = await apiFetch(`/term-plan-focus-items/${itemId}`, {
    method: "PUT",
    body: JSON.stringify({ songId, comment }),
  });
  return res.ok;
}

export async function deleteFocusItem(itemId: string): Promise<boolean> {
  const res = await apiFetch(`/term-plan-focus-items/${itemId}`, { method: "DELETE" });
  return res.ok;
}

export async function reorderFocusItems(sessionId: string, ids: string[]): Promise<boolean> {
  const res = await apiFetch(`/term-plan-sessions/${sessionId}/focus-items/order`, {
    method: "PUT",
    body: JSON.stringify({ ids }),
  });
  return res.ok;
}
