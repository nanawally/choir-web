"use client";

import { useState } from "react";
import Link from "next/link";
import { forgotPassword } from "../../lib/apiClient";
import { useTranslation } from "../../lib/LanguageContext";

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await forgotPassword(email);
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col gap-4 w-72 max-w-[calc(100vw-2rem)]">
        <h1 className="text-2xl font-bold text-center">{t("forgotPassword.title")}</h1>
        {submitted ? (
          <div className="text-center">
            <p className="text-sm">{t("forgotPassword.submitted")}</p>
            <Link href="/login" className="text-sm text-link hover:underline mt-3 inline-block">
              {t("forgotPassword.backToLogin")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <p className="text-sm text-text-muted">{t("forgotPassword.instruction")}</p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("forgotPassword.email")}
              required
              className="border border-border rounded px-3 py-2 text-sm"
              autoFocus
            />
            <button
              type="submit"
              disabled={loading || !email}
              className="px-4 py-2 btn-primary text-sm font-medium disabled:opacity-50"
            >
              {loading ? t("forgotPassword.sending") : t("forgotPassword.sendLink")}
            </button>
            <Link href="/login" className="text-sm text-link hover:underline text-center">
              {t("forgotPassword.backToLogin")}
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
