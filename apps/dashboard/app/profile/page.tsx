"use client";

import * as React from "react";
import { User, ShieldCheck, KeyRound, UserCheck } from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import {
  VerificationBanner,
  PersonalInfoForm,
  IdentityUploader,
  ChangePasswordCard,
  UserProfileData,
  VerificationStatus,
  DevControls,
  ProfilePageSkeleton,
} from "@/components/dashboard";

const INITIAL_USER_PROFILE: UserProfileData = {
  fullName: "Ashi Jaycob",
  email: "ashi@fastcontract.io",
  phoneCountryCode: "+1",
  phone: "(555) 019-2831",
  taxId: "US987654321",
  streetAddress: "100 Market Street, Suite 400",
  city: "San Francisco",
  country: "United States",
  verificationStatus: "under_review",
};

export default function ProfilePage() {
  const [profileData, setProfileData] = React.useState<UserProfileData>(INITIAL_USER_PROFILE);
  const [activeTab, setActiveTab] = React.useState<"personal" | "identity" | "security">("personal");

  // Dev Controls States
  const [isLoading, setIsLoading] = React.useState(false);
  const [devVerificationStatus, setDevVerificationStatus] = React.useState<VerificationStatus>("under_review");

  // Synchronize verification status from dev controls or state
  const currentStatus = devVerificationStatus || profileData.verificationStatus;

  const handleProfileSave = (updated: UserProfileData) => {
    setProfileData(updated);
  };

  const handleDocumentUploaded = (fileName: string) => {
    setProfileData((prev) => ({
      ...prev,
      idDocumentName: fileName,
      verificationStatus: "under_review",
    }));
    setDevVerificationStatus("under_review");
  };

  return (
    <AppLayout>
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                User Profile & Account Security
              </h1>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                KYC Level 2
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Manage personal identity, residence address, tax TIN/VAT, document verification, and password.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-muted-foreground font-mono">ID: #USR-9021</span>
          </div>
        </div>

        {/* Verification Status Banner */}
        <VerificationBanner status={currentStatus} />

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-2 p-1 rounded-2xl bg-muted/60 border border-border/60 text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => setActiveTab("personal")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "personal"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <User className="w-3.5 h-3.5" /> Personal & Contact Info
          </button>

          <button
            onClick={() => setActiveTab("identity")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "identity"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Identity & KYC Verification
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "security"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" /> Change Password & Security
          </button>
        </div>

        {isLoading ? (
          <ProfilePageSkeleton />
        ) : (
          <>
            {/* Tab 1: Personal & Contact Form */}
            {activeTab === "personal" && (
              <PersonalInfoForm
                initialData={profileData}
                onSave={handleProfileSave}
              />
            )}

            {/* Tab 2: Identity Verification Document Uploader */}
            {activeTab === "identity" && (
              <IdentityUploader
                status={currentStatus}
                onUploadSuccess={handleDocumentUploaded}
              />
            )}

            {/* Tab 3: Security & Password Management */}
            {activeTab === "security" && <ChangePasswordCard />}
          </>
        )}

        {/* Quick Identity Overview Box */}
        <div className="p-5 rounded-2xl bg-secondary/30 border border-border/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-background border flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4 text-foreground/80" />
            </div>
            <div>
              <div className="font-bold text-foreground">{profileData.fullName}</div>
              <div className="text-muted-foreground text-[11px]">{profileData.email}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-background border flex items-center justify-center shrink-0 font-bold text-foreground text-[11px]">
              TAX
            </div>
            <div>
              <div className="font-bold text-foreground">{profileData.taxId}</div>
              <div className="text-muted-foreground text-[11px]">Tax TIN / VAT Registered</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-background border flex items-center justify-center shrink-0 font-bold text-foreground text-[11px]">
              LOC
            </div>
            <div>
              <div className="font-bold text-foreground">{profileData.city}, {profileData.country}</div>
              <div className="text-muted-foreground text-[11px]">Residence Jurisdiction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Dev Control Panel for Testing States */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />
    </AppLayout>
  );
}
