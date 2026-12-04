"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import NavSidebar from "../../components/NavSidebar";
import { useTranslation } from "../../lib/LanguageContext";
import { getTokenRole, clearToken } from "../../lib/apiClient";
import { getMe, changePassword, setEmail, deleteMyAccount } from "../../lib/api/me";
import { validatePassword } from "../../lib/validation";
import { useRouter } from "next/navigation";
import Modal from "../../components/Modal";

type Theme = "system" | "light" | "dark";

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem("melisma-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* SSR */
  }
  return "system";
}

function applyTheme(theme: Theme) {
  localStorage.setItem("melisma-theme", theme);
  if (
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme:dark)").matches)
  ) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

export default function SettingsPage() {
  const { lang, setLang, t } = useTranslation();
  const router = useRouter();
  const isAdmin = useSyncExternalStore(
    () => () => {},
    () => getTokenRole() === "admin",
    () => false,
  );
  const [, forceUpdate] = useState(0);
  const theme = useSyncExternalStore(
    () => () => {},
    getInitialTheme,
    () => "system" as Theme,
  );

  const [username, setUsername] = useState<string | null>(null);
  const [email, setEmailState] = useState<string | null>(null);

  // Change password modal state
  const [showChangePw, setShowChangePw] = useState(false);
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);

  // Email modal state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSuccess, setEmailSuccess] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);

  // Delete account modal state
  const [showDelete, setShowDelete] = useState(false);
  const [deletePw, setDeletePw] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    getMe().then((me) => {
      if (me) {
        setUsername(me.username);
        setEmailState(me.email);
      }
    });
  }, []);

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwError(null);
    if (newPw !== confirmPw) { setPwError(t("settings.passwordMismatch")); return; }
    const pwValidation = validatePassword(newPw, t);
    if (pwValidation) { setPwError(pwValidation); return; }
    setPwLoading(true);
    const result = await changePassword(oldPw, newPw);
    setPwLoading(false);
    if (result === true) {
      setPwSuccess(true);
      setOldPw(""); setNewPw(""); setConfirmPw("");
    } else if (result === "wrong_password") {
      setPwError(t("settings.wrongPassword"));
    } else {
      setPwError("Error");
    }
  }

  function closePwModal() {
    setShowChangePw(false);
    setOldPw(""); setNewPw(""); setConfirmPw("");
    setPwError(null); setPwSuccess(false);
  }

  function openEmailModal() {
    setEmailInput(email ?? "");
    setEmailError(null);
    setEmailSuccess(false);
    setShowEmailModal(true);
  }

  function closeEmailModal() {
    setShowEmailModal(false);
    setEmailInput("");
    setEmailError(null);
    setEmailSuccess(false);
  }

  async function handleSetEmail(e: React.FormEvent) {
    e.preventDefault();
    setEmailError(null);
    const trimmed = emailInput.trim();
    if (trimmed && !trimmed.includes("@")) {
      setEmailError(t("settings.invalidEmail"));
      return;
    }
    setEmailLoading(true);
    const ok = await setEmail(trimmed || null);
    setEmailLoading(false);
    if (ok) {
      setEmailState(trimmed || null);
      setEmailSuccess(true);
    } else {
      setEmailError("Error");
    }
  }

  async function handleDeleteAccount(e: React.FormEvent) {
    e.preventDefault();
    setDeleteError(null);
    setDeleteLoading(true);
    const result = await deleteMyAccount(deletePw);
    setDeleteLoading(false);
    if (result === true) {
      clearToken();
      router.push("/login");
    } else if (result === "wrong_password") {
      setDeleteError(t("settings.wrongPassword"));
    } else {
      setDeleteError("Error");
    }
  }

  function handleThemeChange(next: Theme) {
    applyTheme(next);
    forceUpdate((n) => n + 1);
  }

  const activeBtn = "btn-primary";
  const inactiveBtn = "border border-border text-text-muted hover:bg-hover-bg";

  return (
    <div className="flex min-h-screen">
      <NavSidebar />
      <div className="flex-1 flex flex-col pt-4 pb-8 md:pt-8 px-4 md:px-[5.56vw]">
        <h1 className="text-2xl md:text-4xl font-bold mb-6 text-center">
          {t("settings.title")}
        </h1>

        {/* Change password modal */}
        {showChangePw && (
          <Modal onClose={closePwModal} className="bg-surface rounded-lg shadow-lg p-6 max-w-sm w-[calc(100%-2rem)] flex flex-col gap-4">
              <h2 className="text-lg font-semibold">{t("settings.changePassword")}</h2>
              {pwSuccess ? (
                <>
                  <p className="text-sm text-success">{t("settings.passwordChanged")}</p>
                  <button onClick={closePwModal} className="px-4 py-2 btn-primary text-sm">{t("common.close")}</button>
                </>
              ) : (
                <form onSubmit={handleChangePassword} className="flex flex-col gap-3">
                  <input type="password" value={oldPw} onChange={(e) => setOldPw(e.target.value)} placeholder={t("settings.currentPassword")} required className="border border-border rounded px-3 py-2 text-sm bg-surface" />
                  <input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder={t("settings.newPassword")} required className="border border-border rounded px-3 py-2 text-sm bg-surface" />
                  <input type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} placeholder={t("settings.confirmNewPassword")} required className="border border-border rounded px-3 py-2 text-sm bg-surface" />
                  {pwError && <p className="text-sm text-danger">{pwError}</p>}
                  <div className="flex gap-2">
                    <button type="submit" disabled={pwLoading} className="flex-1 px-4 py-2 btn-primary text-sm">{t("common.save")}</button>
                    <button type="button" onClick={closePwModal} className="flex-1 px-4 py-2 border border-border rounded text-sm hover:bg-hover-bg">{t("common.cancel")}</button>
                  </div>
                </form>
              )}
          </Modal>
        )}

        {/* Email modal */}
        {showEmailModal && (
          <Modal onClose={closeEmailModal} className="bg-surface rounded-lg shadow-lg p-6 max-w-sm w-[calc(100%-2rem)] flex flex-col gap-4">
              <h2 className="text-lg font-semibold">{email ? t("settings.changeEmail") : t("settings.addEmail")}</h2>
              <p className="text-sm text-text-muted">{t("settings.emailDescription")}</p>
              {emailSuccess ? (
                <>
                  <p className="text-sm text-success">{t("settings.emailUpdated")}</p>
                  <button onClick={closeEmailModal} className="px-4 py-2 btn-primary text-sm">{t("common.close")}</button>
                </>
              ) : (
                <form onSubmit={handleSetEmail} className="flex flex-col gap-3">
                  <input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder={t("settings.emailPlaceholder")} className="border border-border rounded px-3 py-2 text-sm bg-surface" autoFocus />
                  {emailError && <p className="text-sm text-danger">{emailError}</p>}
                  <div className="flex gap-2">
                    <button type="submit" disabled={emailLoading} className="flex-1 px-4 py-2 btn-primary text-sm">{t("common.save")}</button>
                    <button type="button" onClick={closeEmailModal} className="flex-1 px-4 py-2 border border-border rounded text-sm hover:bg-hover-bg">{t("common.cancel")}</button>
                  </div>
                  {email && (
                    <button
                      type="button"
                      onClick={async () => {
                        setEmailLoading(true);
                        const ok = await setEmail(null);
                        setEmailLoading(false);
                        if (ok) { setEmailState(null); setEmailSuccess(true); }
                      }}
                      className="text-sm text-danger hover:text-danger-hover"
                    >
                      {t("settings.removeEmail")}
                    </button>
                  )}
                </form>
              )}
          </Modal>
        )}

        {/* Delete account modal */}
        {showDelete && (
          <Modal onClose={() => setShowDelete(false)} className="bg-surface rounded-lg shadow-lg p-6 max-w-sm w-[calc(100%-2rem)] flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-danger">{t("settings.deleteAccount")}</h2>
              <p className="text-sm text-text-muted">{t("settings.deleteAccountConfirm")}</p>
              <form onSubmit={handleDeleteAccount} className="flex flex-col gap-3">
                <input type="password" value={deletePw} onChange={(e) => setDeletePw(e.target.value)} placeholder={t("settings.currentPassword")} required className="border border-border rounded px-3 py-2 text-sm bg-surface" />
                {deleteError && <p className="text-sm text-danger">{deleteError}</p>}
                <div className="flex gap-2">
                  <button type="submit" disabled={deleteLoading} className="flex-1 px-4 py-2 bg-danger text-white rounded text-sm font-medium hover:opacity-90">{t("settings.deleteAccount")}</button>
                  <button type="button" onClick={() => { setShowDelete(false); setDeletePw(""); setDeleteError(null); }} className="flex-1 px-4 py-2 border border-border rounded text-sm hover:bg-hover-bg">{t("common.cancel")}</button>
                </div>
              </form>
          </Modal>
        )}

        <div className="mx-auto w-full max-w-md space-y-4">
          {/* Account */}
          <div className="border border-border rounded-lg p-4">
            <p className="text-sm font-medium text-text-muted mb-1">{t("settings.account")}</p>
            {username && <p className="text-sm font-mono mb-3">{username}</p>}
            {email && (
              <>
                <p className="text-sm font-medium text-text-muted mb-1">{t("settings.email")}</p>
                <p className="text-sm font-mono mb-3">{email}</p>
              </>
            )}
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => setShowChangePw(true)} className="px-3 py-1.5 text-sm border border-border rounded hover:bg-hover-bg">
                {t("settings.changePassword")}
              </button>
              <button onClick={openEmailModal} className="px-3 py-1.5 text-sm border border-border rounded hover:bg-hover-bg">
                {email ? t("settings.changeEmail") : t("settings.addEmail")}
              </button>
              <button onClick={() => setShowDelete(true)} className="px-3 py-1.5 text-sm border border-danger text-danger rounded hover:bg-hover-bg">
                {t("settings.deleteAccount")}
              </button>
            </div>
          </div>

          {/* User management — admin only */}
          {isAdmin && (
            <Link
              href="/settings/users"
              className="block border border-border rounded-lg p-4 hover:bg-hover-bg"
            >
              <span className="text-sm font-medium">{t("settings.users")}</span>
            </Link>
          )}
          {/* Permissions — admin only */}
          {isAdmin && (
            <Link
              href="/settings/permissions"
              className="block border border-border rounded-lg p-4 hover:bg-hover-bg"
            >
              <span className="text-sm font-medium">{t("settings.permissions")}</span>
            </Link>
          )}
          {/* Language */}
          <div className="border border-border rounded-lg p-4">
            <label className="block text-sm font-medium text-text-muted mb-2">
              {t("settings.language")}
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setLang("sv")}
                className={`px-4 py-2 rounded text-sm font-medium ${
                  lang === "sv" ? activeBtn : inactiveBtn
                }`}
              >
                {t("settings.swedish")}
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-4 py-2 rounded text-sm font-medium ${
                  lang === "en" ? activeBtn : inactiveBtn
                }`}
              >
                {t("settings.english")}
              </button>
            </div>
          </div>

          {/* Theme */}
          <div className="border border-border rounded-lg p-4">
            <label className="block text-sm font-medium text-text-muted mb-2">
              {t("settings.theme")}
            </label>
            <div className="flex gap-2">
              {(["system", "light", "dark"] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleThemeChange(opt)}
                  className={`px-4 py-2 rounded text-sm font-medium ${
                    theme === opt ? activeBtn : inactiveBtn
                  }`}
                >
                  {t(
                    `settings.theme${opt.charAt(0).toUpperCase()}${opt.slice(1)}` as "settings.themeSystem",
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Version */}
          <div className="border border-border rounded-lg p-4">
            <p className="text-sm font-medium text-text-muted mb-1">{t("settings.version")}</p>
            <p className="text-xs font-mono text-text-muted">
              {process.env.NEXT_PUBLIC_GIT_SHA
                ? process.env.NEXT_PUBLIC_GIT_SHA.slice(0, 7)
                : "dev"}
            </p>
          </div>

          <Link href="/privacy" className="text-sm text-text-muted hover:underline text-center block">
            {t("nav.privacyPolicy")}
          </Link>
        </div>
      </div>
    </div>
  );
}
