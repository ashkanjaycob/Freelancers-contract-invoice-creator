"use client";

import * as React from "react";
import { Calendar as CalendarIcon, X } from "lucide-react";

interface DatePickerProps {
  value: string;
  onChange: (dateStr: string) => void;
  label?: string;
}

export function DatePicker({ value, onChange, label = "Signing Expiration Date" }: DatePickerProps) {
  // Helper to format ISO YYYY-MM-DD
  const formatDateISO = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handlePresetSelect = (daysFromNow: number) => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysFromNow);
    onChange(formatDateISO(targetDate));
  };

  // Calculate remaining days hint
  const getDaysHint = () => {
    if (!value) return null;
    try {
      const parts = value.split("-");
      if (parts.length === 3) {
        const target = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        target.setHours(0, 0, 0, 0);
        const diffTime = target.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Expires today";
        if (diffDays > 0) return `Expires in ${diffDays} day${diffDays === 1 ? "" : "s"}`;
        if (diffDays < 0) return `Expired ${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? "" : "s"} ago`;
      }
    } catch {
      // Ignore
    }
    return null;
  };

  const daysHint = getDaysHint();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <CalendarIcon className="w-3.5 h-3.5 text-muted-foreground" /> {label}
        </label>
        {daysHint && (
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            {daysHint}
          </span>
        )}
      </div>

      {/* Quick Preset Buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { label: "7 Days", days: 7 },
          { label: "14 Days", days: 14 },
          { label: "30 Days", days: 30 },
          { label: "60 Days", days: 60 },
        ].map((preset) => (
          <button
            key={preset.days}
            type="button"
            onClick={() => handlePresetSelect(preset.days)}
            className="text-[11px] font-medium px-2.5 py-1 rounded-lg border border-border/60 bg-background hover:bg-secondary/80 hover:border-border transition-all text-muted-foreground hover:text-foreground cursor-pointer"
          >
            +{preset.label}
          </button>
        ))}
      </div>

      {/* Custom Styled Date Picker Input */}
      <div className="relative">
        <div className="relative flex items-center">
          <CalendarIcon className="w-4 h-4 absolute left-3.5 text-muted-foreground pointer-events-none" />
          <input
            type="date"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full pl-10 pr-9 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer font-medium"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-3 text-muted-foreground hover:text-foreground p-0.5 rounded-md cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
