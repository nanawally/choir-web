"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { clearToken } from "../lib/api";
import { useTranslation } from "../lib/LanguageContext";
import { usePermissions } from "../lib/usePermissions";
import { getMe } from "../lib/api/me";
import type { TranslationKey } from "../lib/translations";

const NAV_ITEMS: { href: string; labelKey: TranslationKey; feature?: string }[] = [
  { href: "/concerts", labelKey: "nav.concerts", feature: "concerts" },
  { href: "/songs", labelKey: "nav.songs", feature: "songs" },
  { href: "/songbooks", labelKey: "nav.songbooks", feature: "songbooks" },
  { href: "/chorists", labelKey: "nav.chorists", feature: "chorists" },
  { href: "/voice-groups", labelKey: "nav.voiceGroups", feature: "voice_groups" },
  { href: "/base-formations", labelKey: "nav.baseFormations", feature: "base_formations" },
  { href: "/krysslistan", labelKey: "nav.krysslistan", feature: "krysslistan" },
  { href: "/term-plan", labelKey: "nav.termPlan", feature: "term_plan" },
  { href: "/roles", labelKey: "nav.roles", feature: "roles" },
  { href: "/settings", labelKey: "nav.settings" },
];

function getInitials(username: string): string {
  if (username.length < 4) return username.slice(0, 2).toUpperCase();
  return (username[0] + username[3]).toUpperCase();
}

export default function NavSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation();
  const { canView, groups, loaded } = usePermissions();
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [popoverPos, setPopoverPos] = useState<{ left: number; bottom: number } | null>(null);

  useEffect(() => {
    getMe().then((me) => { if (me) setUsername(me.username); });
  }, []);

  useEffect(() => {
    if (popoverOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPopoverPos({ left: rect.right + 8, bottom: window.innerHeight - rect.bottom });
    }
  }, [popoverOpen]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        popoverRef.current && !popoverRef.current.contains(e.target as Node) &&
        buttonRef.current && !buttonRef.current.contains(e.target as Node)
      ) {
        setPopoverOpen(false);
      }
    }
    if (popoverOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [popoverOpen]);

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.feature || !loaded || canView(item.feature),
  );

  const navContent = (
    <>
      <Link
        href="/"
        className="mb-6 px-3"
        onClick={() => setOpen(false)}
      >
        <Image
          src="/melisma-logo.png"
          alt="melisma"
          width={160}
          height={48}
          className="h-[clamp(1.4rem,1.7vw,1.9rem)] w-auto max-w-full"
          priority
        />
      </Link>
      <div className="flex flex-col gap-0.5 min-w-0">
        {visibleItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={`px-3 py-2 rounded text-sm md:text-[clamp(0.875rem,1vw,1.1rem)] ${
              pathname === item.href
                ? "bg-primary-light text-primary font-medium"
                : "text-muted hover:bg-hover-bg"
            }`}
          >
            {t(item.labelKey)}
          </Link>
        ))}
      </div>
      <div className="mt-auto">
        <button
          ref={buttonRef}
          onClick={() => setPopoverOpen((v) => !v)}
          className="w-9 h-9 rounded-full bg-primary text-white text-sm font-medium flex items-center justify-center"
        >
          {username ? getInitials(username) : ""}
        </button>
      </div>
      {popoverOpen && popoverPos && (
        <div
          ref={popoverRef}
          className="fixed bg-surface border border-border rounded-lg shadow-lg p-3 min-w-[10rem] z-50"
          style={{ left: popoverPos.left, bottom: popoverPos.bottom }}
        >
          {username && (
            <p className="text-sm text-foreground font-medium">{username}</p>
          )}
          {groups.length > 0 && (
            <div className="mt-1">
              {groups.map((g) => (
                <p key={g} className="text-sm text-primary">{g}</p>
              ))}
            </div>
          )}
          <hr className="my-2 border-border" />
          <button
            onClick={() => {
              clearToken();
              router.push("/login");
            }}
            className="text-sm text-subtle hover:text-muted text-left w-full"
          >
            {t("nav.logOut")}
          </button>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-surface border border-border rounded-lg p-2 shadow-sm"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-overlay"
            onClick={() => setOpen(false)}
          />
          <nav className="relative w-56 h-full bg-surface py-8 px-4 flex flex-col shadow-lg overflow-hidden">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-subtle hover:text-muted"
            >
              <X size={20} />
            </button>
            {navContent}
          </nav>
        </div>
      )}

      {/* Desktop sidebar */}
      <nav className="hidden md:flex w-[16.67vw] shrink-0 border-r border-border py-8 px-4 flex-col h-screen sticky top-0 overflow-hidden">
        {navContent}
      </nav>
    </>
  );
}
