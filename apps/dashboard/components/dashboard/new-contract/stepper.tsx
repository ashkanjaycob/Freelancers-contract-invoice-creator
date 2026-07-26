import { Check } from "lucide-react";
import { StepNumber, StepItem } from "./types";

interface StepperProps {
  currentStep: StepNumber;
  onStepClick: (step: StepNumber) => void;
}

const STEPS: StepItem[] = [
  { number: 1, title: "Party Info", description: "Contracting party & contact" },
  { number: 2, title: "Terms & Content", description: "Contract template & clauses" },
  { number: 3, title: "Signer Rules", description: "Authentication & order" },
  { number: 4, title: "Final Preview", description: "Review exact document" },
  { number: 5, title: "Send & Notify", description: "Select notification channels" },
];

export function Stepper({ currentStep, onStepClick }: StepperProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-2xs space-y-4">
      {/* Desktop Stepper View (sm and up) */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Connecting Line */}
        <div className="absolute top-4 left-10 right-10 h-0.5 bg-border z-0" />

        {STEPS.map((step) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;
          const isNavigable = step.number < currentStep;

          return (
            <div
              key={step.number}
              onClick={() => isNavigable && onStepClick(step.number)}
              className={`relative z-10 flex flex-col items-center text-center px-1 group ${
                isNavigable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 border-2 ${
                  isCompleted
                    ? "bg-foreground text-background border-foreground shadow-xs"
                    : isCurrent
                    ? "bg-background text-foreground border-foreground ring-4 ring-foreground/10"
                    : "bg-muted text-muted-foreground border-border"
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.number}
              </div>
              <div className="mt-2 space-y-0.5">
                <div
                  className={`text-xs font-semibold tracking-tight ${
                    isCurrent || isCompleted ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.title}
                </div>
                <div className="text-[10px] text-muted-foreground hidden lg:block">
                  {step.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Stepper View (below sm) */}
      <div className="block sm:hidden space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-foreground">
            Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1].title}
          </span>
          <span className="text-muted-foreground text-[11px]">
            {Math.round((currentStep / STEPS.length) * 100)}% Complete
          </span>
        </div>
        {/* Mobile Progress Bar */}
        <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-foreground transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
