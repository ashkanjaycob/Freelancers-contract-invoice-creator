"use client";

import * as React from "react";
import { Settings2, RefreshCw, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DevControlsProps {
  isLoading: boolean;
  setIsLoading: (val: boolean | ((prev: boolean) => boolean)) => void;
  isEmpty?: boolean;
  setIsEmpty?: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export function DevControls({
  isLoading,
  setIsLoading,
  isEmpty = false,
  setIsEmpty,
}: DevControlsProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Dev Control Drawer */}
      {isOpen && (
        <div className="mb-3 w-72 p-4 rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-xl text-card-foreground space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-foreground/80" />
              <span className="font-semibold text-xs tracking-tight uppercase text-muted-foreground">
                Dev Testing Panel
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground p-1 rounded-md transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {/* Toggle Loading State */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">Skeleton Loading</span>
              <button
                onClick={() => setIsLoading((prev) => !prev)}
                className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${
                  isLoading
                    ? "bg-foreground justify-end"
                    : "bg-muted justify-start"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full transition-transform ${
                    isLoading ? "bg-background" : "bg-muted-foreground/60"
                  }`}
                />
              </button>
            </div>

            {/* Toggle Empty vs Mock State */}
            {setIsEmpty && (
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium">Empty State</span>
                <button
                  onClick={() => setIsEmpty((prev) => !prev)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${
                    isEmpty
                      ? "bg-foreground justify-end"
                      : "bg-muted justify-start"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full transition-transform ${
                      isEmpty ? "bg-background" : "bg-muted-foreground/60"
                    }`}
                  />
                </button>
              </div>
            )}
          </div>

          {/* Action: Simulate Async Load */}
          <div className="pt-2 border-t border-border/60">
            <Button
              variant="outline"
              size="sm"
              onClick={simulateLoading}
              disabled={isLoading}
              className="w-full text-xs gap-2 rounded-xl h-8"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
              Simulate 1.5s Load
            </Button>
          </div>
        </div>
      )}

      {/* Floating Toggle Pill Button */}
      <Button
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-full shadow-lg gap-2 h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95"
      >
        <Settings2 className="w-4 h-4" />
        <span className="text-xs font-semibold">Dev Controls</span>
        {(isLoading || isEmpty) && (
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        )}
      </Button>
    </div>
  );
}
