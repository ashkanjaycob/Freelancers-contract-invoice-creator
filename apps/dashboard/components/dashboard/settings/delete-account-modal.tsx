"use client";

import * as React from "react";
import { AlertTriangle, ShieldAlert, KeyRound, Check, X, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDelete: () => void;
}

const REQUIRED_CONFIRMATION_TEXT = "DELETE MY ACCOUNT";
const SAMPLE_OTP = "123456";

export function DeleteAccountModal({
  isOpen,
  onClose,
  onConfirmDelete,
}: DeleteAccountModalProps) {
  // Wizard step state (1 = String Confirmation, 2 = 2FA Security Code Verification)
  const [step, setStep] = React.useState<1 | 2>(1);

  // Step 1 state
  const [confirmationInput, setConfirmationInput] = React.useState("");

  // Step 2 state
  const [otpValues, setOtpValues] = React.useState<string[]>(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [otpError, setOtpError] = React.useState("");
  const [resendTimer, setResendTimer] = React.useState(30);

  // Input ref array for OTP auto-advance
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  const handleClose = () => {
    setStep(1);
    setConfirmationInput("");
    setOtpValues(["", "", "", "", "", ""]);
    setOtpError("");
    setIsVerifying(false);
    onClose();
  };

  // Resend countdown timer
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen && step === 2 && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, step, resendTimer]);

  if (!isOpen) return null;

  const isStep1Valid = confirmationInput.trim() === REQUIRED_CONFIRMATION_TEXT;

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isStep1Valid) {
      setStep(2);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.charAt(value.length - 1);
    }
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);
    setOtpError("");

    // Auto-advance to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const fullOtp = otpValues.join("");

  const handleFinalDelete = () => {
    if (fullOtp.length !== 6) {
      setOtpError("Please enter all 6 digits of the security verification code.");
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onConfirmDelete();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={handleClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl border border-destructive/30 bg-card shadow-2xl space-y-6 z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center shrink-0 border border-destructive/20 shadow-2xs">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-foreground">Delete Account Permanently</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20 uppercase tracking-wider">
                  Step {step} of 2
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Two-step verification security policy required for account destruction.
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="rounded-xl text-muted-foreground hover:text-foreground shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* STEP 1: Text Confirmation */}
        {step === 1 && (
          <form onSubmit={handleStep1Submit} className="space-y-5">
            <div className="p-4 rounded-2xl bg-destructive/5 border border-destructive/20 text-xs space-y-2 text-destructive">
              <div className="font-bold flex items-center gap-1.5 text-sm">
                <ShieldAlert className="w-4 h-4 shrink-0" /> Irreversible Action Warning
              </div>
              <p className="leading-relaxed text-destructive/90">
                Deleting your account will immediately terminate access to all signed e-contracts, signature templates, party audit logs, and company access tokens.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">
                To continue, type <code className="px-1.5 py-0.5 rounded bg-muted text-destructive font-mono font-bold select-all">{REQUIRED_CONFIRMATION_TEXT}</code> below:
              </label>
              <input
                type="text"
                value={confirmationInput}
                onChange={(e) => setConfirmationInput(e.target.value)}
                placeholder="DELETE MY ACCOUNT"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-destructive/30 font-mono tracking-wide"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="rounded-xl text-xs px-4 h-9"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={!isStep1Valid}
                variant="destructive"
                className="rounded-xl text-xs px-5 h-9 font-semibold gap-1.5 shadow-xs disabled:opacity-50 cursor-pointer"
              >
                Proceed to 2FA Step <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </form>
        )}

        {/* STEP 2: 2FA Security Code Verification */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-xs space-y-1.5">
              <div className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                <KeyRound className="w-4 h-4 text-primary shrink-0" /> Security Verification Code Sent
              </div>
              <p className="text-muted-foreground leading-relaxed">
                For security, we sent a 6-digit confirmation code to your verified mobile & email. (Demo code: <code className="font-mono font-bold text-primary px-1 py-0.5 bg-background rounded">{SAMPLE_OTP}</code>)
              </p>
            </div>

            {/* 6-Digit OTP Inputs */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">
                Enter 6-Digit Security Code:
              </label>
              <div className="flex items-center justify-between gap-2">
                {otpValues.map((val, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-11 h-12 text-center text-lg font-bold font-mono rounded-xl bg-secondary/60 border border-border focus:outline-none focus:ring-2 focus:ring-destructive/40 focus:border-destructive transition-all"
                  />
                ))}
              </div>
              {otpError && <p className="text-xs font-semibold text-destructive mt-1">{otpError}</p>}
            </div>

            {/* Resend Timer */}
            <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
              <span>Didn&apos;t receive code?</span>
              {resendTimer > 0 ? (
                <span className="font-mono">Resend in {resendTimer}s</span>
              ) : (
                <button
                  type="button"
                  onClick={() => setResendTimer(30)}
                  className="font-bold text-primary hover:underline cursor-pointer"
                >
                  Resend Code
                </button>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-border/60">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep(1)}
                className="rounded-xl text-xs h-9 text-muted-foreground hover:text-foreground"
              >
                Back to Step 1
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  className="rounded-xl text-xs px-4 h-9"
                >
                  Cancel
                </Button>

                <Button
                  type="button"
                  onClick={handleFinalDelete}
                  disabled={isVerifying || fullOtp.length !== 6}
                  variant="destructive"
                  className="rounded-xl text-xs px-5 h-9 font-bold gap-2 shadow-xs cursor-pointer"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Deleting Account...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" /> Confirm Permanent Delete
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
