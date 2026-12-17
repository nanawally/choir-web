"use client";

import { useState, useEffect, useRef } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";

type Chorist = { id: string; firstName: string; lastName: string };

export type EditMember = {
  tempId: string;
  choristId: string;
  firstName: string;
  lastName: string;
  customName: string;
};

export default function SortableMember({
  member,
  chorists,
  existingIds,
  onUpdate,
  onRemove,
}: {
  member: EditMember;
  chorists: Chorist[];
  existingIds: Set<string>;
  onUpdate: (member: Partial<EditMember>) => void;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: member.tempId });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const isNew = !member.choristId && !member.customName;
  const [editing, setEditing] = useState(isNew);
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  useEffect(() => {
    if (!editing) return;
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        commitSearch();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [editing, search]);

  const searchLower = search.toLowerCase();
  const filtered = chorists.filter(
    (c) =>
      !existingIds.has(c.id) &&
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchLower),
  );

  function selectChorist(c: Chorist) {
    onUpdate({ choristId: c.id, firstName: c.firstName, lastName: c.lastName, customName: "" });
    setEditing(false);
    setSearch("");
  }

  function commitSearch() {
    const trimmed = search.trim();
    if (trimmed) {
      onUpdate({ choristId: "", firstName: "", lastName: "", customName: trimmed });
    }
    setEditing(false);
    setSearch("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      commitSearch();
    }
  }

  const displayName = member.choristId
    ? `${member.firstName} ${member.lastName}`
    : member.customName || "";

  return (
    <li ref={setNodeRef} style={style} className="flex items-center gap-1.5 py-0.5">
      <span
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-subtle"
      >
        <GripVertical size={14} />
      </span>
      {editing ? (
        <div className="relative flex-1">
          <input
            ref={inputRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={displayName || "Search or type a name..."}
            className="w-full border border-border rounded px-2 py-0.5 text-sm bg-transparent"
          />
          {search && filtered.length > 0 && (
            <div
              ref={dropdownRef}
              className="absolute z-10 left-0 right-0 top-full mt-0.5 bg-surface border border-border rounded shadow-lg max-h-48 overflow-y-auto"
            >
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => selectChorist(c)}
                  className="w-full text-left px-2 py-1 text-sm hover:bg-hover-bg"
                >
                  {c.firstName} {c.lastName}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <span
          onClick={() => setEditing(true)}
          className="flex-1 text-sm cursor-pointer hover:text-primary"
        >
          {displayName}
        </span>
      )}
      <button onClick={onRemove} className="text-subtle hover:text-red-500">
        <Trash2 size={14} />
      </button>
    </li>
  );
}
