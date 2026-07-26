import { CheckCircle2, FileEdit, Send, Eye, PenTool, Check } from "lucide-react";
import { TimelineStep } from "../types";

interface ProgressTimelineProps {
  steps?: TimelineStep[];
}

const defaultSteps: TimelineStep[] = [
  { id: "1", title: "Create", description: "Contract drafted", timestamp: "Jul 24, 10:15 AM", status: "completed" },
  { id: "2", title: "Send", description: "Dispatched to signers", timestamp: "Jul 24, 10:20 AM", status: "completed" },
  { id: "3", title: "Viewed", description: "Opened by recipient", timestamp: "Jul 24, 11:05 AM", status: "completed" },
  { id: "4", title: "Signed", description: "Digitally signed", timestamp: "Jul 24, 02:45 PM", status: "completed" },
  { id: "5", title: "Complete", description: "Finalized & locked", timestamp: "Jul 24, 04:32 PM", status: "completed" },
];

export function ProgressTimeline({ steps = defaultSteps }: ProgressTimelineProps) {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return FileEdit;
      case 1:
        return Send;
      case 2:
        return Eye;
      case 3:
        return PenTool;
      default:
        return CheckCircle2;
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <h3 className="font-semibold text-base text-foreground">Contract Progress Timeline</h3>
        <span className="text-xs text-muted-foreground font-medium">5-Step Audit Flow</span>
      </div>

      {/* Desktop Horizontal View (md and up) */}
      <div className="hidden md:flex items-start justify-between relative py-3">
        {/* Connecting Line */}
        <div className="absolute top-8 left-8 right-8 h-0.5 bg-border/80 z-0" />

        {steps.map((step, index) => {
          const Icon = getStepIcon(index);
          const isCompleted = step.status === "completed";
          const isCurrent = step.status === "current";

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center px-2 flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-xs border-2 transition-all ${
                  isCompleted
                    ? "bg-foreground text-background border-foreground shadow-xs"
                    : isCurrent
                    ? "bg-background text-foreground border-foreground ring-4 ring-foreground/10"
                    : "bg-muted text-muted-foreground border-border"
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <div className="mt-3 space-y-0.5">
                <div className={`text-xs font-bold ${isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.title}
                </div>
                <div className="text-[11px] text-muted-foreground leading-tight">{step.description}</div>
                {step.timestamp && (
                  <div className="text-[10px] text-muted-foreground/80 font-medium pt-0.5">{step.timestamp}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Vertical View (below md) */}
      <div className="flex md:hidden flex-col space-y-4 relative pl-3 py-1">
        {/* Vertical Line */}
        <div className="absolute top-4 bottom-4 left-6 w-0.5 bg-border/80 z-0" />

        {steps.map((step, index) => {
          const Icon = getStepIcon(index);
          const isCompleted = step.status === "completed";
          const isCurrent = step.status === "current";

          return (
            <div key={step.id} className="relative z-10 flex items-start gap-3.5">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 transition-all ${
                  isCompleted
                    ? "bg-foreground text-background border-foreground shadow-2xs"
                    : isCurrent
                    ? "bg-background text-foreground border-foreground ring-2 ring-foreground/20"
                    : "bg-muted text-muted-foreground border-border"
                }`}
              >
                {isCompleted ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3 h-3" />}
              </div>
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.title}
                  </span>
                  {step.timestamp && (
                    <span className="text-[10px] text-muted-foreground">{step.timestamp}</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
