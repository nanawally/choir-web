"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NavSidebar from "../../components/NavSidebar";
import { useTranslation } from "../../lib/LanguageContext";
import { getToken } from "../../lib/api";
import { usePermissions } from "../../lib/usePermissions";
import LoadingSpinner from "../../components/LoadingSpinner";
import AccessDenied from "../../components/AccessDenied";

const SHEET_ID = process.env.NEXT_PUBLIC_KRYSSLISTAN_SHEET_ID;
const SHEET_URL = SHEET_ID ? `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit` : null;

export default function KrysslistanPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [hasToken] = useState(() => !!getToken());
  const { canView, loaded } = usePermissions();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!hasToken) router.push("/login");
  }, [hasToken, router]);

  if (!hasToken) return null;

  function handleCopyUrl() {
    if (!SHEET_URL) return;
    navigator.clipboard.writeText(SHEET_URL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex min-h-screen">
      <NavSidebar />
      <div className="flex-1 flex flex-col pt-4 pb-8 md:pt-8 px-4 md:px-[5.56vw]">
        <h1 className="text-2xl md:text-4xl font-bold mb-2 md:mb-6 text-center">
          {t("krysslistan.title")}
        </h1>
        {SHEET_URL && (
          <div className="flex justify-center md:justify-end mb-2 md:-mt-5">
            <button
              onClick={handleCopyUrl}
              className="text-sm text-text-muted hover:text-text-primary transition-colors"
            >
              {copied ? t("home.copiedSheetUrl") : t("home.copySheetUrl")}
            </button>
          </div>
        )}
        {!loaded ? (
          <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>
        ) : !canView("krysslistan") ? (
          <AccessDenied />
        ) : SHEET_ID ? (
          <iframe
            src={`https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit?embedded=true`}
            className="flex-1 w-full border-0 rounded-lg"
            style={{ minHeight: "70vh" }}
          />
        ) : (
          <p className="text-subtle text-sm text-center">
            {t("krysslistan.noSheet")}
          </p>
        )}
      </div>
    </div>
  );
}
