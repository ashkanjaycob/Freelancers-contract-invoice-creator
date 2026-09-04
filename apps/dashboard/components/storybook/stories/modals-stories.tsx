"use client";

import * as React from "react";
import {
  FileText,
  User,
  KeyRound,
  AlertTriangle,
  Smartphone,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TemplatePreviewModal,
  ClientDetailModal,
  DeleteAccountModal,
  PhoneOtpModal,
  MOCK_TEMPLATES,
  MOCK_CLIENTS,
} from "@/components/dashboard";
import { ForgotPasswordModal } from "@/components/auth";
import { ComponentStoryCard } from "../component-story-card";

export function ModalsStories() {
  const [isTemplateOpen, setIsTemplateOpen] = React.useState(false);
  const [isClientOpen, setIsClientOpen] = React.useState(false);
  const [isForgotPassOpen, setIsForgotPassOpen] = React.useState(false);
  const [isDeleteAccOpen, setIsDeleteAccOpen] = React.useState(false);
  const [isOtpOpen, setIsOtpOpen] = React.useState(false);

  return (
    <div className="space-y-6">
      <ComponentStoryCard
        id="interactive-modals"
        title="Interactive Modals & Overlay Drawers"
        category="Modals & Dialogs"
        tag="Modal"
        description="All modal dialogs and drawers in the system with focus trapping, backdrop blur, and escape key dismissals."
        importPath="import { TemplatePreviewModal, ClientDetailModal, DeleteAccountModal } from '@/components/dashboard';"
        codeSnippet={`// Example Modal Trigger
<Button onClick={() => setIsOpen(true)}>Open Template Preview</Button>
<TemplatePreviewModal
  template={selectedTemplate}
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
/>`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Template Preview Trigger */}
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Template Preview Modal
              </h4>
              <p className="text-xs text-muted-foreground">
                Inspect full legal contract boilerplate, category, and usage
                stats.
              </p>
            </div>
            <Button
              onClick={() => setIsTemplateOpen(true)}
              variant="outline"
              size="sm"
              className="w-full gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Launch Modal</span>
            </Button>
          </div>

          {/* Client Detail Trigger */}
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 dark:text-emerald-400 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Client Profile Drawer
              </h4>
              <p className="text-xs text-muted-foreground">
                Client KYC credentials, company overview, and contract ledger.
              </p>
            </div>
            <Button
              onClick={() => setIsClientOpen(true)}
              variant="outline"
              size="sm"
              className="w-full gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Launch Drawer</span>
            </Button>
          </div>

          {/* Forgot Password Trigger */}
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Password Reset Modal
              </h4>
              <p className="text-xs text-muted-foreground">
                Authentication recovery dialog with email dispatch feedback.
              </p>
            </div>
            <Button
              onClick={() => setIsForgotPassOpen(true)}
              variant="outline"
              size="sm"
              className="w-full gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Launch Modal</span>
            </Button>
          </div>

          {/* Phone OTP Trigger */}
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="w-9 h-9 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Phone 2FA OTP Modal
              </h4>
              <p className="text-xs text-muted-foreground">
                6-digit verification code input with countdown timer and resend.
              </p>
            </div>
            <Button
              onClick={() => setIsOtpOpen(true)}
              variant="outline"
              size="sm"
              className="w-full gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Launch Modal</span>
            </Button>
          </div>

          {/* Delete Account Trigger */}
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <div className="w-9 h-9 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-foreground">
                Danger Zone Delete Modal
              </h4>
              <p className="text-xs text-muted-foreground">
                Multi-step safeguard with string confirmation and security OTP.
              </p>
            </div>
            <Button
              onClick={() => setIsDeleteAccOpen(true)}
              variant="destructive"
              size="sm"
              className="w-full gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Launch Danger Modal</span>
            </Button>
          </div>
        </div>

        {/* Modal Mounts */}
        <TemplatePreviewModal
          template={MOCK_TEMPLATES[0]}
          isOpen={isTemplateOpen}
          onClose={() => setIsTemplateOpen(false)}
        />

        <ClientDetailModal
          client={MOCK_CLIENTS[0]}
          isOpen={isClientOpen}
          onClose={() => setIsClientOpen(false)}
        />

        <ForgotPasswordModal
          isOpen={isForgotPassOpen}
          onClose={() => setIsForgotPassOpen(false)}
          defaultEmail="user@example.com"
        />

        <PhoneOtpModal
          isOpen={isOtpOpen}
          onClose={() => setIsOtpOpen(false)}
          onConfirm={() => setIsOtpOpen(false)}
          newPhone="+1 (555) 382-9901"
        />

        <DeleteAccountModal
          isOpen={isDeleteAccOpen}
          onClose={() => setIsDeleteAccOpen(false)}
          onConfirmDelete={() => setIsDeleteAccOpen(false)}
        />
      </ComponentStoryCard>
    </div>
  );
}
