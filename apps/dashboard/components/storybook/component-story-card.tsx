"use client";

import * as React from "react";
import { Check, Copy, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ComponentStoryCardProps {
  id: string;
  title: string;
  category: string;
  description: string;
  tag?: "Primitive" | "Molecule" | "Organism" | "Modal" | "Skeleton" | "Chart";
  codeSnippet?: string;
  importPath?: string;
  controls?: React.ReactNode;
  children: React.ReactNode;
}

export function ComponentStoryCard({
  id,
  title,
  category,
  description,
  tag = "Molecule",
  codeSnippet,
  importPath,
  controls,
  children,
}: ComponentStoryCardProps) {
  const [showCode, setShowCode] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const textToCopy = codeSnippet || importPath || "";
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const tagStyles = {
    Primitive: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    Molecule: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    Organism: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Modal: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    Skeleton: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
    Chart: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
  };

  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-2xs overflow-hidden transition-all duration-200 hover:border-border/80"
    >
      {/* Story Header */}
      <div className="px-5 py-3.5 border-b border-border/60 bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
              {title}
            </h3>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0 ${tagStyles[tag]}`}
            >
              {tag}
            </span>
            <span className="text-[11px] text-muted-foreground font-mono">
              {category}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          {controls && (
            <div className="flex items-center gap-1.5 mr-2 pr-2 border-r border-border">
              {controls}
            </div>
          )}

          {(codeSnippet || importPath) && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCode(!showCode)}
              className="h-7 text-[11px] gap-1 rounded-lg"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{showCode ? "Hide Code" : "View Code"}</span>
            </Button>
          )}

          {(codeSnippet || importPath) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-7 text-[11px] gap-1 rounded-lg text-muted-foreground hover:text-foreground"
              aria-label="Copy snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Code Drawer */}
      {showCode && (
        <div className="border-b border-border bg-slate-950 p-4 text-slate-200 font-mono text-xs overflow-x-auto select-text animate-in slide-in-from-top-2 duration-150">
          {importPath && (
            <div className="text-blue-400 mb-2">
              <span className="text-slate-500">{"// Import"}</span>
              <br />
              {importPath}
            </div>
          )}
          {codeSnippet && (
            <div>
              <span className="text-slate-500">{"// Usage"}</span>
              <br />
              <pre className="whitespace-pre">{codeSnippet}</pre>
            </div>
          )}
        </div>
      )}

      {/* Component Live Canvas */}
      <div className="p-6 overflow-x-auto relative">
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
