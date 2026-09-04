"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Save,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  Stepper,
  Step1PartyInfo,
  Step2TermsContent,
  Step3SignatureSettings,
  Step4FinalPreview,
  Step5SendNotifications,
  NewContractFormData,
  StepNumber,
  DevControls,
  CreateContractSkeleton,
} from "@/components/dashboard";

const INITIAL_FORM_DATA: NewContractFormData = {
  contractType: "web_dev",
  currency: "USD",
  serviceDescription: "",
  totalAmount: "",
  depositAmount: "",
  partyType: "individual",
  partyName: "",
  partyTaxId: "",
  partyEmail: "",
  phoneCountryCode: "+1",
  partyPhone: "",
  partyTelegram: "",
  country: "",
  city: "",
  streetAddress: "",
  templateId: "tpl_web_dev",
  customTerms: "",
  paymentMethod: "50_50",
  expirationDate: "",
  governingLawCountry: "United States (Delaware)",
  authMethod: "email_otp",
  requireWitness: false,
  signingOrder: "parallel",
  notifyViaEmail: true,
  notifyViaWhatsApp: true,
  notifyViaTelegram: false,
  customMessage: "Hi! Please review and electronically sign our agreement.",
};

const DRAFT_STORAGE_KEY = "fast_econtract_new_draft";

export default function NewContractPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = React.useState<StepNumber>(1);

  // Form Data state initialized cleanly for SSR and hydrated from localStorage in useEffect
  const [formData, setFormData] = React.useState<NewContractFormData>(INITIAL_FORM_DATA);

  React.useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData((prev) => ({ ...prev, ...JSON.parse(savedDraft) }));
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [lastSavedTime, setLastSavedTime] = React.useState<string | null>(null);
  const [isSending, setIsSending] = React.useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = React.useState(false);

  // Dev Testing States
  const [isLoading, setIsLoading] = React.useState(false);

  // Automatic saving of draft on form state changes
  React.useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
        const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        setLastSavedTime(`Auto-saved at ${now}`);
      } catch {
        // Ignore localStorage write errors
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [formData]);

  // Validation function per step
  const validateStep = (step: StepNumber): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.partyName.trim()) {
        newErrors.partyName = formData.partyType === "company" ? "Company name is required" : "Full name is required";
      }
      if (!formData.country.trim()) newErrors.country = "Country selection is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.streetAddress.trim()) newErrors.streetAddress = "Street address is required";

      if (!formData.partyEmail.trim()) {
        newErrors.partyEmail = "Party email address is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.partyEmail)) {
        newErrors.partyEmail = "Enter a valid email address";
      }

      if (!formData.partyPhone.trim()) newErrors.partyPhone = "Party contact number is required";
    }

    if (step === 2) {
      if (!formData.totalAmount.trim()) {
        newErrors.totalAmount = "Total contract amount is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep((prev) => (prev + 1) as StepNumber);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as StepNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSaveDraftManual = () => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
      const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setLastSavedTime(`Manually saved at ${now}`);
    } catch {
      // Ignore errors
    }
  };

  const handleSendContract = () => {
    if (validateStep(1) && validateStep(2)) {
      setIsSending(true);
      setTimeout(() => {
        setIsSending(false);
        setIsSuccessModalOpen(true);
        try {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {
          // Ignore
        }
      }, 1500);
    } else {
      if (!validateStep(1)) {
        setCurrentStep(1);
      } else if (!validateStep(2)) {
        setCurrentStep(2);
      }
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Navigation Breadcrumb + Auto-save indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/contracts"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Cancel & Back to Contracts
          </Link>

          {lastSavedTime && (
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-full border border-border/60 whitespace-nowrap shrink-0">
              <Sparkles className="w-3 h-3 text-emerald-500" />
              <span>{lastSavedTime}</span>
            </div>
          )}
        </div>

        {/* Header Title */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Create New E-Contract
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Follow the guided step-by-step wizard to issue, preview, and dispatch your agreement.
          </p>
        </div>

        {isLoading ? (
          <CreateContractSkeleton />
        ) : (
          <>
            {/* Stepper Progress Bar */}
            <Stepper
              currentStep={currentStep}
              onStepClick={(step) => {
                if (step < currentStep || validateStep(currentStep)) {
                  setCurrentStep(step);
                }
              }}
            />

            {/* Main Step Form Container */}
            <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs">
              {currentStep === 1 && (
                <Step1PartyInfo
                  formData={formData}
                  setFormData={setFormData}
                  errors={errors}
                  setErrors={setErrors}
                />
              )}

              {currentStep === 2 && (
                <Step2TermsContent
                  formData={formData}
                  setFormData={setFormData}
                  errors={errors}
                  setErrors={setErrors}
                />
              )}

              {currentStep === 3 && (
                <Step3SignatureSettings
                  formData={formData}
                  setFormData={setFormData}
                />
              )}

              {currentStep === 4 && <Step4FinalPreview formData={formData} />}

              {currentStep === 5 && (
                <Step5SendNotifications
                  formData={formData}
                  setFormData={setFormData}
                />
              )}

              {/* Wizard Action Toolbar */}
              <div className="mt-8 pt-6 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                {/* Save Draft Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSaveDraftManual}
                  className="rounded-xl text-xs gap-1.5"
                >
                  <Save className="w-3.5 h-3.5 text-muted-foreground" /> Save Draft
                </Button>

                {/* Navigation Buttons */}
                <div className="flex items-center gap-2.5 ml-auto">
                  {currentStep > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevious}
                      className="rounded-xl text-xs gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous Step
                    </Button>
                  )}

                  {currentStep < 5 ? (
                    <Button
                      size="sm"
                      onClick={handleNext}
                      className="rounded-xl text-xs gap-1 font-semibold px-4"
                    >
                      Next Step <ChevronRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={handleSendContract}
                      disabled={isSending}
                      className="rounded-xl text-xs gap-2 font-semibold px-5 shadow-xs"
                    >
                      <Send className={`w-3.5 h-3.5 ${isSending ? "animate-pulse" : ""}`} />
                      {isSending ? "Dispatching..." : "Send & Dispatch Contract"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Dispatch Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-xs animate-in fade-in duration-200" />
          <div className="relative w-full max-w-md p-6 rounded-2xl border border-border bg-card shadow-2xl space-y-4 z-10 text-center animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-foreground">
                Contract Dispatched Successfully!
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Invitations have been sent to <strong className="text-foreground">{formData.partyName || "Recipient"}</strong> via selected notification channels.
              </p>
            </div>
            <div className="pt-2">
              <Button
                onClick={() => router.push("/contracts/1")}
                className="w-full rounded-xl text-xs font-semibold h-9"
              >
                View Contract Details
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={false}
        setIsEmpty={() => {}}
      />
    </AppLayout>
  );
}
