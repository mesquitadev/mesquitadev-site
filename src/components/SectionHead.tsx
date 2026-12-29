"use client";
import { useLanguage } from "@/lib/LanguageContext";
export function SectionHead({ titleKey }: { num?: string; titleKey: string }) {
  const { t } = useLanguage();
  return <div className="sec-head reveal"><h2>{t(titleKey)}</h2></div>;
}
