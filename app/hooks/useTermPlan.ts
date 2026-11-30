import { useEffect, useState, useCallback } from "react";
import {
  listPlans, createPlan, getPlanWithSessions, renamePlan, deletePlan,
  createSession, updateSession, deleteSession, reorderSessions,
  createFocusItem, updateFocusItem, deleteFocusItem, reorderFocusItems,
} from "../lib/api/termPlans";
import { listSongs } from "../lib/api/songs";
import type { Plan, SessionWithFocus, FocusItem } from "../lib/api/termPlans";
import type { Song } from "../lib/api/songs";

export function useTermPlan() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [activePlanId, setActivePlanId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<SessionWithFocus[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([listPlans(), listSongs()]).then(([p, s]) => {
      setPlans(p);
      setSongs(s);
      if (p.length > 0) {
        setActivePlanId(p[0].id); // most recent (sorted DESC by backend)
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!activePlanId) return;
    getPlanWithSessions(activePlanId).then((data) => {
      if (data) setSessions(data.sessions);
    });
  }, [activePlanId]);

  // --- Plan handlers ---

  const handleCreatePlan = useCallback(async (name: string) => {
    const plan = await createPlan(name);
    if (plan) {
      setPlans((prev) => [plan, ...prev]);
      setActivePlanId(plan.id);
      setSessions([]);
    }
  }, []);

  const handleSelectPlan = useCallback((planId: string) => {
    setActivePlanId(planId);
  }, []);

  const handleRenamePlan = useCallback(async (name: string) => {
    if (!activePlanId) return;
    const ok = await renamePlan(activePlanId, name);
    if (ok) {
      setPlans((prev) => prev.map((p) => (p.id === activePlanId ? { ...p, name } : p)));
    }
  }, [activePlanId]);

  const handleDeletePlan = useCallback(async () => {
    if (!activePlanId) return;
    const ok = await deletePlan(activePlanId);
    if (ok) {
      setPlans((prev) => {
        const next = prev.filter((p) => p.id !== activePlanId);
        setActivePlanId(next.length > 0 ? next[0].id : null);
        if (next.length === 0) setSessions([]);
        return next;
      });
    }
  }, [activePlanId]);

  // --- Session handlers ---

  const handleCreateSession = useCallback(async () => {
    if (!activePlanId) return;
    const session = await createSession(activePlanId);
    if (session) {
      setSessions((prev) => [...prev, { session, focusItems: [] }]);
    }
  }, [activePlanId]);

  const handleUpdateSession = useCallback(async (sessionId: string, fields: Parameters<typeof updateSession>[1]) => {
    const ok = await updateSession(sessionId, fields);
    if (ok) {
      setSessions((prev) =>
        prev.map((s) =>
          s.session.id === sessionId ? { ...s, session: { ...s.session, ...fields } } : s,
        ),
      );
    }
  }, []);

  const handleDeleteSession = useCallback(async (sessionId: string) => {
    const ok = await deleteSession(sessionId);
    if (ok) {
      setSessions((prev) => prev.filter((s) => s.session.id !== sessionId));
    }
  }, []);

  const handleReorderSessions = useCallback(async (newOrder: string[]) => {
    if (!activePlanId) return;
    setSessions((prev) => {
      const map = new Map(prev.map((s) => [s.session.id, s]));
      return newOrder.map((id, i) => {
        const s = map.get(id)!;
        return { ...s, session: { ...s.session, sortOrder: i } };
      });
    });
    await reorderSessions(activePlanId, newOrder);
  }, [activePlanId]);

  // --- Focus item handlers ---

  const handleCreateFocusItem = useCallback(async (sessionId: string) => {
    const item = await createFocusItem(sessionId);
    if (item) {
      setSessions((prev) =>
        prev.map((s) =>
          s.session.id === sessionId ? { ...s, focusItems: [...s.focusItems, item] } : s,
        ),
      );
    }
  }, []);

  const handleUpdateFocusItem = useCallback(async (itemId: string, songId: string | null, comment: string | null) => {
    const ok = await updateFocusItem(itemId, songId, comment);
    if (ok) {
      const songName = songId ? songs.find((s) => s.id === songId)?.name ?? null : null;
      setSessions((prev) =>
        prev.map((s) => ({
          ...s,
          focusItems: s.focusItems.map((fi) =>
            fi.id === itemId ? { ...fi, songId, songName, comment } : fi,
          ),
        })),
      );
    }
  }, [songs]);

  const handleDeleteFocusItem = useCallback(async (itemId: string) => {
    const ok = await deleteFocusItem(itemId);
    if (ok) {
      setSessions((prev) =>
        prev.map((s) => ({
          ...s,
          focusItems: s.focusItems.filter((fi) => fi.id !== itemId),
        })),
      );
    }
  }, []);

  const handleReorderFocusItems = useCallback(async (sessionId: string, newOrder: string[]) => {
    setSessions((prev) =>
      prev.map((s) => {
        if (s.session.id !== sessionId) return s;
        const map = new Map(s.focusItems.map((fi) => [fi.id, fi]));
        return { ...s, focusItems: newOrder.map((id, i) => ({ ...map.get(id)!, sortOrder: i })) };
      }),
    );
    await reorderFocusItems(sessionId, newOrder);
  }, []);

  // Max focus item count across all sessions (for desktop column count)
  const maxFocusItems = sessions.reduce((max, s) => Math.max(max, s.focusItems.length), 0);

  return {
    plans,
    activePlanId,
    sessions,
    songs,
    loading,
    maxFocusItems,

    handleCreatePlan,
    handleSelectPlan,
    handleRenamePlan,
    handleDeletePlan,

    handleCreateSession,
    handleUpdateSession,
    handleDeleteSession,
    handleReorderSessions,

    handleCreateFocusItem,
    handleUpdateFocusItem,
    handleDeleteFocusItem,
    handleReorderFocusItems,
  };
}
