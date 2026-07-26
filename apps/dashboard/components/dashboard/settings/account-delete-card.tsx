"use client";

import * as React from "react";
import { Trash2, AlertTriangle, ShieldX, FileX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteAccountModal } from "./delete-account-modal";

export function AccountDeleteCard() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isDeleted, setIsDeleted] = React.useState(false);

  const handleConfirmDelete = () => {
    setIsModalOpen(false);
    setIsDeleted(true);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-destructive/30 bg-destructive/5 dark:bg-destructive/10 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-destructive/20 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center shrink-0 border border-destructive/20 shadow-2xs">
            <Trash2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">Danger Zone — Delete Account</h2>
              <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20 uppercase tracking-wider">
                Irreversible
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Permanently close your workspace account and wipe all stored contract data.
            </p>
          </div>
        </div>

        <Button
          variant="destructive"
          onClick={() => setIsModalOpen(true)}
          className="rounded-xl px-5 h-9 text-xs font-bold gap-1.5 shrink-0 shadow-xs cursor-pointer"
        >
          <Trash2 className="w-4 h-4" /> Delete Account
        </Button>
      </div>

      {isDeleted ? (
        <div className="p-4 rounded-2xl bg-destructive/20 border border-destructive/30 text-xs text-destructive flex items-center gap-3 animate-in fade-in duration-200">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <div>
            <div className="font-bold">Account Deletion Scheduled</div>
            <div className="text-[11px] text-destructive/90">
              Your account termination request has been queued. You will be logged out shortly.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-card border border-border/60 flex items-start gap-3">
            <FileX className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-foreground">Contract Storage Removal</div>
              <div className="text-muted-foreground text-[11px] mt-0.5 leading-relaxed">
                All signed agreements, draft contracts, and attached PDF files will be purged.
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-border/60 flex items-start gap-3">
            <ShieldX className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-foreground">Audit Log & Signer Verification</div>
              <div className="text-muted-foreground text-[11px] mt-0.5 leading-relaxed">
                Legally binding eIDAS/ESIGN audit logs tied to your user ID will be archived.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2-Step Verification Delete Modal */}
      <DeleteAccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirmDelete={handleConfirmDelete}
      />
    </div>
  );
}
