"use client";

import * as React from "react";
import {
  X,
  Mail,
  Phone,
  Building2,
  FileText,
  ShieldCheck,
  Calendar,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClientItem } from "./../../dashboard/types";

const VERIFICATION_STYLES: Record<string, string> = {
  "KYC Complete": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "OTP Verified": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "Pending": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  "Not Started": "bg-muted text-muted-foreground border-border",
};

interface ClientDetailModalProps {
  client: ClientItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ClientDetailModal({
  client,
  isOpen,
  onClose,
}: ClientDetailModalProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !client) return null;

  const verificationClass = VERIFICATION_STYLES[client.verification] || VERIFICATION_STYLES["Not Started"];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md h-full bg-card border-l border-border shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm border border-primary/20 shrink-0">
              {client.avatarInitials}
            </div>
            <div className="min-w-0">
              <h2 className="font-bold text-sm sm:text-base tracking-tight truncate">
                {client.name}
              </h2>
              <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                {client.company} · {client.role}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Verification Badge */}
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${verificationClass}`}>
              <ShieldCheck className="w-3 h-3" />
              {client.verification}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              client.status === "Active"
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                : client.status === "Pending Signatures"
                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                : client.status === "Verified"
                ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                : "bg-muted text-muted-foreground border-border"
            }`}>
              {client.status}
            </span>
          </div>

          {/* Contact Info */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Contact Information
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40 border border-border/50 text-xs">
                <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="font-medium">{client.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40 border border-border/50 text-xs">
                <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="font-medium">{client.phone}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40 border border-border/50 text-xs">
                <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="font-medium">{client.company}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-secondary/50 border border-border/50 text-center space-y-1">
              <FileText className="w-4 h-4 mx-auto text-muted-foreground" />
              <p className="text-sm font-bold">{client.contractCount}</p>
              <p className="text-[10px] text-muted-foreground">Contracts</p>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-border/50 text-center space-y-1">
              <Activity className="w-4 h-4 mx-auto text-muted-foreground" />
              <p className="text-sm font-bold">{client.totalValue}</p>
              <p className="text-[10px] text-muted-foreground">Total Value</p>
            </div>
          </div>

          {/* Activity */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Activity
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border/50 text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Joined
                </span>
                <span className="font-medium">{client.joinedDate}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border/50 text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" /> Last Activity
                </span>
                <span className="font-medium">{client.lastActivity}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border/60 shrink-0">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full rounded-xl text-xs h-9 font-semibold"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
