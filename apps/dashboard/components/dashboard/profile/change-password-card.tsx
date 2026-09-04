"use client";

import * as React from "react";
import { KeyRound, Eye, EyeOff, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ChangePasswordCard() {
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const [showCurrent, setShowCurrent] = React.useState(false);
  const [showNew, setShowNew] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  const [isSaved, setIsSaved] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");

  // Strength calculation
  const getStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "Enter Password", color: "bg-muted" };
    if (pass.length < 6)
      return { score: 25, label: "Weak", color: "bg-rose-500" };
    if (pass.length < 10)
      return { score: 50, label: "Fair", color: "bg-amber-500" };
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) {
      return { score: 100, label: "Extremely Secure", color: "bg-emerald-500" };
    }
    return { score: 75, label: "Strong", color: "bg-blue-500" };
  };

  const strength = getStrength(newPassword);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setErrorMsg("Please enter your current password.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }

    setErrorMsg("");
    setIsSaved(true);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-6">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-foreground/80" /> Change Security
            Password
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Update your account password to maintain cryptographic signature
            authorization safety.
          </p>
        </div>
        {isSaved && (
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1 animate-in fade-in duration-200 whitespace-nowrap shrink-0">
            <Check className="w-3.5 h-3.5" /> Password Updated
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-medium text-destructive">
            {errorMsg}
          </div>
        )}

        {/* Current Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground">
            Current Password
          </label>
          <div className="relative">
            <input
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full pl-3.5 pr-10 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 cursor-pointer"
            >
              {showCurrent ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-semibold text-foreground">
            <span>New Password</span>
            {newPassword && (
              <span className="text-[11px] font-semibold text-muted-foreground">
                Strength:{" "}
                <strong className="text-foreground">{strength.label}</strong>
              </span>
            )}
          </div>
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full pl-3.5 pr-10 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 cursor-pointer"
            >
              {showNew ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Password Strength Meter */}
          {newPassword && (
            <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden mt-1.5">
              <div
                className={`h-full transition-all duration-300 ${strength.color}`}
                style={{ width: `${strength.score}%` }}
              />
            </div>
          )}
        </div>

        {/* Confirm New Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground">
            Confirm New Password
          </label>
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full pl-3.5 pr-10 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 cursor-pointer"
            >
              {showConfirm ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button
            type="submit"
            size="sm"
            className="rounded-xl px-5 h-9 text-xs font-semibold gap-1.5 shadow-xs cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" /> Update Password
          </Button>
        </div>
      </form>
    </div>
  );
}
