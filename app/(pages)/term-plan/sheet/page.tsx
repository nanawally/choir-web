"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NavSidebar from "../../../components/NavSidebar";
import { useTranslation } from "../../../lib/LanguageContext";
import { getToken } from "../../../lib/api";
import { usePermissions } from "../../../lib/usePermissions";
import LoadingSpinner from "../../../components/LoadingSpinner";
import AccessDenied from "../../../components/AccessDenied";

const SHEET_ID = process.env.NEXT_PUBLIC_TERM_PLAN_SHEET_ID;

export default function TermPlanSheetPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [hasToken] = useState(() => !!getToken());
  const { canView, loaded } = usePermissions();

  useEffect(() => {
    if (!hasToken) router.push("/login");
  }, [hasToken, router]);

  if (!hasToken) return null;

  return (
    <div className="flex min-h-screen">
      <NavSidebar />
      <div className="flex-1 flex flex-col pt-4 pb-8 md:pt-8 px-4 md:px-[5.56vw]">
        <h1 className="text-2xl md:text-4xl font-bold mb-6 text-center">
          {t("termPlan.title")}
        </h1>
        {!loaded ? (
          <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>
        ) : !canView("term_plan") ? (
          <AccessDenied />
        ) : SHEET_ID ? (
          <iframe
            src={`https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit?embedded=true`}
            className="flex-1 w-full border-0 rounded-lg"
            style={{ minHeight: "70vh" }}
          />
        ) : (
          <p className="text-subtle text-sm text-center">
            {t("termPlan.noSheet")}
          </p>
        )}
      </div>
    </div>
  );
}
