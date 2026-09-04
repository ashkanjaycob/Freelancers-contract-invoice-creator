import { Sparkles, ShieldCheck, Calendar, Lock, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CurrentPlanCard() {
  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center shrink-0 shadow-xs font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                Current Active Plan
              </h2>
              <span className="inline-flex items-center text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 whitespace-nowrap shrink-0">
                Active Beta Tier
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Full access to all features during the company promotional period.
            </p>
          </div>
        </div>

        {/* Disabled Upgrade Action */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            disabled
            className="rounded-xl px-5 h-9 text-xs font-semibold gap-1.5 opacity-60 cursor-not-allowed"
          >
            <Lock className="w-3.5 h-3.5" /> Plan Upgrade Disabled
          </Button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Plan Tier
          </div>
          <div className="text-base font-extrabold text-foreground">
            Unlimited Free Beta
          </div>
          <div className="text-[11px] text-muted-foreground">
            All features unlocked
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" /> Expiration Date
          </div>
          <div className="text-base font-extrabold text-foreground">
            Until Next Release
          </div>
          <div className="text-[11px] text-muted-foreground">
            Subject to company announcement
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-500" /> Billing Status
          </div>
          <div className="text-base font-extrabold text-emerald-600">
            $0.00 / month
          </div>
          <div className="text-[11px] text-muted-foreground">
            No credit card required
          </div>
        </div>
      </div>

      {/* Official Company Policy Notice Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs dark:text-amber-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold text-foreground">
            Company Billing Policy Notice:
          </strong>{" "}
          Fast E-Contract is currently in an open free access period. Paid
          plans, upgrades, and renewals remain locked and disabled until
          official company pricing decisions are released. All rights reserved
          by company management.
        </div>
      </div>
    </div>
  );
}
