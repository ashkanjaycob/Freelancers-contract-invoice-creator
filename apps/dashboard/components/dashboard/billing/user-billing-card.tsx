import { Sparkles, ShieldCheck, Calendar, Info, Lock } from "lucide-react";

export function UserBillingCard() {
  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
      {/* User Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-md font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">Your Access Status</h2>
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                100% Free Beta
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Everything you need to create, dispatch, and electronically sign legal contracts.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> No Billing Required
          </span>
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Current Tier
          </div>
          <div className="text-base font-extrabold text-foreground">Open Beta Access</div>
          <div className="text-[11px] text-muted-foreground">Unlimited legal contracts</div>
        </div>

        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" /> Validity Period
          </div>
          <div className="text-base font-extrabold text-foreground">Until Next Release</div>
          <div className="text-[11px] text-muted-foreground">Free for all registered users</div>
        </div>

        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <Lock className="w-3 h-3 text-primary" /> Monthly Cost
          </div>
          <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">$0.00 / month</div>
          <div className="text-[11px] text-muted-foreground">No payment card needed</div>
        </div>
      </div>

      {/* Official Company Notice */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold text-foreground">Notice for Users:</strong> Fast E-Contract is currently in an open free access period. Paid plans, subscription management, and payment processing are disabled until official company pricing announcements. You have full access to all features at no cost.
        </div>
      </div>
    </div>
  );
}
