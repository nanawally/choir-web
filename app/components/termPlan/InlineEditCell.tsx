"use client";

import { useState, useRef, useEffect } from "react";

type Props = {
  value: string | null;
  onSave: (value: string) => void;
  canEdit: boolean;
  placeholder?: string;
  className?: string;
  inputType?: "text" | "date" | "time";
};

export default function InlineEditCell({ value, onSave, canEdit, placeholder, className = "", inputType = "text" }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  function handleBlur() {
    setEditing(false);
    if (draft !== (value ?? "")) onSave(draft);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      (e.target as HTMLInputElement).blur();
    } else if (e.key === "Escape") {
      setDraft(value ?? "");
      setEditing(false);
    }
  }

  if (!canEdit || !editing) {
    return (
      <span
        className={`${className} ${canEdit ? "cursor-pointer hover:bg-hover-bg rounded px-1 -mx-1" : ""} ${!value ? "text-text-subtle italic" : ""}`}
        onClick={canEdit ? () => { setDraft(value ?? ""); setEditing(true); } : undefined}
      >
        {value || placeholder || "\u00A0"}
      </span>
    );
  }

  return (
    <input
      ref={inputRef}
      type={inputType}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className={`${className} border border-border rounded px-1 bg-surface text-sm w-full`}
    />
  );
}
