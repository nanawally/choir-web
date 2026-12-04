"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { resetPassword } from "../../lib/apiClient";
import { useTranslation } from "../../lib/LanguageContext";
import { validatePassword } from "../../lib/validation";
import LoadingSpinner from "../../components/LoadingSpinner";

function ResetPasswordForm() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage(t("resetPassword.mismatch"));
      return;
    }
    const pwError = validatePassword(password, t);
    if (pwError) {
      setMessage(pwError);
      return;
    }
    setLoading(true);
    setMessage("");
    const result = await resetPassword(token!, password);
    if (result.ok) {
      setSuccess(true);
    } else {
      setMessage(result.error === "Invalid or expired token" ? t("resetPassword.invalidToken") : result.error);
    }
    setLoading(false);
  }

  const wrapper = "flex min-h-screen items-center justify-center";
  const inner = "flex flex-col gap-4 w-72 max-w-[calc(100vw-2rem)]";

  if (!token) {
    return (
      <div className={wrapper}>
        <div className={inner}>
          <h1 className="text-2xl font-bold text-center">{t("resetPassword.title")}</h1>
          <p className="text-danger text-sm text-center">{t("resetPassword.invalidToken")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={wrapper}>
      <div className={inner}>
        <h1 className="text-2xl font-bold text-center">{t("resetPassword.title")}</h1>
        {success ? (
          <div className="flex flex-col gap-2 items-center">
            <p className="text-sm text-success">{t("resetPassword.success")}</p>
            <Link href="/login" className="text-sm text-link hover:underline">
              {t("resetPassword.goToLogin")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleReset} className="flex flex-col gap-3">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("resetPassword.newPassword")}
              required
              className="border border-border rounded px-3 py-2 text-sm"
              autoFocus
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t("resetPassword.confirmPassword")}
              required
              className="border border-border rounded px-3 py-2 text-sm"
            />
            {message && <p className="text-danger text-sm text-center">{message}</p>}
            <button
              type="submit"
              disabled={loading || !password || !confirmPassword}
              className="px-4 py-2 btn-primary text-sm font-medium disabled:opacity-50"
            >
              {loading ? t("resetPassword.resetting") : t("resetPassword.reset")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><LoadingSpinner /></div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
