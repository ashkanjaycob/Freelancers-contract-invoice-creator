"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import {
  ShieldCheck,
  Lock,
  FileText,
  CheckSquare,
  Square,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  getContractById,
  DocumentScrollViewer,
  SignatureMethods,
  OtpModal,
  SuccessState,
  ExpiredState,
  SignatureData,
  DevControls,
  SignContractSkeleton,
} from "@/components/dashboard";

export default function PublicSignContractPage() {
  const params = useParams();
  const contractId = (params?.id as string) || "1";

  const contract = React.useMemo(() => getContractById(contractId), [contractId]);

  // Page States
  const [hasScrolledToBottom, setHasScrolledToBottom] = React.useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = React.useState(false);

  // Signature Data
  const [signatureData, setSignatureData] = React.useState<SignatureData>({
    method: "draw",
  });

  // UI Interactive Modals & States
  const [isOtpModalOpen, setIsOtpModalOpen] = React.useState(false);
  const [isSuccessfullySigned, setIsSuccessfullySigned] = React.useState(false);
  const [isExpired, setIsExpired] = React.useState(false);

  // Dev Testing States
  const [isLoading, setIsLoading] = React.useState(false);

  // Check if signature is provided
  const isSignatureProvided = () => {
    if (signatureData.method === "draw") return !!signatureData.drawDataUrl;
    if (signatureData.method === "type") return !!(signatureData.typedName && signatureData.typedName.trim());
    if (signatureData.method === "upload") return !!signatureData.uploadedImageUrl;
    return false;
  };

  const canSign = hasScrolledToBottom && hasAcceptedTerms && isSignatureProvided();

  const handleOpenOtpModal = () => {
    if (canSign) {
      setIsOtpModalOpen(true);
    }
  };

  const handleCompleteSigning = () => {
    setIsOtpModalOpen(false);
    setIsSuccessfullySigned(true);
  };

  if (!contract) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ExpiredState contractId={contractId} />
        </div>
      </AppLayout>
    );
  }

  if (isExpired) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ExpiredState
            contractId={contractId}
            onClearExpired={() => setIsExpired(false)}
          />
        </div>
      </AppLayout>
    );
  }

  if (isSuccessfullySigned) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <SuccessState contractTitle={contract.name} contractId={contract.id} />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Security Header Banner */}
        <div className="p-4 sm:p-5 rounded-2xl border border-border bg-card shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-foreground text-background flex items-center justify-center shrink-0 shadow-xs">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base text-foreground">
                  Secure E-Signature Execution
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  eIDAS / ESIGN Valid
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Review agreement details below to apply your legally binding signature.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary/60 px-3 py-1.5 rounded-xl shrink-0 self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> 256-bit RSA Encrypted
          </div>
        </div>

        {isLoading ? (
          <SignContractSkeleton />
        ) : (
          <>
            {/* Step 1: Full Document Viewer with Scroll Lock */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4 text-foreground/80" /> 1. Review Full Agreement Text
                </h2>
                {!hasScrolledToBottom && (
                  <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    Scroll to bottom to unlock signing
                  </span>
                )}
              </div>

              <DocumentScrollViewer
                title={contract.name}
                content={contract.content || ""}
                amount={contract.amount}
                parties={contract.parties}
                onHasScrolledToBottomChange={setHasScrolledToBottom}
              />
            </div>

            {/* Step 2: Signature Area (3 Methods) */}
            <div
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-200 bg-card shadow-2xs space-y-4 ${
                hasScrolledToBottom
                  ? "border-border opacity-100"
                  : "border-border/60 opacity-60 pointer-events-none"
              }`}
            >
              <div className="border-b border-border/60 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-foreground/80" /> 2. Provide Your Digital Signature
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Choose your preferred signature method below (Draw, Type, or Upload).
                  </p>
                </div>
              </div>

              {/* Signature Methods Tabs & Inputs */}
              <SignatureMethods
                signatureData={signatureData}
                setSignatureData={setSignatureData}
              />

              {/* Step 3: Terms Acceptance Checkbox */}
              <div className="pt-4 border-t border-border/60 space-y-3">
                <div
                  onClick={() => setHasAcceptedTerms(!hasAcceptedTerms)}
                  className={`p-4 rounded-xl border cursor-pointer flex items-start gap-3 transition-all ${
                    hasAcceptedTerms
                      ? "border-foreground bg-secondary/60 shadow-2xs"
                      : "border-border/60 bg-background/60 hover:border-border"
                  }`}
                >
                  <div className="mt-0.5 text-foreground shrink-0">
                    {hasAcceptedTerms ? (
                      <CheckSquare className="w-5 h-5 text-foreground" />
                    ) : (
                      <Square className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="text-xs text-foreground leading-relaxed">
                    <strong className="font-semibold">Legal Declaration & Terms Consent:</strong> I confirm that I have reviewed, understood, and accept all terms set forth in this document. I intend this electronic signature to have the same legal force as a physical pen-and-paper signature under the ESIGN Act and eIDAS Regulations.
                  </div>
                </div>
              </div>

              {/* Final Confirm Button */}
              <div className="pt-3 flex items-center justify-between gap-3">
                <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> Requires 2FA OTP verification
                </div>

                <Button
                  size="sm"
                  onClick={handleOpenOtpModal}
                  disabled={!canSign}
                  className="rounded-xl px-6 h-10 text-xs font-semibold gap-2 shadow-xs"
                >
                  Confirm & Continue to Sign <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 2FA OTP Modal */}
      <OtpModal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
        onConfirm={handleCompleteSigning}
        recipientEmail={contract.parties.split("&")[1]?.trim() || "signer@company.com"}
        recipientPhone="+1 (555) 234-5678"
      />

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isExpired}
        setIsEmpty={setIsExpired}
      />
    </AppLayout>
  );
}
