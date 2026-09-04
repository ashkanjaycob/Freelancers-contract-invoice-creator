import { Check, Lock, Sparkles, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricingPlan } from "./types";

const PLANS: PricingPlan[] = [
  {
    id: "plan_free",
    name: "Free Access Beta",
    price: "$0",
    period: "/ month",
    description: "Full access for early adopters during open evaluation.",
    current: true,
    features: [
      "Unlimited Contract Creation",
      "eIDAS & ESIGN Legal Validity",
      "2FA OTP Security Verification",
      "Full WYSIWYG PDF Viewer",
      "Email, WhatsApp & Telegram Dispatch",
      "Audit Trail & Event Logs",
    ],
  },
  {
    id: "plan_pro",
    name: "Pro Business",
    price: "$29",
    period: "/ month",
    description: "Ideal for growing teams and active freelancers.",
    popular: true,
    features: [
      "Everything in Free Beta",
      "Custom Legal Document Branding",
      "Dedicated Client Signer Portal",
      "Bulk Contract Dispatch API",
      "Custom Webhook Integration",
      "Priority 24/7 Support",
    ],
  },
  {
    id: "plan_enterprise",
    name: "Enterprise Custom",
    price: "$99",
    period: "/ month",
    description: "Advanced compliance & multi-organization workflows.",
    features: [
      "Everything in Pro Business",
      "Custom SLA & Guaranteed Uptime",
      "SSO & SAML Identity Integration",
      "Custom Governing Law Templates",
      "Dedicated Compliance Manager",
      "On-Premise Archival Hashing",
    ],
  },
];

export function PlanComparisonTable() {
  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
      {/* Header */}
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-foreground/80" /> Side-by-Side
            Subscription Plan Comparison
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Compare features across Free Beta, Pro Business, and Enterprise
            tiers.
          </p>
        </div>

        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/10 dark:text-amber-200 border border-amber-500/20 shrink-0 self-start sm:self-auto flex items-center gap-1 whitespace-nowrap">
          <Lock className="w-3.5 h-3.5" /> Upgrades Locked Until Announcement
        </span>
      </div>

      {/* Side-by-Side Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`p-6 rounded-2xl border flex flex-col justify-between space-y-5 transition-all relative ${
              plan.current
                ? "border-primary bg-secondary/30 ring-2 ring-primary/20"
                : plan.popular
                  ? "border-border bg-card shadow-md"
                  : "border-border/60 bg-background/60"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-foreground text-background shadow-2xs whitespace-nowrap shrink-0">
                Most Popular
              </span>
            )}

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-foreground">
                    {plan.name}
                  </h3>
                  {plan.current && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 whitespace-nowrap shrink-0">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-foreground">
                  {plan.price}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {plan.period}
                </span>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2 pt-2 border-t border-border/60 text-xs">
                {plan.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-foreground/90 font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disabled Upgrade / Renewal Button */}
            <div className="pt-4 border-t border-border/60">
              {plan.current ? (
                <Button
                  disabled
                  variant="outline"
                  className="w-full rounded-xl text-xs font-semibold h-9 opacity-80 cursor-not-allowed"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-500 mr-1" /> Active
                  Plan
                </Button>
              ) : (
                <Button
                  disabled
                  className="w-full rounded-xl text-xs font-semibold h-9 gap-1.5 opacity-50 cursor-not-allowed"
                >
                  <Lock className="w-3.5 h-3.5" /> Upgrade Disabled
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mandatory Notice */}
      <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 text-xs text-muted-foreground flex items-center gap-2">
        <Info className="w-4 h-4 text-muted-foreground shrink-0" />
        <span>
          <strong>Notice:</strong> Payment processing is currently disabled by
          decision of company leadership. All accounts enjoy full features under
          the Free Beta tier.
        </span>
      </div>
    </div>
  );
}
