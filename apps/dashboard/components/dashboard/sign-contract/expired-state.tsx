import Link from "next/link";
import { AlertTriangle, Clock, ShieldX, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ExpiredStateProps {
  contractId: string;
  reason?: string;
  onClearExpired?: () => void;
}

export function ExpiredState({
  contractId,
  reason = "This signature invitation link has expired or the contract has already been signed/canceled.",
  onClearExpired,
}: ExpiredStateProps) {
  return (
    <div className="max-w-xl mx-auto py-10 space-y-6 text-center animate-in zoom-in-95 duration-200">
      <div className="p-8 sm:p-12 rounded-3xl border border-dashed border-destructive/40 bg-destructive/5 shadow-xl space-y-5">
        <div className="w-16 h-16 rounded-3xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto border border-destructive/20 shadow-xs">
          <ShieldX className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-destructive/10 text-destructive border border-destructive/20">
            <Clock className="w-3.5 h-3.5" /> Signature Link Inactive
          </span>
          <h1 className="text-2xl font-bold text-foreground">
            Signature Link Expired or Invalid
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {reason} (Contract ID: <code className="font-mono font-semibold">#{contractId}</code>)
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-background/80 border border-border/60 text-xs text-muted-foreground text-left space-y-1">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Need access to this contract?
          </div>
          <p>
            Please contact the sender or document issuer to request a new signature link or updated agreement.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Link href="/contracts">
            <Button className="rounded-xl px-5 h-9 text-xs font-semibold gap-1.5">
              <ArrowLeft className="w-4 h-4" /> Return to Dashboard
            </Button>
          </Link>
          {onClearExpired && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearExpired}
              className="rounded-xl text-xs h-9"
            >
              Reset Dev Expired State
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
