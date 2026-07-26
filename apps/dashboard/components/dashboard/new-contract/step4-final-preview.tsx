import { NewContractFormData } from "./types";
import { ShieldCheck, FileText, Lock } from "lucide-react";

interface Step4FinalPreviewProps {
  formData: NewContractFormData;
}

export function Step4FinalPreview({ formData }: Step4FinalPreviewProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-border/60 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-base text-foreground">Step 4: Final Document Preview</h3>
          <p className="text-xs text-muted-foreground">
            Review exact document contents as they will be received and signed by the recipient.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shrink-0 self-start sm:self-auto">
          <ShieldCheck className="w-3.5 h-3.5" /> WYSIWYG Preview
        </span>
      </div>

      {/* Simulated Document Sheet */}
      <div className="p-6 sm:p-10 rounded-2xl bg-card border border-border shadow-md space-y-6 text-sm text-foreground/90 font-sans max-w-3xl mx-auto">
        {/* Document Header */}
        <div className="border-b border-border pb-4 flex justify-between items-start">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
              Official Electronic Agreement
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
              {formData.title || "Untitled Agreement"}
            </h2>
            <div className="text-xs text-muted-foreground mt-1">
              Date Created: {currentDate}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Value
            </div>
            <div className="text-xl font-extrabold text-foreground">
              ${formData.amount || "0.00"}
            </div>
          </div>
        </div>

        {/* Contracting Parties Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-secondary/50 border border-border/60 text-xs">
          <div>
            <div className="font-bold uppercase tracking-wider text-muted-foreground text-[10px]">
              PARTY A (SENDER / PROVIDER)
            </div>
            <div className="font-semibold text-foreground mt-1">Ashi Jaycob</div>
            <div className="text-muted-foreground">ashi@fastcontract.io</div>
            <div className="text-muted-foreground">+1 (555) 019-2831</div>
          </div>

          <div>
            <div className="font-bold uppercase tracking-wider text-muted-foreground text-[10px]">
              PARTY B (RECIPIENT / CLIENT)
            </div>
            <div className="font-semibold text-foreground mt-1">
              {formData.partyName || "Recipient Name"}
            </div>
            <div className="text-muted-foreground">
              {formData.partyEmail || "recipient@email.com"}
            </div>
            <div className="text-muted-foreground">
              {formData.partyPhone || "No Phone Provided"}
            </div>
            {formData.partyTelegram && (
              <div className="text-muted-foreground">Telegram: {formData.partyTelegram}</div>
            )}
            {formData.partyCompany && (
              <div className="text-muted-foreground font-medium">{formData.partyCompany}</div>
            )}
          </div>
        </div>

        {/* Agreement Body Terms */}
        <div className="space-y-3 text-xs leading-relaxed text-muted-foreground">
          <div className="font-bold text-foreground text-xs uppercase tracking-wide">
            1. Scope of Services & Terms
          </div>
          <p>
            Party A shall provide the professional deliverables and services specified under{" "}
            <strong className="text-foreground">{formData.title || "this Agreement"}</strong>. Both parties agree to abide by the terms set forth herein.
          </p>

          <div className="font-bold text-foreground text-xs uppercase tracking-wide pt-2">
            2. Payment & Terms
          </div>
          <p>
            The total agreement value of <strong className="text-foreground">${formData.amount || "0.00"}</strong> shall be settled in accordance with {formData.paymentMethod === "50_50" ? "50% upfront deposit and 50% final release" : "agreed payment terms"}.
          </p>

          {formData.customTerms && (
            <>
              <div className="font-bold text-foreground text-xs uppercase tracking-wide pt-2">
                3. Custom Clauses & Provisions
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs bg-muted/30 p-3 rounded-lg border border-border/40 text-foreground/90">
                {formData.customTerms}
              </pre>
            </>
          )}
        </div>

        {/* Signatures Area */}
        <div className="pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="p-3.5 rounded-xl border border-dashed border-border text-center space-y-2">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">
              PARTY A SIGNATURE (SENDER)
            </div>
            <div className="font-serif italic text-base text-foreground font-bold py-1">
              Ashi Jaycob
            </div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" /> Signed & Authenticated
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-dashed border-border/80 text-center space-y-2 bg-muted/20">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">
              PARTY B SIGNATURE (RECIPIENT)
            </div>
            <div className="py-2 text-muted-foreground text-[11px]">
              [Awaiting Signature from {formData.partyName || "Recipient"}]
            </div>
            <div className="text-[10px] text-muted-foreground">
              Auth Rule: {formData.authMethod.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Footer Hash */}
        <div className="pt-4 text-[10px] text-muted-foreground/70 flex justify-between items-center border-t border-border/40">
          <span>WYSIWYG Verified Hash: 0x9e81b...a209</span>
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" /> Exact Recipient Copy
          </span>
        </div>
      </div>
    </div>
  );
}
