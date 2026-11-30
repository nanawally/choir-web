"use client";

import { useState, useRef, useEffect } from "react";
import type { Song } from "../../lib/api/songs";

type Props = {
  songs: Song[];
  currentSongId: string | null;
  currentSongName: string | null;
  onSelect: (songId: string | null) => void;
  canEdit: boolean;
  placeholder?: string;
};

export default function SongPicker({ songs, currentSongId, currentSongName, onSelect, canEdit, placeholder = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const searchLower = search.toLowerCase();
  const filtered = songs.filter((s) =>
    s.name.toLowerCase().includes(searchLower) ||
    (s.composer ?? "").toLowerCase().includes(searchLower),
  ).slice(0, 20);

  if (!canEdit) {
    return <span className={!currentSongName ? "text-text-subtle italic" : ""}>{currentSongName || placeholder || "\u00A0"}</span>;
  }

  if (!open) {
    return (
      <span
        className="cursor-pointer hover:bg-hover-bg rounded px-1 -mx-1"
        onClick={() => { setSearch(""); setOpen(true); }}
      >
        {currentSongName || <span className="text-text-subtle italic">{placeholder || "\u00A0"}</span>}
      </span>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <input
        ref={inputRef}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
        placeholder={placeholder}
        className="border border-border rounded px-1 bg-surface text-sm w-full"
      />
      <div className="absolute z-10 top-full left-0 right-0 mt-0.5 bg-surface border border-border rounded shadow-lg max-h-48 overflow-y-auto">
        {currentSongId && (
          <button
            className="w-full text-left px-2 py-1 text-sm text-text-muted hover:bg-hover-bg italic"
            onClick={() => { onSelect(null); setOpen(false); }}
          >
            — Clear —
          </button>
        )}
        {filtered.map((s) => (
          <button
            key={s.id}
            className={`w-full text-left px-2 py-1 text-sm hover:bg-hover-bg ${s.id === currentSongId ? "bg-primary-light" : ""}`}
            onClick={() => { onSelect(s.id); setOpen(false); }}
          >
            {s.name}
            {s.composer && <span className="text-text-muted ml-1">– {s.composer}</span>}
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="px-2 py-1 text-sm text-text-muted italic">No matches</div>
        )}
      </div>
    </div>
  );
}
