import { ShieldCheck, Clock, AlertTriangle, ShieldAlert } from "lucide-react";
import { VerificationStatus } from "./types";

interface VerificationBannerProps {
  status: VerificationStatus;
}

export function VerificationBanner({ status }: VerificationBannerProps) {
  if (status === "confirmed") {
    return (
      <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-500/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm text-foreground">
                Identity Verified & KYC Compliant
              </h3>
              <span className="inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider bg-emerald-500 text-white whitespace-nowrap shrink-0">
                Level 3 Certified
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Government identity documents authenticated. Full legal signing
              authority unlocked.
            </p>
          </div>
        </div>

        <div className="text-xs font-semibold text-emerald-700 shrink-0 self-start sm:self-auto">
          Status: 100% Verified
        </div>
      </div>
    );
  }

  if (status === "under_review") {
    return (
      <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-950 dark:text-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30 animate-pulse">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm text-foreground">
                Verification Under Review
              </h3>
              <span className="inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/30 whitespace-nowrap shrink-0">
                Pending Approval
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Your uploaded ID documents are currently being processed by
              compliance. Estimated completion: &lt; 24 hours.
            </p>
          </div>
        </div>

        <div className="w-full sm:w-36 space-y-1 shrink-0">
          <div className="flex justify-between text-[11px] font-semibold text-amber-800 dark:text-amber-200">
            <span>Progress</span>
            <span>65%</span>
          </div>
          <div className="h-2 w-full bg-amber-500/20 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 w-[65%] animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (status === "rejected") {
    return (
      <div className="p-4 rounded-2xl border border-destructive/40 bg-destructive/10 text-destructive flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-destructive/20 text-destructive flex items-center justify-center shrink-0 border border-destructive/30">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm text-foreground">
                Document Verification Rejected
              </h3>
              <span className="inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-destructive text-white whitespace-nowrap shrink-0">
                Action Required
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Uploaded document photo was blurry or unreadable. Please re-upload
              a clear government ID scan below.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-2xl border border-border bg-card text-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-secondary text-muted-foreground flex items-center justify-center shrink-0 border border-border">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-foreground">
            Identity Unverified
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Upload your government passport or national ID to unlock higher
            legal signature validity.
          </p>
        </div>
      </div>
    </div>
  );
}
