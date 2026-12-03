"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavSidebar from "../../components/NavSidebar";
import { useTranslation } from "../../lib/LanguageContext";
import { getToken } from "../../lib/api";
import { usePermissions } from "../../lib/usePermissions";
import LoadingSpinner from "../../components/LoadingSpinner";
import AccessDenied from "../../components/AccessDenied";
import Modal from "../../components/Modal";
import { useTermPlan } from "../../hooks/useTermPlan";
import InlineEditCell from "../../components/termPlan/InlineEditCell";
import SongPicker from "../../components/termPlan/SongPicker";
import { GripVertical, Trash2, Plus } from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { SessionWithFocus, FocusItem } from "../../lib/api/termPlans";
import type { Song } from "../../lib/api/songs";

export default function TermPlanPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [hasToken] = useState(() => !!getToken());
  const { canView, canEdit, canDelete, loaded } = usePermissions();

  useEffect(() => {
    if (!hasToken) router.push("/login");
  }, [hasToken, router]);

  if (!hasToken) return null;

  return (
    <div className="flex min-h-screen">
      <NavSidebar />
      <div className="flex-1 min-w-0 flex flex-col pt-4 pb-8 md:pt-8 px-4 md:px-[5.56vw]">
        {!loaded ? (
          <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>
        ) : !canView("term_plan") ? (
          <AccessDenied />
        ) : (
          <TermPlanContent
            canEditPlan={canEdit("term_plan")}
            canDeletePlan={canDelete("term_plan")}
          />
        )}
      </div>
    </div>
  );
}

function TermPlanContent({ canEditPlan, canDeletePlan }: { canEditPlan: boolean; canDeletePlan: boolean }) {
  const { t } = useTranslation();
  const tp = useTermPlan();
  const [showNewPlan, setShowNewPlan] = useState(false);
  const [newPlanName, setNewPlanName] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editingPlanName, setEditingPlanName] = useState(false);
  const [planNameDraft, setPlanNameDraft] = useState("");

  const activePlan = tp.plans.find((p) => p.id === tp.activePlanId);

  async function handleNewPlan(e: React.FormEvent) {
    e.preventDefault();
    if (!newPlanName.trim()) return;
    await tp.handleCreatePlan(newPlanName.trim());
    setNewPlanName("");
    setShowNewPlan(false);
  }

  async function handlePlanRename() {
    const trimmed = planNameDraft.trim();
    if (trimmed && trimmed !== activePlan?.name) {
      await tp.handleRenamePlan(trimmed);
    }
    setEditingPlanName(false);
  }

  if (tp.loading) {
    return <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>;
  }

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-4xl font-bold">{t("termPlan.title")}</h1>
          {/* Plan picker */}
          {tp.plans.length > 0 && (
            <select
              value={tp.activePlanId ?? ""}
              onChange={(e) => tp.handleSelectPlan(e.target.value)}
              className="border border-border rounded px-2 py-1 text-sm bg-surface"
            >
              {tp.plans.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          )}
        </div>
        <div className="flex items-center gap-2">
          {canEditPlan && (
            <button onClick={() => setShowNewPlan(true)} className="px-3 py-1.5 text-sm btn-primary">
              {t("termPlan.newPlan")}
            </button>
          )}
          <Link href="/term-plan/sheet" className="px-3 py-1.5 text-sm border border-border rounded hover:bg-hover-bg">
            {t("termPlan.viewOldSheet")}
          </Link>
        </div>
      </div>

      {/* Plan name edit + delete */}
      {activePlan && (
        <div className="flex items-center gap-2 mb-4">
          {editingPlanName ? (
            <input
              autoFocus
              value={planNameDraft}
              onChange={(e) => setPlanNameDraft(e.target.value)}
              onBlur={handlePlanRename}
              onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); if (e.key === "Escape") setEditingPlanName(false); }}
              className="border border-border rounded px-2 py-1 text-sm bg-surface"
            />
          ) : (
            <span
              className={`text-lg font-semibold ${canEditPlan ? "cursor-pointer hover:underline" : ""}`}
              onClick={canEditPlan ? () => { setPlanNameDraft(activePlan.name); setEditingPlanName(true); } : undefined}
            >
              {activePlan.name}
            </span>
          )}
          {canDeletePlan && (
            <button onClick={() => setConfirmDelete(true)} className="text-danger hover:text-danger-hover">
              <Trash2 size={16} />
            </button>
          )}
        </div>
      )}

      {/* No plans */}
      {tp.plans.length === 0 && (
        <p className="text-text-muted text-sm text-center mt-8">{t("termPlan.noPlans")}</p>
      )}

      {/* Sessions table (desktop) / cards (mobile) */}
      {activePlan && (
        <>
          {/* Desktop table */}
          <div className="hidden md:block">
            <DesktopTable tp={tp} canEdit={canEditPlan} />
          </div>
          {/* Mobile cards */}
          <div className="md:hidden">
            <MobileCards tp={tp} canEdit={canEditPlan} />
          </div>
        </>
      )}

      {/* New plan modal */}
      {showNewPlan && (
        <Modal onClose={() => setShowNewPlan(false)} className="bg-surface rounded-lg shadow-lg p-6 max-w-sm w-[calc(100%-2rem)] flex flex-col gap-4">
          <h2 className="text-lg font-semibold">{t("termPlan.newPlan")}</h2>
          <form onSubmit={handleNewPlan} className="flex flex-col gap-3">
            <input
              autoFocus
              value={newPlanName}
              onChange={(e) => setNewPlanName(e.target.value)}
              placeholder={t("termPlan.planName")}
              className="border border-border rounded px-3 py-2 text-sm bg-surface"
            />
            <div className="flex gap-2">
              <button type="submit" className="flex-1 px-4 py-2 btn-primary text-sm">{t("common.save")}</button>
              <button type="button" onClick={() => setShowNewPlan(false)} className="flex-1 px-4 py-2 border border-border rounded text-sm hover:bg-hover-bg">{t("common.cancel")}</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete plan confirm */}
      {confirmDelete && activePlan && (
        <Modal onClose={() => setConfirmDelete(false)} className="bg-surface rounded-lg shadow-lg p-6 max-w-sm w-[calc(100%-2rem)] flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-danger">{t("termPlan.deletePlan")}</h2>
          <p className="text-sm">{t("termPlan.confirmDelete").replace("{name}", activePlan.name)}</p>
          <div className="flex gap-2">
            <button
              onClick={async () => { await tp.handleDeletePlan(); setConfirmDelete(false); }}
              className="flex-1 px-4 py-2 bg-danger text-white rounded text-sm font-medium hover:opacity-90"
            >
              {t("common.delete")}
            </button>
            <button onClick={() => setConfirmDelete(false)} className="flex-1 px-4 py-2 border border-border rounded text-sm hover:bg-hover-bg">
              {t("common.cancel")}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

// ============================================================
// Desktop Table
// ============================================================

type TpHook = ReturnType<typeof useTermPlan>;

function DesktopTable({ tp, canEdit }: { tp: TpHook; canEdit: boolean }) {
  const { t } = useTranslation();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = tp.sessions.map((s) => s.session.id);
    const oldIdx = ids.indexOf(active.id as string);
    const newIdx = ids.indexOf(over.id as string);
    const newOrder = [...ids];
    newOrder.splice(oldIdx, 1);
    newOrder.splice(newIdx, 0, active.id as string);
    tp.handleReorderSessions(newOrder);
  }

  const colCount = tp.maxFocusItems;

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
    <div className="overflow-x-auto border border-border rounded-lg">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-surface-alt text-left">
            {canEdit && <th className="px-2 py-2 w-8" />}
            <th className="px-2 py-2 sticky left-0 z-10 w-12 bg-surface-alt-solid">Nr</th>
            <th className="px-2 py-2 sticky left-12 z-10 w-28 bg-surface-alt-solid">{t("termPlan.date")}</th>
            <th className="px-2 py-2 w-28">{t("termPlan.eventType")}</th>
            <th className="px-2 py-2 w-24">{t("termPlan.time")}</th>
            <th className="px-2 py-2 w-28">{t("termPlan.venue")}</th>
            {Array.from({ length: colCount }, (_, i) => (
              <th key={i} className="px-2 py-2 min-w-[150px]" colSpan={2}>
                <div className="flex items-center justify-between">
                  <span>Fokus-låt {i + 1}</span>
                  {canEdit && (
                    <button
                      className="text-danger hover:text-danger-hover ml-1"
                      title={t("common.delete")}
                      onClick={() => {
                        tp.sessions.forEach((s) => {
                          const fi = s.focusItems[i];
                          if (fi) tp.handleDeleteFocusItem(fi.id);
                        });
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </th>
            ))}
            {canEdit && <th className="px-2 py-2 w-10 text-center text-text-subtle text-xs">+</th>}
            {canEdit && <th className="px-2 py-2 w-8" />}
          </tr>
        </thead>
        <SortableContext items={tp.sessions.map((s) => s.session.id)} strategy={verticalListSortingStrategy}>
          <tbody>
            {tp.sessions.map((s, idx) => (
              <SessionRow
                key={s.session.id}
                sw={s}
                index={idx}
                tp={tp}
                canEdit={canEdit}
                colCount={colCount}
              />
            ))}
          </tbody>
        </SortableContext>
      </table>
      {tp.sessions.length === 0 && (
        <p className="text-text-muted text-sm text-center py-6">{t("termPlan.noSessions")}</p>
      )}
      {canEdit && (
        <div className="flex gap-2 p-2">
          <button onClick={tp.handleCreateSession} className="flex items-center gap-1 px-3 py-1.5 text-sm border border-border rounded hover:bg-hover-bg">
            <Plus size={14} /> {t("termPlan.addSession")}
          </button>
        </div>
      )}
    </div>
    </DndContext>
  );
}

function SessionRow({ sw, index, tp, canEdit, colCount }: { sw: SessionWithFocus; index: number; tp: TpHook; canEdit: boolean; colCount: number }) {
  const s = sw.session;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: s.id });

  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  const timeDisplay = s.timeFrom || s.timeTo
    ? `${s.timeFrom ?? ""}–${s.timeTo ?? ""}`
    : null;

  return (
    <tr ref={setNodeRef} style={style} className="border-t border-border align-top">
      {canEdit && (
        <td className="px-1 py-2" {...attributes} {...listeners}>
          <GripVertical size={16} className="text-text-subtle cursor-grab" />
        </td>
      )}
      <td className="px-2 py-2 sticky left-0 z-10 bg-background font-mono text-text-muted">{index + 1}</td>
      <td className="px-2 py-2 sticky left-12 z-10 bg-background">
        <InlineEditCell value={s.date} onSave={(v) => tp.handleUpdateSession(s.id, { date: v || null })} canEdit={canEdit} inputType="date" />
      </td>
      <td className="px-2 py-2">
        <InlineEditCell value={s.eventType} onSave={(v) => tp.handleUpdateSession(s.id, { eventType: v || null })} canEdit={canEdit} placeholder="—" />
      </td>
      <td className="px-2 py-2">
        {canEdit ? (
          <div className="flex items-center gap-0.5 text-xs">
            <InlineEditCell value={s.timeFrom} onSave={(v) => tp.handleUpdateSession(s.id, { timeFrom: v || null })} canEdit inputType="time" className="w-16" />
            <span>–</span>
            <InlineEditCell value={s.timeTo} onSave={(v) => tp.handleUpdateSession(s.id, { timeTo: v || null })} canEdit inputType="time" className="w-16" />
          </div>
        ) : (
          <span>{timeDisplay || "—"}</span>
        )}
      </td>
      <td className="px-2 py-2">
        <InlineEditCell value={s.venue} onSave={(v) => tp.handleUpdateSession(s.id, { venue: v || null })} canEdit={canEdit} placeholder="—" />
      </td>
      {Array.from({ length: colCount }, (_, i) => {
        const fi = sw.focusItems[i];
        return (
          <td key={i} className="px-2 py-2 border-l border-border" colSpan={2}>
            {fi ? (
              <div>
                <SongPicker
                  songs={tp.songs}
                  currentSongId={fi.songId}
                  currentSongName={fi.songName}
                  onSelect={(songId) => tp.handleUpdateFocusItem(fi.id, songId, fi.comment)}
                  canEdit={canEdit}
                  placeholder="—"
                />
                <InlineEditCell
                  value={fi.comment}
                  onSave={(v) => tp.handleUpdateFocusItem(fi.id, fi.songId, v || null)}
                  canEdit={canEdit}
                  placeholder="—"
                  className="text-text-muted text-xs mt-0.5 block"
                />
              </div>
            ) : canEdit ? (
              <button
                onClick={() => tp.handleCreateFocusItem(s.id)}
                className="text-text-subtle hover:text-text-muted text-xs"
              >
                + {i === sw.focusItems.length ? "Add" : ""}
              </button>
            ) : null}
          </td>
        );
      })}
      {canEdit && (
        <td className="px-2 py-2 border-l border-border">
          <button
            onClick={() => tp.handleCreateFocusItem(s.id)}
            className="text-text-subtle hover:text-primary text-sm"
          >
            <Plus size={14} />
          </button>
        </td>
      )}
      {canEdit && (
        <td className="px-1 py-2">
          <button onClick={() => tp.handleDeleteSession(s.id)} className="text-danger hover:text-danger-hover">
            <Trash2 size={14} />
          </button>
        </td>
      )}
    </tr>
  );
}

// ============================================================
// Mobile Cards
// ============================================================

function MobileCards({ tp, canEdit }: { tp: TpHook; canEdit: boolean }) {
  const { t } = useTranslation();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = tp.sessions.map((s) => s.session.id);
    const oldIdx = ids.indexOf(active.id as string);
    const newIdx = ids.indexOf(over.id as string);
    const newOrder = [...ids];
    newOrder.splice(oldIdx, 1);
    newOrder.splice(newIdx, 0, active.id as string);
    tp.handleReorderSessions(newOrder);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={tp.sessions.map((s) => s.session.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3">
          {tp.sessions.map((s, idx) => (
            <SessionCard key={s.session.id} sw={s} index={idx} tp={tp} canEdit={canEdit} />
          ))}
        </div>
      </SortableContext>
      {tp.sessions.length === 0 && (
        <p className="text-text-muted text-sm text-center py-6">{t("termPlan.noSessions")}</p>
      )}
      {canEdit && (
        <button onClick={tp.handleCreateSession} className="flex items-center gap-1 px-3 py-2 mt-3 text-sm border border-border rounded hover:bg-hover-bg w-full justify-center">
          <Plus size={14} /> {t("termPlan.addSession")}
        </button>
      )}
    </DndContext>
  );
}

function SessionCard({ sw, index, tp, canEdit }: { sw: SessionWithFocus; index: number; tp: TpHook; canEdit: boolean }) {
  const s = sw.session;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: s.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  const timeDisplay = s.timeFrom || s.timeTo
    ? `${s.timeFrom ?? ""}–${s.timeTo ?? ""}`
    : null;

  return (
    <div ref={setNodeRef} style={style} className="border border-border rounded-lg p-3 bg-surface">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <span className="font-mono text-text-muted text-sm">
          #{index + 1} · <InlineEditCell value={s.date} onSave={(v) => tp.handleUpdateSession(s.id, { date: v || null })} canEdit={canEdit} inputType="date" placeholder="—" />
        </span>
        {canEdit && (
          <div className="flex items-center gap-1">
            <button onClick={() => tp.handleDeleteSession(s.id)} className="text-danger hover:text-danger-hover">
              <Trash2 size={14} />
            </button>
            <span {...attributes} {...listeners}>
              <GripVertical size={16} className="text-text-subtle cursor-grab" />
            </span>
          </div>
        )}
      </div>
      <div className="text-sm">
        <InlineEditCell value={s.eventType} onSave={(v) => tp.handleUpdateSession(s.id, { eventType: v || null })} canEdit={canEdit} placeholder="—" />
      </div>
      <div className="text-sm">
        {canEdit ? (
          <span className="flex items-center gap-0.5">
            <InlineEditCell value={s.timeFrom} onSave={(v) => tp.handleUpdateSession(s.id, { timeFrom: v || null })} canEdit inputType="time" className="w-16" />
            <span>–</span>
            <InlineEditCell value={s.timeTo} onSave={(v) => tp.handleUpdateSession(s.id, { timeTo: v || null })} canEdit inputType="time" className="w-16" />
          </span>
        ) : (
          <span>{timeDisplay || "—"}</span>
        )}
      </div>
      <div className="text-sm mb-2">
        <InlineEditCell value={s.venue} onSave={(v) => tp.handleUpdateSession(s.id, { venue: v || null })} canEdit={canEdit} placeholder="—" />
      </div>

      {/* Focus items */}
      <FocusItemList sw={sw} tp={tp} canEdit={canEdit} />
    </div>
  );
}

function FocusItemList({ sw, tp, canEdit }: { sw: SessionWithFocus; tp: TpHook; canEdit: boolean }) {
  const { t } = useTranslation();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = sw.focusItems.map((fi) => fi.id);
    const oldIdx = ids.indexOf(active.id as string);
    const newIdx = ids.indexOf(over.id as string);
    const newOrder = [...ids];
    newOrder.splice(oldIdx, 1);
    newOrder.splice(newIdx, 0, active.id as string);
    tp.handleReorderFocusItems(sw.session.id, newOrder);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={sw.focusItems.map((fi) => fi.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-2">
          {sw.focusItems.map((fi) => (
            <FocusItemRow key={fi.id} fi={fi} tp={tp} canEdit={canEdit} />
          ))}
        </div>
      </SortableContext>
      {canEdit && (
        <button
          onClick={() => tp.handleCreateFocusItem(sw.session.id)}
          className="text-text-subtle hover:text-text-muted text-xs mt-2"
        >
          + {t("termPlan.addFocusItem")}
        </button>
      )}
    </DndContext>
  );
}

function FocusItemRow({ fi, tp, canEdit }: { fi: FocusItem; tp: TpHook; canEdit: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: fi.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="flex items-start gap-1">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 text-sm">
          <span className="text-text-muted">♪</span>
          <SongPicker
            songs={tp.songs}
            currentSongId={fi.songId}
            currentSongName={fi.songName}
            onSelect={(songId) => tp.handleUpdateFocusItem(fi.id, songId, fi.comment)}
            canEdit={canEdit}
            placeholder="—"
          />
        </div>
        <div className="ml-4">
          <InlineEditCell
            value={fi.comment}
            onSave={(v) => tp.handleUpdateFocusItem(fi.id, fi.songId, v || null)}
            canEdit={canEdit}
            placeholder="—"
            className="text-text-muted text-xs"
          />
        </div>
      </div>
      {canEdit && (
        <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
          <button onClick={() => tp.handleDeleteFocusItem(fi.id)} className="text-danger hover:text-danger-hover">
            <Trash2 size={12} />
          </button>
          <span {...attributes} {...listeners}>
            <GripVertical size={14} className="text-text-subtle cursor-grab" />
          </span>
        </div>
      )}
    </div>
  );
}
