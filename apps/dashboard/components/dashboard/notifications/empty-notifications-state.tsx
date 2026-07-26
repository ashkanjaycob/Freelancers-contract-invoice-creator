import Link from "next/link";
import { BellOff, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyNotificationsStateProps {
  onReset?: () => void;
}

export function EmptyNotificationsState({ onReset }: EmptyNotificationsStateProps) {
  return (
    <div className="p-8 sm:p-12 rounded-3xl border border-dashed border-border/80 bg-card text-center space-y-5 animate-in zoom-in-95 duration-200 max-w-xl mx-auto">
      <div className="w-16 h-16 rounded-3xl bg-secondary text-muted-foreground flex items-center justify-center mx-auto border border-border shadow-xs">
        <BellOff className="w-8 h-8" />
      </div>

      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
          <CheckCircle2 className="w-3.5 h-3.5" /> All Caught Up!
        </div>
        <h3 className="text-xl font-bold text-foreground">No Notifications Found</h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          You have cleared or read all contract activity updates. New signature updates and reminders will appear here automatically.
        </p>
      </div>

      <div className="flex items-center justify-center gap-3 pt-2">
        <Link href="/contracts">
          <Button className="rounded-xl px-5 h-9 text-xs font-semibold gap-1.5 cursor-pointer">
            Go to Contracts <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>

        {onReset && (
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            className="rounded-xl text-xs h-9 cursor-pointer"
          >
            Reset Dev Notifications
          </Button>
        )}
      </div>
    </div>
  );
}
