"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "../../lib/api";
import { useTranslation } from "../../lib/LanguageContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    setLoading(true);
    const ok = await login(username, password);
    setLoading(false);
    if (ok) {
      router.push("/");
    } else {
      setError(true);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-72 max-w-[calc(100vw-2rem)]">
        <h1 className="text-2xl font-bold text-center">melisma</h1>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder={t("login.username")}
          className="border border-border rounded px-3 py-2 text-sm"
          autoFocus
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t("login.password")}
          className="border border-border rounded px-3 py-2 text-sm"
        />
        {error && (
          <p className="text-danger text-sm text-center">
            {t("login.invalidCredentials")}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 btn-primary text-sm font-medium"
        >
          {loading ? t("login.loggingIn") : t("login.logIn")}
        </button>
        <Link href="/forgot-password" className="text-xs text-text-muted hover:underline text-center">
          {t("login.forgotPassword")}
        </Link>
        <Link href="/privacy" className="text-xs text-text-muted hover:underline text-center">
          {t("nav.privacyPolicy")}
        </Link>
      </form>
    </div>
  );
}
