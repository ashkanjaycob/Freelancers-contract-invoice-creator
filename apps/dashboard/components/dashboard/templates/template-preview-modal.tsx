"use client";

import * as React from "react";
import {
  X,
  FileCheck,
  Clock,
  Users,
  ArrowRight,
  Code,
  ScrollText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TemplateItem } from "./../../dashboard/types";

interface TemplatePreviewModalProps {
  template: TemplateItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function TemplatePreviewModal({
  template,
  isOpen,
  onClose,
}: TemplatePreviewModalProps) {
  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative w-full max-w-lg h-full bg-card border-l border-border shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
              <ScrollText className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-bold text-sm sm:text-base tracking-tight truncate">
                {template.name}
              </h2>
              <p className="text-[11px] text-muted-foreground">{template.category}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Body — scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Description */}
          <p className="text-xs text-muted-foreground leading-relaxed">
            {template.description}
          </p>

          {/* Meta Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-secondary/50 border border-border/50 text-center space-y-1">
              <Clock className="w-4 h-4 mx-auto text-muted-foreground" />
              <p className="text-xs font-semibold">~{template.estimatedMinutes} min</p>
              <p className="text-[10px] text-muted-foreground">Est. Time</p>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-border/50 text-center space-y-1">
              <Users className="w-4 h-4 mx-auto text-muted-foreground" />
              <p className="text-xs font-semibold">{template.usageCount}</p>
              <p className="text-[10px] text-muted-foreground">Times Used</p>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-border/50 text-center space-y-1">
              <FileCheck className="w-4 h-4 mx-auto text-muted-foreground" />
              <p className="text-xs font-semibold">{template.clauses.length}</p>
              <p className="text-[10px] text-muted-foreground">Clauses</p>
            </div>
          </div>

          {/* Clauses */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <ScrollText className="w-3.5 h-3.5" />
              Contract Clauses
            </h3>
            <div className="space-y-2">
              {template.clauses.map((clause, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-secondary/40 border border-border/50 text-xs leading-relaxed text-foreground/90"
                  dangerouslySetInnerHTML={{
                    __html: clause.replace(
                      /\{\{([^}]+)\}\}/g,
                      '<code class="px-1 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-mono font-semibold border border-primary/20">{{$1}}</code>'
                    ),
                  }}
                />
              ))}
            </div>
          </div>

          {/* Merge Fields */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5" />
              Merge Fields ({template.mergeFields.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {template.mergeFields.map((field) => (
                <span
                  key={field}
                  className="px-2 py-1 rounded-lg bg-primary/5 text-primary text-[10px] font-mono font-semibold border border-primary/15"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-border/60 shrink-0 flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 rounded-xl text-xs h-9 font-semibold"
          >
            Close
          </Button>
          <Button className="flex-1 rounded-xl text-xs h-9 gap-1.5 font-semibold">
            Use This Template
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
