"use client";

import * as React from "react";
import {
  Mail,
  MessageSquare,
  BookOpen,
  Copy,
  Check,
  Clock,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function SupportContactCards() {
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const supportEmail = "support@fastcontract.io";

  const handleCopyEmail = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(supportEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
      {/* 1. Direct Email Support Card */}
      <div className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-foreground">
              Direct Email Support
            </h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Email our engineering & legal support team directly for inquiry
              assistance.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
          <div className="text-xs font-mono font-bold text-foreground truncate">
            {supportEmail}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyEmail}
            className="rounded-xl text-xs h-8 gap-1.5 shrink-0 cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" /> Copy
              </>
            )}
          </Button>
        </div>
      </div>

      {/* 2. Priority Live SLA Card */}
      <div className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20 shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-base text-foreground">
                Live Support SLA
              </h3>
              <span className="inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 whitespace-nowrap shrink-0">
                Online
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Active response window for priority tickets and legal audit
              compliance inquiries.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-emerald-500" /> Avg. Reply &lt;
            15 mins
          </span>
          <span className="font-bold text-foreground">24/7 Active</span>
        </div>
      </div>

      {/* 3. Knowledge Base & Docs Card */}
      <div className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-secondary/80 text-foreground flex items-center justify-center border border-border shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-foreground">
              Documentation & Legal FAQ
            </h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Explore step-by-step guides, eIDAS compliance specs, and developer
              API references.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-border/60 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Self-serve articles
          </span>
          <a
            href="#faq"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            Browse FAQs <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
