import { NewContractFormData } from "./types";
import { FileCode, Calendar, CreditCard } from "lucide-react";

interface Step2TermsContentProps {
  formData: NewContractFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewContractFormData>>;
}

export function Step2TermsContent({ formData, setFormData }: Step2TermsContentProps) {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-border/60 pb-2">
        <h3 className="font-bold text-base text-foreground">Step 2: Terms & Contract Content</h3>
        <p className="text-xs text-muted-foreground">Select a legal template and customize payment terms & clauses.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Template Selector */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <FileCode className="w-3.5 h-3.5 text-muted-foreground" /> Document Template
          </label>
          <select
            name="templateId"
            value={formData.templateId}
            onChange={handleChange}
            className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            <option value="tpl_web_dev">Standard Master Web Development Agreement</option>
            <option value="tpl_design">UI/UX Retainer & Consulting Terms</option>
            <option value="tpl_sow">Statement of Work (SOW) Standard</option>
            <option value="tpl_nda">Mutual Non-Disclosure Agreement (NDA)</option>
          </select>
        </div>

        {/* Payment Terms */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-muted-foreground" /> Payment Structure
          </label>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            <option value="50_50">50% Initial Deposit / 50% Final Release</option>
            <option value="monthly">Monthly Retainer Invoice</option>
            <option value="net30">Net 30 Payment Terms</option>
            <option value="milestone">Milestone-Based Payments</option>
          </select>
        </div>

        {/* Expiration Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-muted-foreground" /> Signing Expiration Date
          </label>
          <input
            type="date"
            name="expirationDate"
            value={formData.expirationDate}
            onChange={handleChange}
            className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          />
        </div>

        {/* Custom Terms & Clauses */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground">
            Custom Clauses & Terms
          </label>
          <textarea
            name="customTerms"
            rows={5}
            value={formData.customTerms}
            onChange={handleChange}
            placeholder="Add any additional scope items, revisions, or specific legal clauses..."
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
    </div>
  );
}
