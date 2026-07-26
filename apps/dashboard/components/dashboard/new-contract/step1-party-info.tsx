import { NewContractFormData } from "./types";
import {
  User,
  Building2,
  Mail,
  Phone,
  Send,
  Globe,
  MapPin,
  FileCheck2,
} from "lucide-react";

interface Step1PartyInfoProps {
  formData: NewContractFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewContractFormData>>;
  errors: Record<string, string>;
  setErrors?: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const COUNTRY_OPTIONS = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "CA", name: "Canada" },
  { code: "FR", name: "France" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "NL", name: "Netherlands" },
  { code: "AU", name: "Australia" },
  { code: "JP", name: "Japan" },
  { code: "ES", name: "Spain" },
  { code: "IT", name: "Italy" },
  { code: "IN", name: "India" },
  { code: "TR", name: "Turkey" },
  { code: "OTHER", name: "Other Country" },
];

const PHONE_COUNTRY_CODES = [
  { code: "+1", label: "🇺🇸/🇨🇦 +1" },
  { code: "+44", label: "🇬🇧 +44" },
  { code: "+49", label: "🇩🇪 +49" },
  { code: "+33", label: "🇫🇷 +33" },
  { code: "+971", label: "🇦🇪 +971" },
  { code: "+31", label: "🇳🇱 +31" },
  { code: "+61", label: "🇦🇺 +61" },
  { code: "+81", label: "🇯🇵 +81" },
  { code: "+34", label: "🇪🇸 +34" },
  { code: "+39", label: "🇮🇹 +39" },
  { code: "+91", label: "🇮🇳 +91" },
  { code: "+90", label: "🇹🇷 +90" },
];

export function Step1PartyInfo({
  formData,
  setFormData,
  errors,
  setErrors,
}: Step1PartyInfoProps) {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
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

  const handlePartyTypeChange = (type: "individual" | "company") => {
    setFormData((prev) => ({ ...prev, partyType: type }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="border-b border-border/60 pb-2">
        <h3 className="font-bold text-base text-foreground">
          Step 1: Contracting Party Contact Details
        </h3>
        <p className="text-xs text-muted-foreground">
          Provide identity, legal entity status, tax ID, address, and contact information.
        </p>
      </div>

      {/* Party Entity Type Toggle (Individual vs Company) */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-foreground">
          Contracting Party Entity Type
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div
            onClick={() => handlePartyTypeChange("individual")}
            className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-all ${
              formData.partyType === "individual"
                ? "border-foreground bg-secondary/80 shadow-2xs font-semibold"
                : "border-border/60 bg-background/60 hover:border-border text-muted-foreground"
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <div className="text-xs">
              <div>Individual</div>
              <div className="text-[10px] text-muted-foreground font-normal">
                Natural Person / Freelancer
              </div>
            </div>
          </div>

          <div
            onClick={() => handlePartyTypeChange("company")}
            className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-all ${
              formData.partyType === "company"
                ? "border-foreground bg-secondary/80 shadow-2xs font-semibold"
                : "border-border/60 bg-background/60 hover:border-border text-muted-foreground"
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <div className="text-xs">
              <div>Company / Business</div>
              <div className="text-[10px] text-muted-foreground font-normal">
                Legal Entity / Corporation
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Party Name / Company Name */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            {formData.partyType === "company" ? (
              <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <User className="w-3.5 h-3.5 text-muted-foreground" />
            )}
            {formData.partyType === "company"
              ? "Company / Organization Name"
              : "Full Name"}
            <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            name="partyName"
            value={formData.partyName}
            onChange={handleChange}
            placeholder={
              formData.partyType === "company"
                ? "e.g. Acme Corporation LLC"
                : "e.g. John Doe"
            }
            className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
              errors.partyName
                ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                : "border-border/80 focus:ring-primary/20"
            }`}
          />
          {errors.partyName && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.partyName}
            </p>
          )}
        </div>

        {/* Tax Identification (VAT / TIN) */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <FileCheck2 className="w-3.5 h-3.5 text-muted-foreground" />
            Tax Identification (VAT / TIN / Tax ID)
          </label>
          <input
            type="text"
            name="partyTaxId"
            value={formData.partyTaxId}
            onChange={handleChange}
            placeholder="e.g. VAT-GB123456789 or TIN-98-7654321"
            className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Country Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-muted-foreground" /> Country{" "}
            <span className="text-destructive">*</span>
          </label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 cursor-pointer ${
              errors.country
                ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                : "border-border/80 focus:ring-primary/20"
            }`}
          >
            <option value="">Select Country...</option>
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c.code} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.country && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.country}
            </p>
          )}
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground" /> City{" "}
            <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="e.g. San Francisco"
            className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
              errors.city
                ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                : "border-border/80 focus:ring-primary/20"
            }`}
          />
          {errors.city && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.city}
            </p>
          )}
        </div>

        {/* Street Address */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground" /> Street
            Address <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            name="streetAddress"
            value={formData.streetAddress}
            onChange={handleChange}
            placeholder="e.g. 100 Market Street, Suite 400"
            className={`w-full px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
              errors.streetAddress
                ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                : "border-border/80 focus:ring-primary/20"
            }`}
          />
          {errors.streetAddress && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.streetAddress}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-muted-foreground" /> Email Address{" "}
            <span className="text-destructive">*</span>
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
          {errors.partyEmail && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.partyEmail}
            </p>
          )}
        </div>

        {/* Phone Number with Country Prefix Selector */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-muted-foreground" /> Phone /
            WhatsApp Contact Number <span className="text-destructive">*</span>
          </label>

          <div className="flex gap-2">
            {/* Country Code Prefix Dropdown */}
            <select
              name="phoneCountryCode"
              value={formData.phoneCountryCode}
              onChange={handleChange}
              className="w-32 px-3 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer shrink-0"
            >
              {PHONE_COUNTRY_CODES.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.label}
                </option>
              ))}
            </select>

            {/* Phone Input */}
            <input
              type="tel"
              name="partyPhone"
              value={formData.partyPhone}
              onChange={handleChange}
              placeholder="(555) 234-5678"
              className={`flex-1 px-3.5 py-2 text-sm rounded-xl bg-background border transition-all focus:outline-none focus:ring-2 ${
                errors.partyPhone
                  ? "border-destructive dark:border-rose-400 focus:ring-destructive/30"
                  : "border-border/80 focus:ring-primary/20"
              }`}
            />
          </div>
          {errors.partyPhone && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.partyPhone}
            </p>
          )}
        </div>

        {/* Telegram Handle */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-muted-foreground" /> Telegram
            Handle / Phone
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
      </div>
    </div>
  );
}
