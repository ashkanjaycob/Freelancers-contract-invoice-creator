import { NewContractFormData } from "./types";
import { ShieldCheck, FileText, Lock } from "lucide-react";

interface Step4FinalPreviewProps {
  formData: NewContractFormData;
}

const TEMPLATE_NAMES: Record<string, string> = {
  tpl_web_dev: "Master Web Development Agreement",
  tpl_design: "UI/UX Retainer & Consulting Terms",
  tpl_sow: "Statement of Work (SOW) Standard",
  tpl_nda: "Mutual Non-Disclosure Agreement (NDA)",
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  AED: "AED ",
  CAD: "$",
  AUD: "$",
  TRY: "₺",
};

export function Step4FinalPreview({ formData }: Step4FinalPreviewProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const documentTitle =
    TEMPLATE_NAMES[formData.templateId] || "Official Electronic Agreement";

  const symbol = CURRENCY_SYMBOLS[formData.currency] || "$";

  const parseNum = (val: string) => {
    const cleaned = (val || "").replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const totalVal = parseNum(formData.totalAmount);
  const depositVal = parseNum(formData.depositAmount);
  const remainingVal = Math.max(totalVal - depositVal, 0);

  const depositPercent =
    totalVal > 0 ? Math.min((depositVal / totalVal) * 100, 100) : 0;
  const remainingPercent =
    totalVal > 0 ? Math.max(100 - depositPercent, 0) : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-border/60 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-base text-foreground">
            Step 4: Final Document Preview
          </h3>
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
              {documentTitle}
            </h2>
            <div className="text-xs text-muted-foreground mt-1">
              Date Created: {currentDate}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Contract Value
            </div>
            <div className="text-xl font-extrabold text-foreground">
              {symbol}
              {totalVal.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">
              Currency: {formData.currency || "USD"}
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
            <div className="text-muted-foreground">San Francisco, United States</div>
          </div>

          <div>
            <div className="font-bold uppercase tracking-wider text-muted-foreground text-[10px] flex items-center justify-between">
              <span>PARTY B (RECIPIENT / CLIENT)</span>
              <span className="capitalize px-1.5 py-0.5 rounded bg-background text-[9px]">
                {formData.partyType}
              </span>
            </div>
            <div className="font-semibold text-foreground mt-1">
              {formData.partyName || "Recipient Name"}
            </div>
            <div className="text-muted-foreground">
              {formData.partyEmail || "recipient@email.com"}
            </div>
            <div className="text-muted-foreground">
              {formData.phoneCountryCode} {formData.partyPhone || "No Phone"}
            </div>
            {formData.partyTaxId && (
              <div className="text-muted-foreground font-mono">
                Tax ID: {formData.partyTaxId}
              </div>
            )}
            {(formData.streetAddress || formData.city || formData.country) && (
              <div className="text-muted-foreground mt-0.5">
                {[formData.streetAddress, formData.city, formData.country]
                  .filter(Boolean)
                  .join(", ")}
              </div>
            )}
            {formData.partyTelegram && (
              <div className="text-muted-foreground">
                Telegram: {formData.partyTelegram}
              </div>
            )}
          </div>
        </div>

        {/* Agreement Body Terms */}
        <div className="space-y-4 text-xs leading-relaxed text-muted-foreground">
          {formData.serviceDescription && (
            <div>
              <div className="font-bold text-foreground text-xs uppercase tracking-wide">
                1. Scope of Services & Deliverables
              </div>
              <p className="mt-1 text-foreground/90 whitespace-pre-wrap">
                {formData.serviceDescription}
              </p>
            </div>
          )}

          <div>
            <div className="font-bold text-foreground text-xs uppercase tracking-wide">
              2. Financial Valuation & Payment Schedule
            </div>
            <div className="mt-1 p-3 rounded-lg border border-border/50 bg-background/50 space-y-1">
              <div className="flex justify-between">
                <span>Total Contract Value:</span>
                <strong className="text-foreground">
                  {symbol}
                  {totalVal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Initial Deposit Payable:</span>
                <strong className="text-foreground">
                  {symbol}
                  {depositVal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  <span className="text-[11px] font-normal text-muted-foreground">
                    ({depositPercent.toFixed(1)}%)
                  </span>
                </strong>
              </div>
              <div className="flex justify-between border-t border-border/40 pt-1 text-emerald-600 dark:text-emerald-400 font-bold">
                <span>Remaining Balance Due:</span>
                <span>
                  {symbol}
                  {remainingVal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  <span className="text-[11px] font-normal text-muted-foreground">
                    ({remainingPercent.toFixed(1)}%)
                  </span>
                </span>
              </div>
              {formData.paymentMethod === "monthly_recurring" && (
                <div className="text-[11px] text-primary font-semibold pt-1 border-t border-border/40">
                  🔄 Structure: Auto-Renewing Monthly Retainer (Recreates on the 1st of each month)
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="font-bold text-foreground text-xs uppercase tracking-wide">
              3. Governing Law & Force Majeure
            </div>
            <p className="mt-1 text-foreground/90 leading-relaxed">
              This Agreement shall be governed by and construed in accordance with the laws of{" "}
              <strong className="text-foreground">{formData.governingLawCountry || "United States (Delaware)"}</strong>. Neither party shall be held liable for failure or delay in performance caused by Force Majeure events beyond reasonable control (natural disasters, war, government mandates, severe telecommunication disruptions).
            </p>
          </div>

          {formData.customTerms && (
            <div>
              <div className="font-bold text-foreground text-xs uppercase tracking-wide">
                4. Custom Legal Clauses & Provisions
              </div>
              <pre className="mt-1 whitespace-pre-wrap font-sans text-xs bg-muted/30 p-3 rounded-lg border border-border/40 text-foreground/90">
                {formData.customTerms}
              </pre>
            </div>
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
