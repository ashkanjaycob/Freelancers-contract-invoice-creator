import { NewContractFormData } from "./types";
import { DatePicker } from "@/components/ui/date-picker";
import {
  FileCode,
  CreditCard,
  Coins,
  Calculator,
  FileText,
  Repeat,
  Percent,
  Scale,
  ShieldAlert,
} from "lucide-react";

interface Step2TermsContentProps {
  formData: NewContractFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewContractFormData>>;
  errors?: Record<string, string>;
  setErrors?: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const CURRENCY_OPTIONS = [
  { code: "USD", symbol: "$", label: "USD ($) - US Dollar" },
  { code: "EUR", symbol: "€", label: "EUR (€) - Euro" },
  { code: "GBP", symbol: "£", label: "GBP (£) - British Pound" },
  { code: "AED", symbol: "AED ", label: "AED (AED) - UAE Dirham" },
  { code: "CAD", symbol: "$", label: "CAD ($) - Canadian Dollar" },
  { code: "AUD", symbol: "$", label: "AUD ($) - Australian Dollar" },
  { code: "TRY", symbol: "₺", label: "TRY (₺) - Turkish Lira" },
];

const GOVERNING_LAW_COUNTRIES = [
  "United States (Delaware)",
  "United States (California)",
  "United States (New York)",
  "United Kingdom (England & Wales)",
  "Germany",
  "United Arab Emirates (DIFC)",
  "Canada",
  "France",
  "Netherlands",
  "Australia",
  "Singapore",
  "Spain",
  "Turkey",
  "International Arbitration Jurisdiction",
];

export function Step2TermsContent({
  formData,
  setFormData,
  errors = {},
  setErrors,
}: Step2TermsContentProps) {
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name] && setErrors) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handlePaymentMethodSelect = (
    method: "monthly_recurring" | "deposit_percentage"
  ) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  // Helper calculations
  const parseNum = (val: string) => {
    const cleaned = (val || "").replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const totalVal = parseNum(formData.totalAmount);
  const depositVal = parseNum(formData.depositAmount);
  const remainingVal = Math.max(totalVal - depositVal, 0);

  // Percentage calculations
  const depositPercent =
    totalVal > 0 ? Math.min((depositVal / totalVal) * 100, 100) : 0;
  const remainingPercent =
    totalVal > 0 ? Math.max(100 - depositPercent, 0) : 0;

  const selectedCurrencyObj =
    CURRENCY_OPTIONS.find((c) => c.code === formData.currency) ||
    CURRENCY_OPTIONS[0];
  const symbol = selectedCurrencyObj.symbol;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="border-b border-border/60 pb-2">
        <h3 className="font-bold text-base text-foreground">
          Step 2: Financial Terms & Contract Content
        </h3>
        <p className="text-xs text-muted-foreground">
          Define financial valuation, deposit structure, service description, governing law, and document template.
        </p>
      </div>

      {/* Section 1: Financial & Valuation Breakdown */}
      <div className="space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          1. Currency & Financial Valuation
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Currency Selection */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-muted-foreground" /> Select Currency
            </label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              {CURRENCY_OPTIONS.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Total Contract Amount */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              Total Contract Amount ({symbol}) <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                {symbol}
              </span>
              <input
                type="text"
                name="totalAmount"
                value={formData.totalAmount}
                onChange={handleChange}
                placeholder="5,400.00"
                className={`w-full pl-7 pr-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                  errors.totalAmount
                    ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                    : "border-border/80 focus:ring-primary/20"
                }`}
              />
            </div>
            {errors.totalAmount && (
              <p className="text-xs text-destructive font-medium mt-1">
                {errors.totalAmount}
              </p>
            )}
          </div>

          {/* Deposit Amount */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              Upfront Deposit ({symbol})
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                {symbol}
              </span>
              <input
                type="text"
                name="depositAmount"
                value={formData.depositAmount}
                onChange={handleChange}
                placeholder="2,700.00"
                className="w-full pl-7 pr-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>

        {/* Payment Structure (2 Options) */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-muted-foreground" /> Payment Structure Type
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Option A: Monthly Recurring */}
            <div
              onClick={() => handlePaymentMethodSelect("monthly_recurring")}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                formData.paymentMethod === "monthly_recurring"
                  ? "border-foreground bg-secondary/80 shadow-2xs"
                  : "border-border/60 bg-background/60 hover:border-border"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <Repeat className="w-4 h-4 text-primary shrink-0" />
                <span>Monthly Recurring Retainer</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1 leading-normal">
                Contract automatically recreates and dispatches a new contract next month for continuous monthly billing.
              </p>
            </div>

            {/* Option B: Deposit Percentage Based */}
            <div
              onClick={() => handlePaymentMethodSelect("deposit_percentage")}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                formData.paymentMethod === "deposit_percentage" ||
                !formData.paymentMethod
                  ? "border-foreground bg-secondary/80 shadow-2xs"
                  : "border-border/60 bg-background/60 hover:border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                  <Percent className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Deposit & Completion Settlement</span>
                </div>
                {totalVal > 0 && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                    {depositPercent.toFixed(1)}% Upfront
                  </span>
                )}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1 leading-normal">
                Calculates upfront deposit percentage and remaining balance payable upon contract completion.
              </p>
            </div>
          </div>
        </div>

        {/* Real-Time Calculated Remaining Balance & Percent Breakdown Summary */}
        <div className="p-4 rounded-xl border border-border/60 bg-secondary/40 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-background border border-border/80 flex items-center justify-center shrink-0 shadow-2xs">
                <Calculator className="w-4 h-4 text-foreground/80" />
              </div>
              <div>
                <div className="font-bold text-foreground">
                  Financial Calculation & Percentage Breakdown
                </div>
                <div className="text-muted-foreground text-[11px]">
                  Real-time deposit % and remaining balance payable upon final release
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-right self-stretch sm:self-auto justify-between sm:justify-end border-t sm:border-t-0 border-border/60 pt-2 sm:pt-0">
              <div>
                <div className="text-[10px] uppercase font-semibold text-muted-foreground">
                  Upfront Deposit
                </div>
                <div className="font-bold text-foreground">
                  {symbol}
                  {depositVal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  <span className="text-[11px] text-muted-foreground font-normal">
                    ({depositPercent.toFixed(1)}%)
                  </span>
                </div>
              </div>

              <div className="text-lg font-bold text-muted-foreground/40">=</div>

              <div>
                <div className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
                  Remaining Balance
                </div>
                <div className="font-extrabold text-sm sm:text-base text-foreground">
                  {symbol}
                  {remainingVal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  <span className="text-[11px] font-normal text-muted-foreground">
                    ({remainingPercent.toFixed(1)}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {formData.paymentMethod === "monthly_recurring" && (
            <div className="p-2.5 rounded-lg bg-background/80 border border-border/60 text-xs text-foreground flex items-center gap-2">
              <Repeat className="w-4 h-4 text-primary shrink-0 animate-spin-slow" />
              <span>
                <strong>Monthly Auto-Recreate Active:</strong> A new contract for {symbol}
                {totalVal.toLocaleString("en-US", { minimumFractionDigits: 2 })} will automatically be generated & issued next month.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Governing Law & Force Majeure Jurisdiction */}
      <div className="space-y-4 pt-2">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-foreground/80" /> 2. Governing Law & Force Majeure Jurisdiction
        </div>

        <div className="p-4 rounded-xl border border-border/60 bg-background/60 space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-muted-foreground" /> Select Governing Law Jurisdiction Country
            </label>
            <select
              name="governingLawCountry"
              value={formData.governingLawCountry || "United States (Delaware)"}
              onChange={handleChange}
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              {GOVERNING_LAW_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-lg bg-muted/40 border border-border/50 text-xs text-muted-foreground leading-relaxed flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-foreground">Force Majeure Legal Clause:</strong> Contractual obligations and disputes shall be governed under the laws of <span className="font-semibold text-foreground">{formData.governingLawCountry || "United States (Delaware)"}</span>. Neither party shall be held liable for non-performance caused by events beyond reasonable control (natural disasters, war, government mandates, severe telecommunication outages).
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Service Description & Scope */}
      <div className="space-y-4 pt-2">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          3. Scope of Services & Deliverables
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-muted-foreground" /> Service & Project Description
          </label>
          <textarea
            name="serviceDescription"
            rows={4}
            value={formData.serviceDescription}
            onChange={handleChange}
            placeholder="Describe the scope of work, deliverables, milestones, and specific service obligations..."
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Section 4: Template & Legal Conditions */}
      <div className="space-y-4 pt-2">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          4. Document Template & Schedule
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Template Selector */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <FileCode className="w-3.5 h-3.5 text-muted-foreground" /> Document Legal Template
            </label>
            <select
              name="templateId"
              value={formData.templateId}
              onChange={handleChange}
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              <option value="tpl_web_dev">
                Standard Master Web Development Agreement
              </option>
              <option value="tpl_design">
                UI/UX Retainer & Consulting Terms
              </option>
              <option value="tpl_sow">Statement of Work (SOW) Standard</option>
              <option value="tpl_nda">
                Mutual Non-Disclosure Agreement (NDA)
              </option>
            </select>
          </div>

          {/* Expiration Date Component */}
          <div className="sm:col-span-2">
            <DatePicker
              value={formData.expirationDate}
              onChange={(dateStr) =>
                setFormData((prev) => ({ ...prev, expirationDate: dateStr }))
              }
              label="Signing Expiration Date"
            />
          </div>

          {/* Custom Terms & Clauses */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-foreground">
              Custom Legal Clauses & Provisions
            </label>
            <textarea
              name="customTerms"
              rows={3}
              value={formData.customTerms}
              onChange={handleChange}
              placeholder="Add any additional revisions or specific legal clauses..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
