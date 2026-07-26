"use client";

import * as React from "react";
import { Globe, Calendar, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface LanguageTimezoneData {
  language: string;
  timezone: string;
  dateFormat: string;
}

const LANGUAGES = [
  { code: "en", label: "English (US) - Default" },
  { code: "es", label: "Spanish (Español)" },
  { code: "fr", label: "French (Français)" },
  { code: "de", label: "German (Deutsch)" },
  { code: "ja", label: "Japanese (日本語)" },
  { code: "ar", label: "Arabic (العربية)" },
  { code: "pt", label: "Portuguese (Português)" },
];

const TIMEZONES = [
  { value: "UTC-08:00", label: "(UTC-08:00) Pacific Time (US & Canada)" },
  { value: "UTC-05:00", label: "(UTC-05:00) Eastern Time (US & Canada)" },
  { value: "UTC+00:00", label: "(UTC+00:00) Universal Coordinated Time (UTC / GMT)" },
  { value: "UTC+01:00", label: "(UTC+01:00) Central European Time (Berlin, Paris)" },
  { value: "UTC+04:00", label: "(UTC+04:00) Gulf Standard Time (Dubai, Abu Dhabi)" },
  { value: "UTC+08:00", label: "(UTC+08:00) China Standard Time (Singapore, Beijing)" },
  { value: "UTC+09:00", label: "(UTC+09:00) Japan Standard Time (Tokyo)" },
];

const DATE_FORMATS = [
  { value: "MMM DD, YYYY", label: "Jul 26, 2026 (Standard)" },
  { value: "YYYY-MM-DD", label: "2026-07-26 (ISO 8601 International)" },
  { value: "DD/MM/YYYY", label: "26/07/2026 (UK / Europe)" },
  { value: "MM/DD/YYYY", label: "07/26/2026 (US Standard)" },
];

export function LanguageTimezoneCard() {
  const [data, setData] = React.useState<LanguageTimezoneData>({
    language: "en",
    timezone: "UTC+04:00",
    dateFormat: "MMM DD, YYYY",
  });
  const [isSaved, setIsSaved] = React.useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Language & Regional Settings</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Set your preferred interface language, audit log time zone, and date formats.
            </p>
          </div>
        </div>

        {isSaved && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4" /> Language Settings Saved!
          </div>
        )}
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Preferred Language */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-muted-foreground" /> Interface Language
          </label>
          <select
            value={data.language}
            onChange={(e) => setData({ ...data, language: e.target.value })}
            className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-muted-foreground">
            App UI and official email invitations will be rendered in this language.
          </p>
        </div>

        {/* Timezone Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-muted-foreground" /> System Time Zone
          </label>
          <select
            value={data.timezone}
            onChange={(e) => setData({ ...data, timezone: e.target.value })}
            className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-muted-foreground">
            Used for e-signature audit trail timestamps and deadline calculations.
          </p>
        </div>

        {/* Date Format */}
        <div className="space-y-2 sm:col-span-2">
          <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-muted-foreground" /> Date Display Format
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DATE_FORMATS.map((fmt) => (
              <button
                key={fmt.value}
                type="button"
                onClick={() => setData({ ...data, dateFormat: fmt.value })}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  data.dateFormat === fmt.value
                    ? "border-primary bg-primary/5 text-foreground font-bold shadow-2xs"
                    : "border-border/60 bg-secondary/30 text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className="text-xs font-semibold">{fmt.label}</div>
                <div className="text-[10px] text-muted-foreground font-mono mt-1">
                  Format: {fmt.value}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Save Action */}
      <div className="flex justify-end pt-2 border-t border-border/60">
        <Button onClick={handleSave} className="rounded-xl px-5 h-9 text-xs font-semibold shadow-xs">
          Save Language & Regional Settings
        </Button>
      </div>
    </div>
  );
}
