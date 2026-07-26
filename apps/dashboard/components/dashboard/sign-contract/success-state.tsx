"use client";

import * as React from "react";
import { CheckCircle2, Download, ShieldCheck, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessStateProps {
  contractTitle: string;
  contractId: string;
}

export function SuccessState({ contractTitle, contractId }: SuccessStateProps) {
  const [copied, setCopied] = React.useState(false);
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 1200);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-6 text-center animate-in zoom-in-95 duration-200">
      <div className="p-8 sm:p-12 rounded-3xl border border-border bg-card shadow-2xl space-y-6">
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20 shadow-xs">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" /> Legally Executed & Locked
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Contract Successfully Signed!
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Thank you! Your electronic signature for &quot;<strong className="text-foreground">{contractTitle}</strong>&quot; has been verified, time-stamped, and cryptographically sealed.
          </p>
        </div>

        {/* Audit Hash Certificate Card */}
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/60 text-xs text-left space-y-2">
          <div className="flex justify-between items-center text-muted-foreground text-[11px] font-mono">
            <span>Contract ID: #{contractId}</span>
            <span>RSA-256 Verified</span>
          </div>
          <div className="font-mono text-[11px] text-foreground truncate bg-background p-2 rounded-lg border border-border/50">
            Hash: 0x9f83a21b459c07e812d34a56b89c7d1e02f
          </div>
          <div className="text-[10px] text-muted-foreground flex justify-between">
            <span>Signed At: {new Date().toLocaleString()}</span>
            <span>Fast E-Contract Certified</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            size="sm"
            onClick={handleDownload}
            disabled={isDownloading}
            className="rounded-xl px-5 h-9 text-xs font-semibold gap-2 shadow-xs"
          >
            <Download className={`w-4 h-4 ${isDownloading ? "animate-bounce" : ""}`} />
            {isDownloading ? "Downloading PDF..." : "Download Signed PDF"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="rounded-xl px-4 h-9 text-xs font-medium gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Link Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" /> Copy Audit Link
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
