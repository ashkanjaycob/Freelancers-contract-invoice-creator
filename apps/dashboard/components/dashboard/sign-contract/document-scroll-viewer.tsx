"use client";

import * as React from "react";
import { FileText, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DocumentScrollViewerProps {
  title: string;
  content: string;
  amount: string;
  parties: string;
  onHasScrolledToBottomChange: (hasScrolled: boolean) => void;
}

export function DocumentScrollViewer({
  title,
  content,
  amount,
  parties,
  onHasScrolledToBottomChange,
}: DocumentScrollViewerProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [hasReachedBottom, setHasReachedBottom] = React.useState(false);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;

    const scrollTop = el.scrollTop;
    const scrollHeight = el.scrollHeight - el.clientHeight;
    if (scrollHeight <= 0) {
      setScrollProgress(100);
      if (!hasReachedBottom) {
        setHasReachedBottom(true);
        onHasScrolledToBottomChange(true);
      }
      return;
    }

    const progress = Math.min(Math.round((scrollTop / scrollHeight) * 100), 100);
    setScrollProgress(progress);

    if (progress >= 90 && !hasReachedBottom) {
      setHasReachedBottom(true);
      onHasScrolledToBottomChange(true);
    }
  };

  const scrollToBottom = () => {
    const el = containerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
      setScrollProgress(100);
      setHasReachedBottom(true);
      onHasScrolledToBottomChange(true);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card shadow-2xs overflow-hidden flex flex-col space-y-0">
      {/* Document Header Toolbar */}
      <div className="p-4 border-b border-border bg-muted/40 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-semibold text-foreground truncate min-w-0">
          <FileText className="w-4 h-4 text-foreground/70 shrink-0" />
          <span className="truncate">{title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasReachedBottom ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" /> Reviewed to End
            </span>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={scrollToBottom}
              className="rounded-lg text-[11px] gap-1"
            >
              Scroll to End <ChevronDown className="w-3 h-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Progress Line Indicator */}
      <div className="h-1 w-full bg-secondary overflow-hidden">
        <div
          className="h-full bg-foreground transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Scrollable Document Text Pane */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="p-6 sm:p-10 bg-background/50 overflow-y-auto max-h-[480px] min-h-[350px] space-y-6 text-sm font-sans"
      >
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-card border border-border/80 shadow-md space-y-6">
          <div className="border-b border-border pb-4 flex justify-between items-start">
            <div>
              <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
                Legal Binding Document
              </div>
              <h2 className="text-xl font-bold text-foreground mt-1">{title}</h2>
              <div className="text-xs text-muted-foreground mt-0.5">Parties: {parties}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">
                Agreement Value
              </div>
              <div className="text-lg font-extrabold text-foreground">{amount}</div>
            </div>
          </div>

          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-muted-foreground/90 font-normal">
            {content}
          </pre>

          <div className="pt-6 border-t border-border/60 text-[10px] text-muted-foreground flex justify-between items-center">
            <span>Security Hash: 0x8a92b...f102</span>
            <span>Fast E-Contract Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
