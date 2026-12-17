"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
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
import { useTranslation } from "../../lib/LanguageContext";
import SortableMember, { type EditMember } from "./SortableMember";

type Chorist = { id: string; firstName: string; lastName: string };

export type EditRole = {
  tempId: string;
  name: string;
  members: EditMember[];
};

export default function SortableRole({
  role,
  onUpdate,
  onDelete,
  chorists,
}: {
  role: EditRole;
  onUpdate: (role: EditRole) => void;
  onDelete: () => void;
  chorists: Chorist[];
}) {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: role.tempId });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const memberSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  function handleMemberDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = role.members.findIndex((m) => m.tempId === active.id);
    const newIndex = role.members.findIndex((m) => m.tempId === over.id);
    onUpdate({ ...role, members: arrayMove(role.members, oldIndex, newIndex) });
  }

  function removeMember(tempId: string) {
    onUpdate({ ...role, members: role.members.filter((m) => m.tempId !== tempId) });
  }

  function addMember() {
    onUpdate({
      ...role,
      members: [
        ...role.members,
        { tempId: crypto.randomUUID(), choristId: "", firstName: "", lastName: "", customName: "" },
      ],
    });
  }

  function updateMember(tempId: string, update: Partial<EditMember>) {
    onUpdate({
      ...role,
      members: role.members.map((m) =>
        m.tempId === tempId ? { ...m, ...update } : m,
      ),
    });
  }

  return (
    <div ref={setNodeRef} style={style} className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <span
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-subtle"
        >
          <GripVertical size={18} />
        </span>
        <input
          value={role.name}
          onChange={(e) => onUpdate({ ...role, name: e.target.value })}
          className="text-lg font-semibold bg-transparent border-b border-border focus:border-primary outline-none flex-1"
          placeholder={t("roles.roleName")}
        />
        <button onClick={onDelete} className="text-subtle hover:text-red-500">
          <Trash2 size={18} />
        </button>
      </div>
      <DndContext
        sensors={memberSensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleMemberDragEnd}
      >
        <SortableContext
          items={role.members.map((m) => m.tempId)}
          strategy={verticalListSortingStrategy}
        >
          <ul className="ml-8 list-disc">
            {role.members.map((member) => (
              <SortableMember
                key={member.tempId}
                member={member}
                chorists={chorists}
                existingIds={new Set(role.members.map((m) => m.choristId).filter(Boolean))}
                onUpdate={(c) => updateMember(member.tempId, c)}
                onRemove={() => removeMember(member.tempId)}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
      <button
        onClick={addMember}
        className="ml-8 mt-1 text-sm text-primary hover:underline"
      >
        {t("roles.addChorist")}
      </button>
    </div>
  );
}
