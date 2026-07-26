import { NewContractFormData } from "./types";
import { User, Mail, Phone, Building, Send, FileText, DollarSign } from "lucide-react";

interface Step1PartyInfoProps {
  formData: NewContractFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewContractFormData>>;
  errors: Record<string, string>;
  setErrors?: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

export function Step1PartyInfo({
  formData,
  setFormData,
  errors,
  setErrors,
}: Step1PartyInfoProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Instant validation error clearing as soon as input becomes valid
    if (errors[name] && setErrors) {
      let isValueValid = false;
      if (name === "partyEmail") {
        isValueValid = /\S+@\S+\.\S+/.test(value.trim());
      } else {
        isValueValid = value.trim().length > 0;
      }

      if (isValueValid) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated[name];
          return updated;
        });
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Section 1: Contract Details */}
      <div className="space-y-4">
        <div className="border-b border-border/60 pb-2">
          <h3 className="font-bold text-base text-foreground">1. Contract Basic Information</h3>
          <p className="text-xs text-muted-foreground">Specify the title, contract category, and monetary value.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Contract Title */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-muted-foreground" /> Contract Title <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Master Web Development Agreement 2026"
              className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                errors.title
                  ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                  : "border-border/80 focus:ring-primary/20"
              }`}
            />
            {errors.title && <p className="text-xs text-destructive font-medium mt-1">{errors.title}</p>}
          </div>

          {/* Contract Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Contract Category</label>
            <select
              name="contractType"
              value={formData.contractType}
              onChange={handleChange}
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              <option value="web_dev">Web & Software Development</option>
              <option value="design_retainer">Design Retainer Agreement</option>
              <option value="service_sow">Statement of Work (SOW)</option>
              <option value="nda">Non-Disclosure Agreement (NDA)</option>
              <option value="consulting">Consulting & Legal Retainer</option>
              <option value="custom">Custom Agreement</option>
            </select>
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-muted-foreground" /> Contract Value ($ USD) <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="e.g. 5,400.00"
              className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                errors.amount
                  ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                  : "border-border/80 focus:ring-primary/20"
              }`}
            />
            {errors.amount && <p className="text-xs text-destructive font-medium mt-1">{errors.amount}</p>}
          </div>
        </div>
      </div>

      {/* Section 2: Contracting Party Information */}
      <div className="space-y-4 pt-2">
        <div className="border-b border-border/60 pb-2">
          <h3 className="font-bold text-base text-foreground">2. Contracting Party Contact Details</h3>
          <p className="text-xs text-muted-foreground">Enter personal and contact information for the signing recipient.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Party Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-muted-foreground" /> Full Name / Signer Name <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              name="partyName"
              value={formData.partyName}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                errors.partyName
                  ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                  : "border-border/80 focus:ring-primary/20"
              }`}
            />
            {errors.partyName && <p className="text-xs text-destructive font-medium mt-1">{errors.partyName}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-muted-foreground" /> Email Address <span className="text-destructive">*</span>
            </label>
            <input
              type="email"
              name="partyEmail"
              value={formData.partyEmail}
              onChange={handleChange}
              placeholder="john@acmecorp.com"
              className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                errors.partyEmail
                  ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                  : "border-border/80 focus:ring-primary/20"
              }`}
            />
            {errors.partyEmail && <p className="text-xs text-destructive font-medium mt-1">{errors.partyEmail}</p>}
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-muted-foreground" /> Phone / WhatsApp Number <span className="text-destructive">*</span>
            </label>
            <input
              type="tel"
              name="partyPhone"
              value={formData.partyPhone}
              onChange={handleChange}
              placeholder="+1 (555) 234-5678"
              className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                errors.partyPhone
                  ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                  : "border-border/80 focus:ring-primary/20"
              }`}
            />
            {errors.partyPhone && <p className="text-xs text-destructive font-medium mt-1">{errors.partyPhone}</p>}
          </div>

          {/* Telegram Handle */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-muted-foreground" /> Telegram Handle / Phone
            </label>
            <input
              type="text"
              name="partyTelegram"
              value={formData.partyTelegram}
              onChange={handleChange}
              placeholder="@johndoe or phone number"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Company Name */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-muted-foreground" /> Company / Organization Name
            </label>
            <input
              type="text"
              name="partyCompany"
              value={formData.partyCompany}
              onChange={handleChange}
              placeholder="e.g. Acme Corporation LLC"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
