"use client";

import * as React from "react";
import { ShieldCheck, Eye, ShieldAlert } from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  UserBillingCard,
  CurrentPlanCard,
  PlanComparisonTable,
  PaymentHistoryTable,
  PaymentMethodsCard,
  DevControls,
  BillingPageSkeleton,
} from "@/components/dashboard";

export default function BillingPage() {
  const [viewRole, setViewRole] = React.useState<"user" | "admin">("user");
  const [isLoading, setIsLoading] = React.useState(false);

  return (
    <AppLayout>
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Header with Role Toggle (User View vs Admin View) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                Subscription & Access Information
              </h1>
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                Free Access Tiers
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              View your current account status and official company access
              terms.
            </p>
          </div>

          {/* Role Switch Controls */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/60 border border-border/60 text-xs shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setViewRole("user")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                viewRole === "user"
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> User View
            </button>

            <button
              onClick={() => setViewRole("admin")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                viewRole === "admin"
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" /> Admin View
            </button>
          </div>
        </div>

        {isLoading ? (
          <BillingPageSkeleton />
        ) : viewRole === "user" ? (
          /* ================= USER VIEW (Default Clean Card) ================= */
          <div className="space-y-6 animate-in fade-in duration-200">
            <UserBillingCard />
          </div>
        ) : (
          /* ================= ADMIN VIEW (Full Billing Management Controls) ================= */
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-4 h-4 text-amber-500" /> Admin Mode
                Active — Previewing full pricing matrices & billing history
                tools
              </span>
              <Button
                size="xs"
                variant="outline"
                onClick={() => setViewRole("user")}
                className="rounded-lg text-[11px] h-7 cursor-pointer"
              >
                Switch to User View
              </Button>
            </div>

            {/* 1. Current Active Plan Overview Card */}
            <CurrentPlanCard />

            {/* 2. Side-by-Side Plan Comparison Table (Disabled with Company Policy Notice) */}
            <PlanComparisonTable />

            {/* 3. Saved Payment Methods */}
            <PaymentMethodsCard />

            {/* 4. Payment History & Statements Table */}
            <PaymentHistoryTable />
          </div>
        )}
      </div>

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />
    </AppLayout>
  );
}
