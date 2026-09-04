"use client";

import * as React from "react";
import { User, Mail, Phone, MapPin, Receipt, Check, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserProfileData } from "./types";
import { PhoneOtpModal } from "./phone-otp-modal";

interface PersonalInfoFormProps {
  initialData: UserProfileData;
  onSave: (updated: UserProfileData) => void;
}

const COUNTRY_OPTIONS = [
  "United States",
  "United Kingdom",
  "Germany",
  "United Arab Emirates",
  "Canada",
  "France",
  "Netherlands",
  "Australia",
  "Singapore",
  "Spain",
  "Turkey",
  "Brazil",
  "Other",
];

const PHONE_PREFIXES = [
  { code: "+1", label: "🇺🇸 +1 (US/CA)" },
  { code: "+44", label: "🇬🇧 +44 (UK)" },
  { code: "+49", label: "🇩🇪 +49 (DE)" },
  { code: "+971", label: "🇦🇪 +971 (UAE)" },
  { code: "+33", label: "🇫🇷 +33 (FR)" },
  { code: "+31", label: "🇳🇱 +31 (NL)" },
  { code: "+61", label: "🇦🇺 +61 (AU)" },
  { code: "+65", label: "🇸🇬 +65 (SG)" },
  { code: "+34", label: "🇪🇸 +34 (ES)" },
  { code: "+90", label: "🇹🇷 +90 (TR)" },
];

export function PersonalInfoForm({
  initialData,
  onSave,
}: PersonalInfoFormProps) {
  const [formData, setFormData] = React.useState<UserProfileData>(initialData);
  const [isSaved, setIsSaved] = React.useState(false);
  const [isOtpOpen, setIsOtpOpen] = React.useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Sensitive field check: if phone number changed, require OTP re-confirmation
    if (formData.phone !== initialData.phone) {
      setIsOtpOpen(true);
      return;
    }

    // Direct save
    onSave(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleOtpConfirmed = () => {
    setIsOtpOpen(false);
    onSave(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-6">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <User className="w-4 h-4 text-foreground/80" /> Personal & Identity
            Details
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage your legal entity name, contact information, tax TIN/VAT, and
            residence address.
          </p>
        </div>
        {isSaved && (
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1 animate-in fade-in duration-200 whitespace-nowrap shrink-0">
            <Check className="w-3.5 h-3.5" /> Saved
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-muted-foreground" /> Full Name /
              Legal Entity
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Ashi Jaycob"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-muted-foreground" /> Contact
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ashi@fastcontract.io"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Phone Prefix & Phone Number (Sensitive Field requiring OTP on edit) */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-foreground flex flex-wrap items-center justify-between gap-1.5">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-muted-foreground" /> Contact
                Phone Number
              </span>
              <span className="inline-flex items-center text-[10px] text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 whitespace-nowrap shrink-0">
                🔒 OTP Re-Confirmation Required on Edit
              </span>
            </label>

            <div className="flex gap-2">
              <select
                name="phoneCountryCode"
                value={formData.phoneCountryCode}
                onChange={handleChange}
                className="w-36 px-3 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer shrink-0"
              >
                {PHONE_PREFIXES.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 019-2831"
                className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Tax ID / VAT Number */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5 text-muted-foreground" /> Tax ID /
              VAT / TIN Number
            </label>
            <input
              type="text"
              name="taxId"
              value={formData.taxId}
              onChange={handleChange}
              placeholder="e.g. US987654321"
              className="w-full px-3.5 py-2 text-sm font-mono rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Country of Residence */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground" /> Country
              of Residence
            </label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              {COUNTRY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* City */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground">
              City / Municipality
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="San Francisco"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Street Address */}
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-semibold text-foreground">
              Street Address
            </label>
            <input
              type="text"
              name="streetAddress"
              value={formData.streetAddress}
              onChange={handleChange}
              placeholder="100 Market Street, Suite 400"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Submit Save Button */}
        <div className="pt-3 flex justify-end">
          <Button
            type="submit"
            size="sm"
            className="rounded-xl px-5 h-9 text-xs font-semibold gap-1.5 shadow-xs cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </Button>
        </div>
      </form>

      {/* Phone OTP Re-Verification Modal */}
      <PhoneOtpModal
        isOpen={isOtpOpen}
        onClose={() => setIsOtpOpen(false)}
        onConfirm={handleOtpConfirmed}
        newPhone={`${formData.phoneCountryCode} ${formData.phone}`}
      />
    </div>
  );
}
