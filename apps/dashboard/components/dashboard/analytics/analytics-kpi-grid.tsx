"use client";

import * as React from "react";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  Zap,
  CheckCircle2,
} from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string;
  subtext: string;
  delta?: number;
  icon: React.ElementType;
  iconColor: string;
}

function KpiCard({
  label,
  value,
  subtext,
  delta,
  icon: Icon,
  iconColor,
}: KpiCardProps) {
  return (
    <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconColor}`}
        >
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-2xl sm:text-3xl font-bold tracking-tight">{value}</p>
        <div className="flex items-center gap-1.5 text-xs">
          {delta !== undefined && (
            <span
              className={`inline-flex items-center gap-0.5 font-semibold whitespace-nowrap shrink-0 ${
                delta >= 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {delta >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {delta >= 0 ? "+" : ""}
              {delta}%
            </span>
          )}
          <span className="text-muted-foreground">{subtext}</span>
        </div>
      </div>
    </div>
  );
}

interface AnalyticsKpiGridProps {
  completionRate: number;
  completionDelta: number;
  medianTurnaroundHours: number;
  activePipelineValue: string;
  signatureVelocity: number;
}

export function AnalyticsKpiGrid({
  completionRate,
  completionDelta,
  medianTurnaroundHours,
  activePipelineValue,
  signatureVelocity,
}: AnalyticsKpiGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      <KpiCard
        label="Completion Rate"
        value={`${completionRate}%`}
        subtext="month-over-month"
        delta={completionDelta}
        icon={CheckCircle2}
        iconColor="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      />
      <KpiCard
        label="Median Turnaround"
        value={`${medianTurnaroundHours}h`}
        subtext="sent → signed"
        icon={Clock}
        iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
      />
      <KpiCard
        label="Active Pipeline"
        value={activePipelineValue}
        subtext="awaiting execution"
        icon={DollarSign}
        iconColor="bg-amber-500/10 text-amber-600 dark:text-amber-400"
      />
      <KpiCard
        label="Signature Velocity"
        value={`${signatureVelocity}%`}
        subtext="signed within 48h"
        icon={Zap}
        iconColor="bg-purple-500/10 text-purple-600 dark:text-purple-400"
      />
    </div>
  );
}
