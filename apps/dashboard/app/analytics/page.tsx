"use client";

import * as React from "react";
import {
  BarChart3,
  Clock,
  FileCheck,
  TrendingUp,
  Download,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  MOCK_ANALYTICS,
  DevControls,
  AnalyticsPageSkeleton,
} from "@/components/dashboard";
import {
  AnalyticsKpiGrid,
  MonthlyVolumeChart,
  SigningFunnelChart,
} from "@/components/dashboard/analytics";

type TimeRange = "7d" | "30d" | "quarter" | "ytd";

const TIME_RANGES: { key: TimeRange; label: string }[] = [
  { key: "7d", label: "Last 7 Days" },
  { key: "30d", label: "Last 30 Days" },
  { key: "quarter", label: "This Quarter" },
  { key: "ytd", label: "Year to Date" },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = React.useState<TimeRange>("30d");

  // Dev Controls
  const [isLoading, setIsLoading] = React.useState(false);
  const [isEmpty, setIsEmpty] = React.useState(false);

  const data = MOCK_ANALYTICS;

  return (
    <AppLayout>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
              <BarChart3 className="w-7 h-7 text-primary" />
              Analytics & Insights
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Track signing velocity, completion rates, and contract performance across your workspace.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 rounded-xl text-xs h-9 font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {TIME_RANGES.map((tr) => {
            const isActive = timeRange === tr.key;
            return (
              <button
                key={tr.key}
                onClick={() => setTimeRange(tr.key)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold shadow-2xs"
                    : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {tr.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        {isLoading ? (
          <AnalyticsPageSkeleton />
        ) : isEmpty ? (
          <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[320px]">
            <div className="w-12 h-12 rounded-2xl bg-secondary/80 text-muted-foreground flex items-center justify-center border border-border/60">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="text-base font-semibold text-foreground">
                No analytics data yet
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Send your first contract to start seeing performance metrics and insights.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {/* KPI Cards */}
            <AnalyticsKpiGrid
              completionRate={data.completionRate}
              completionDelta={data.completionDelta}
              medianTurnaroundHours={data.medianTurnaroundHours}
              activePipelineValue={data.activePipelineValue}
              signatureVelocity={data.signatureVelocity}
            />

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Monthly Volume */}
              <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm tracking-tight flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      Monthly Contract Volume
                    </h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Drafted vs Sent vs Signed contracts per month
                    </p>
                  </div>
                </div>
                <MonthlyVolumeChart data={data.monthlyVolume} />
              </div>

              {/* Signing Funnel */}
              <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
                <div>
                  <h3 className="font-semibold text-sm tracking-tight flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-primary" />
                    Signing Funnel Breakdown
                  </h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Conversion from Draft to Completion
                  </p>
                </div>
                <SigningFunnelChart data={data.signingFunnel} />
              </div>
            </div>

            {/* Template Performance Table */}
            <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
              <div className="p-5 sm:p-6 border-b border-border">
                <h3 className="font-semibold text-sm tracking-tight flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  Template Turnaround Performance
                </h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Average time from Sent to Signed for each template type
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                    <tr>
                      <th className="px-6 py-3 font-medium">Template</th>
                      <th className="px-6 py-3 font-medium">Category</th>
                      <th className="px-6 py-3 font-medium">Avg Turnaround</th>
                      <th className="px-6 py-3 font-medium">Total Signed</th>
                      <th className="px-6 py-3 font-medium">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {data.templatePerformance.map((tp) => {
                      const maxHours = Math.max(...data.templatePerformance.map((t) => t.avgHours));
                      const pct = (tp.avgHours / maxHours) * 100;
                      return (
                        <tr key={tp.templateName} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-3.5 font-medium text-xs">{tp.templateName}</td>
                          <td className="px-6 py-3.5 text-muted-foreground text-xs">{tp.category}</td>
                          <td className="px-6 py-3.5 font-semibold text-xs">{tp.avgHours}h</td>
                          <td className="px-6 py-3.5 text-xs">{tp.totalSigned}</td>
                          <td className="px-6 py-3.5">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 rounded-full bg-secondary/60 overflow-hidden max-w-[120px]">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    tp.avgHours <= 10
                                      ? "bg-emerald-500"
                                      : tp.avgHours <= 18
                                      ? "bg-amber-500"
                                      : "bg-red-400"
                                  }`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="text-[10px] text-muted-foreground w-7 text-right">
                                {tp.avgHours <= 10 ? "Fast" : tp.avgHours <= 18 ? "Avg" : "Slow"}
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dev Controls */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isEmpty}
        setIsEmpty={setIsEmpty}
      />
    </AppLayout>
  );
}
