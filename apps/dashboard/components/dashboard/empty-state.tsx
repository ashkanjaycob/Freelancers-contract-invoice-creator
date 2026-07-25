import { Plus, ShieldCheck, Zap, BellRing, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = "Welcome to your contract workspace!",
  description = "You haven't created or received any e-contracts yet. Get started in minutes with secure digital signatures.",
  actionText = "Create First Contract",
  onAction,
}: EmptyStateProps) {
  const highlights = [
    {
      icon: Zap,
      title: "Fast & Effortless",
      desc: "Draft and dispatch legally binding agreements in seconds.",
    },
    {
      icon: ShieldCheck,
      title: "Bank-Grade Security",
      desc: "Encrypted audit trails and tamper-proof signature verification.",
    },
    {
      icon: BellRing,
      title: "Real-time Alerts",
      desc: "Receive instant updates when signers view or complete contracts.",
    },
  ];

  return (
    <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-6 sm:p-10 text-center flex flex-col items-center justify-center space-y-6">
      {/* Welcome Pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-secondary/90 border border-border/80 text-foreground">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Fresh Workspace</span>
      </div>

      {/* Main Heading & Description */}
      <div className="max-w-md space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full max-w-2xl text-left my-2">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="p-4 rounded-xl border border-border/60 bg-background/80 space-y-1.5 transition-all hover:border-border"
            >
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground mb-1">
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-xs font-semibold text-foreground">
                {item.title}
              </div>
              <p className="text-[11px] text-muted-foreground leading-normal">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <Button
          onClick={onAction}
          className="gap-2 rounded-xl px-5 h-9 text-xs sm:text-sm font-semibold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          {actionText}
        </Button>
        <Button
          variant="outline"
          className="rounded-xl px-4 h-9 text-xs sm:text-sm font-medium border-border"
        >
          Explore Templates
        </Button>
      </div>
    </div>
  );
}
