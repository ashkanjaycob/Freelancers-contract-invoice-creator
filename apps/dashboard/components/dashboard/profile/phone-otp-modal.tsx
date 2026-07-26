"use client";

import * as React from "react";
import { Lock, X, RefreshCw, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PhoneOtpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  newPhone: string;
}

export function PhoneOtpModal({
  isOpen,
  onClose,
  onConfirm,
  newPhone,
}: PhoneOtpModalProps) {
  const [otpCode, setOtpCode] = React.useState("");
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");
  const [resentTime, setResentTime] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleVerify = () => {
    if (otpCode.length < 4) {
      setErrorMsg("Please enter the verification code sent to your phone.");
      return;
    }
    setErrorMsg("");
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      onConfirm();
    }, 1000);
  };

  const handleResend = () => {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setResentTime(`SMS code resent to ${newPhone} at ${now}`);
    setTimeout(() => setResentTime(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md p-6 rounded-2xl border border-border bg-card shadow-2xl space-y-4 z-10 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1 rounded-lg cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-xs">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-foreground">Confirm Sensitive Field Change</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Phone Number Re-Verification (OTP)</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed bg-muted/40 p-3.5 rounded-xl border border-border/60">
          Updating your contact phone number to <strong className="text-foreground">{newPhone}</strong> requires identity re-confirmation. We have dispatched a 6-digit SMS verification code to your device.
        </p>

        {/* OTP Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground">
            <span>Enter 6-Digit SMS Code</span>
            <button
              type="button"
              onClick={handleResend}
              className="text-[11px] text-primary hover:underline flex items-center gap-1 font-medium cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Resend SMS
            </button>
          </div>

          <input
            type="text"
            maxLength={6}
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder="123456"
            className="w-full text-center tracking-[0.5em] text-lg font-mono font-bold py-2.5 rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />

          {errorMsg && <p className="text-xs text-destructive font-medium">{errorMsg}</p>}
          {resentTime && (
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> {resentTime}
            </p>
          )}
        </div>

        <div className="pt-2 flex items-center justify-end gap-2 border-t border-border/60">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="rounded-xl text-xs px-3 cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleVerify}
            disabled={isVerifying}
            className="rounded-xl text-xs px-5 font-semibold gap-1.5 shadow-xs cursor-pointer"
          >
            {isVerifying ? (
              <>Verifying...</>
            ) : (
              <>
                <Lock className="w-3 h-3" /> Verify & Update Phone
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
