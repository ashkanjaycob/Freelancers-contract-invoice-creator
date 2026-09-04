import { CreditCard, Lock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PaymentMethodsCard() {
  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-4">
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-foreground/80" /> Saved Payment
            Methods
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage credit cards and payment authorization gateways.
          </p>
        </div>

        <Button
          disabled
          size="sm"
          className="rounded-xl text-xs gap-1.5 opacity-50 cursor-not-allowed shrink-0 self-start sm:self-auto"
        >
          <Lock className="w-3.5 h-3.5" /> Add Payment Method Disabled
        </Button>
      </div>

      <div className="p-4 rounded-2xl bg-secondary/30 border border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-8 rounded-lg bg-background border border-border flex items-center justify-center font-bold text-foreground font-mono">
            VISA
          </div>
          <div>
            <div className="font-bold text-foreground flex flex-wrap items-center gap-2">
              <span>Visa ending in •••• 4242</span>
              <span className="inline-flex items-center text-[10px] px-2 py-0.2 rounded-full font-bold bg-primary/10 text-primary border border-primary/20 whitespace-nowrap shrink-0">
                Default Test Method
              </span>
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">
              Expires 12 / 2028 • Linked to Free Beta Tier
            </div>
          </div>
        </div>

        <div className="text-[11px] dark:text-emerald-400 font-semibold flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> No Charges During Beta
        </div>
      </div>
    </div>
  );
}
