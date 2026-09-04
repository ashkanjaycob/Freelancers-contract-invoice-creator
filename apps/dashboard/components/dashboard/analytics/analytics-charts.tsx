"use client";

import * as React from "react";
import { MonthlyVolume, FunnelStep } from "./../../dashboard/types";

// ── Monthly Volume Bar Chart (Pure CSS) ──

interface MonthlyVolumeChartProps {
  data: MonthlyVolume[];
}

export function MonthlyVolumeChart({ data }: MonthlyVolumeChartProps) {
  const maxVal = Math.max(...data.flatMap((d) => [d.drafted, d.sent, d.signed]));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 text-[10px] font-medium text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-muted-foreground/30" /> Drafted
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-500/60" /> Sent
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Signed
        </span>
      </div>

      <div className="flex items-end gap-2 sm:gap-3 h-40">
        {data.map((d) => (
          <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex items-end gap-[2px] h-32">
              {/* Drafted */}
              <div
                className="flex-1 rounded-t-sm bg-muted-foreground/20 transition-all duration-500"
                style={{ height: `${(d.drafted / maxVal) * 100}%`, minHeight: 4 }}
                title={`Drafted: ${d.drafted}`}
              />
              {/* Sent */}
              <div
                className="flex-1 rounded-t-sm bg-blue-500/50 dark:bg-blue-400/50 transition-all duration-500"
                style={{ height: `${(d.sent / maxVal) * 100}%`, minHeight: 4 }}
                title={`Sent: ${d.sent}`}
              />
              {/* Signed */}
              <div
                className="flex-1 rounded-t-sm bg-emerald-500 dark:bg-emerald-400 transition-all duration-500"
                style={{ height: `${(d.signed / maxVal) * 100}%`, minHeight: 4 }}
                title={`Signed: ${d.signed}`}
              />
            </div>
            <span className="text-[10px] font-medium text-muted-foreground">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Signing Funnel Chart (Pure CSS) ──

interface SigningFunnelChartProps {
  data: FunnelStep[];
}

export function SigningFunnelChart({ data }: SigningFunnelChartProps) {
  const colors = [
    "bg-primary",
    "bg-blue-500",
    "bg-cyan-500",
    "bg-emerald-500",
    "bg-emerald-600",
  ];

  return (
    <div className="space-y-2.5">
      {data.map((step, i) => (
        <div key={step.label} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium">{step.label}</span>
            <span className="text-muted-foreground">
              {step.value}{" "}
              <span className="text-[10px]">({step.percentage}%)</span>
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-secondary/60 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${colors[i] || colors[0]}`}
              style={{ width: `${step.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
