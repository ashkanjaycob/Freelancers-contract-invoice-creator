"use client";

import * as React from "react";
import { FileText, Copy, Check, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DocumentViewerProps {
  content?: string;
  title: string;
}

export function DocumentViewer({ content, title }: DocumentViewerProps) {
  const [copied, setCopied] = React.useState(false);
  const [zoomLevel, setZoomLevel] = React.useState(100);

  const handleCopy = () => {
    if (content) {
      navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs flex flex-col">
      {/* Viewer Toolbar Header */}
      <div className="p-3.5 sm:p-4 border-b border-border bg-muted/40 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <FileText className="w-4 h-4 text-foreground/70 shrink-0" />
          <span className="truncate max-w-[220px] sm:max-w-xs">
            {title}.pdf
          </span>
          <span className="px-2 py-0.5 rounded bg-secondary text-[11px] font-medium text-muted-foreground">
            Page 1 of 1
          </span>
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-background border border-border/60 rounded-xl p-0.5">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setZoomLevel((z) => Math.max(z - 10, 80))}
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5 text-muted-foreground" />
            </Button>
            <span className="text-[11px] font-semibold px-1 text-muted-foreground min-w-[36px] text-center">
              {zoomLevel}%
            </span>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setZoomLevel((z) => Math.min(z + 10, 130))}
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5 text-muted-foreground" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="rounded-xl h-7 text-xs gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" /> Copy Text
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Document Body Pane */}
      <div className="p-6 sm:p-10 bg-background/50 overflow-y-auto max-h-[600px] min-h-[400px] font-sans">
        <div
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: "top left",
          }}
          className="max-w-3xl mx-auto p-6 sm:p-10 rounded-2xl bg-card border border-border/80 shadow-md space-y-6 text-sm text-foreground/90 transition-transform duration-150"
        >
          <div className="border-b border-border pb-4 flex justify-between items-start">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                Official E-Contract Document
              </div>
              <h2 className="text-xl font-bold text-foreground mt-1">
                {title}
              </h2>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 whitespace-nowrap shrink-0">
                Verified Document
              </span>
            </div>
          </div>

          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-foreground/90 font-normal">
            {content || "No document content provided."}
          </pre>

          <div className="pt-6 border-t border-border/60 text-[11px] text-muted-foreground/70 flex justify-between items-center">
            <span>Security Hash: 0x7f83b2a...e91a</span>
            <span>Fast E-Contract Signed & Sealed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
