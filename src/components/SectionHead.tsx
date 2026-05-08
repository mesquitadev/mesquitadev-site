"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function SectionHead({ num, titleKey }: { num: string; titleKey: string }) {
  const { t } = useLanguage();
  return (
    <div className="sec-head reveal">
      <div className="sec-num">{num}</div>
      <h2>{t(titleKey)}</h2>
      <div className="sec-line" />
    </div>
  );
}
