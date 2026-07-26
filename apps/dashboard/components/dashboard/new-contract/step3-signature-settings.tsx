import { NewContractFormData } from "./types";
import { ShieldCheck, Lock, Users } from "lucide-react";

interface Step3SignatureSettingsProps {
  formData: NewContractFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewContractFormData>>;
}

export function Step3SignatureSettings({
  formData,
  setFormData,
}: Step3SignatureSettingsProps) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-border/60 pb-2">
        <h3 className="font-bold text-base text-foreground">Step 3: Signature Rules & Security</h3>
        <p className="text-xs text-muted-foreground">Configure identity verification and signature execution requirements.</p>
      </div>

      <div className="space-y-4">
        {/* Auth Method */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-muted-foreground" /> Identity Verification Method
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: "email_otp", title: "Email One-Time Code (OTP)", desc: "Sends 6-digit code to email prior to signing" },
              { id: "sms_otp", title: "SMS / WhatsApp Verification", desc: "Sends OTP to phone / WhatsApp number" },
              { id: "none", title: "Standard Verification", desc: "Direct secure token link verification" },
            ].map((option) => {
              const isSelected = formData.authMethod === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      authMethod: option.id as NewContractFormData["authMethod"],
                    }))
                  }
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? "border-foreground bg-secondary/80 shadow-2xs"
                      : "border-border/60 bg-background/60 hover:border-border"
                  }`}
                >
                  <div className="text-xs font-bold text-foreground">{option.title}</div>
                  <div className="text-[11px] text-muted-foreground mt-1 leading-normal">
                    {option.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Signing Order */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-muted-foreground" /> Signing Order
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: "parallel", title: "Parallel (Any Order)", desc: "All parties receive and sign simultaneously" },
              { id: "sequential", title: "Sequential (In Order)", desc: "Party B receives after Party A completes signature" },
            ].map((option) => {
              const isSelected = formData.signingOrder === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      signingOrder: option.id as NewContractFormData["signingOrder"],
                    }))
                  }
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? "border-foreground bg-secondary/80 shadow-2xs"
                      : "border-border/60 bg-background/60 hover:border-border"
                  }`}
                >
                  <div className="text-xs font-bold text-foreground">{option.title}</div>
                  <div className="text-[11px] text-muted-foreground mt-1">{option.desc}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Witness Toggle */}
        <div className="p-4 rounded-xl border border-border/60 bg-background/60 flex items-center justify-between gap-3 pt-3">
          <div>
            <div className="text-xs font-bold text-foreground flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-foreground/80" /> Require Witness Attestation
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Adds an extra witness signature field to the final agreement document.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setFormData((prev) => ({ ...prev, requireWitness: !prev.requireWitness }))
            }
            className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${
              formData.requireWitness ? "bg-foreground justify-end" : "bg-muted justify-start"
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full transition-transform ${
                formData.requireWitness ? "bg-background" : "bg-muted-foreground/60"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
