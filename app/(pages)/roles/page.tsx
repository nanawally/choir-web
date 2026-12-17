"use client";

import { useState, useEffect } from "react";
import NavSidebar from "../../components/NavSidebar";
import { useTranslation } from "../../lib/LanguageContext";
import { usePermissions } from "../../lib/usePermissions";
import { listBoardRoles, saveBoardRoles, type BoardRole } from "../../lib/api/roles";
import { listChorists } from "../../lib/api/chorists";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensors,
  useSensor,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import SortableRole, { type EditRole } from "../../components/roles/SortableRole";
import LoadingSpinner from "../../components/LoadingSpinner";

type Chorist = { id: string; firstName: string; lastName: string };

export default function RolesPage() {
  const { t } = useTranslation();
  const { canView, canEdit, loaded } = usePermissions();
  const [roles, setRoles] = useState<BoardRole[]>([]);
  const [chorists, setChorists] = useState<Chorist[]>([]);
  const [editing, setEditing] = useState(false);
  const [editRoles, setEditRoles] = useState<EditRole[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loaded) return;
    if (!canView("roles")) {
      setLoading(false);
      return;
    }
    Promise.all([listBoardRoles(), listChorists()]).then(([r, c]) => {
      setRoles(r);
      setChorists(c);
      setLoading(false);
    });
  }, [loaded]);

  function startEditing() {
    setEditRoles(
      roles.map((r) => ({
        tempId: crypto.randomUUID(),
        name: r.name,
        members: r.members.map((m) => ({
          tempId: crypto.randomUUID(),
          choristId: m.choristId ?? "",
          firstName: m.firstName,
          lastName: m.lastName,
          customName: m.customName ?? "",
        })),
      })),
    );
    setEditing(true);
  }

  async function saveChanges() {
    setSaving(true);
    const saved = await saveBoardRoles(
      editRoles
        .filter((r) => r.name.trim() || r.members.length > 0)
        .map((r) => ({
          name: r.name,
          members: r.members
            .filter((m) => m.choristId || m.customName)
            .map((m) => ({
              choristId: m.choristId || undefined,
              customName: m.customName || undefined,
            })),
        })),
    );
    setRoles(saved);
    setEditing(false);
    setSaving(false);
  }

  function addRole() {
    setEditRoles([
      ...editRoles,
      { tempId: crypto.randomUUID(), name: "", members: [] },
    ]);
  }

  const roleSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  function handleRoleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = editRoles.findIndex((r) => r.tempId === active.id);
    const newIndex = editRoles.findIndex((r) => r.tempId === over.id);
    setEditRoles(arrayMove(editRoles, oldIndex, newIndex));
  }

  if (!loaded || loading) {
    return (
      <div className="flex min-h-screen">
        <NavSidebar />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (loaded && !canView("roles")) {
    return (
      <div className="flex min-h-screen">
        <NavSidebar />
        <div className="flex-1 flex flex-col pt-4 pb-8 md:pt-8 px-4 md:px-[5.56vw]">
          <h1 className="text-2xl font-bold mb-2">{t("error.accessDenied")}</h1>
          <p className="text-muted">{t("error.accessDeniedDetail")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <NavSidebar />
      <div className="flex-1 flex flex-col pt-4 pb-8 md:pt-8 px-4 md:px-[5.56vw]">
        <h1 className="text-2xl md:text-4xl font-bold mb-6 text-center">{t("roles.title")}</h1>
        {canEdit("roles") && (
          <div className="flex justify-center sm:justify-end mb-6">
            <button
              onClick={editing ? saveChanges : startEditing}
              disabled={saving}
              className="px-3 py-2 btn-primary text-sm font-medium disabled:opacity-50"
            >
              {saving
                ? t("common.saving")
                : editing
                  ? t("roles.saveChanges")
                  : t("roles.editList")}
            </button>
          </div>
        )}

        {editing ? (
          <>
            <DndContext
              sensors={roleSensors}
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis]}
              onDragEnd={handleRoleDragEnd}
            >
              <SortableContext
                items={editRoles.map((r) => r.tempId)}
                strategy={verticalListSortingStrategy}
              >
                {editRoles.map((role) => (
                  <SortableRole
                    key={role.tempId}
                    role={role}
                    onUpdate={(updated) =>
                      setEditRoles(editRoles.map((r) => (r.tempId === updated.tempId ? updated : r)))
                    }
                    onDelete={() =>
                      setEditRoles(editRoles.filter((r) => r.tempId !== role.tempId))
                    }
                    chorists={chorists}
                  />
                ))}
              </SortableContext>
            </DndContext>
            <button
              onClick={addRole}
              className="text-sm text-primary hover:underline"
            >
              {t("roles.addRole")}
            </button>
          </>
        ) : roles.length === 0 ? (
          <p className="text-muted">{t("roles.noRoles")}</p>
        ) : (
          roles.map((role) => (
            <div key={role.id} className="mb-6">
              <h2 className="text-lg font-semibold mb-2">{role.name}</h2>
              <ul className="ml-6 list-disc">
                {role.members.map((m) => (
                  <li key={m.id} className="text-sm py-0.5">
                    {m.choristId ? `${m.firstName} ${m.lastName}` : m.customName}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
