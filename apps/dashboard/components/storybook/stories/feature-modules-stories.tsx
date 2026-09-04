"use client";

import * as React from "react";
import {
  VerificationBanner,
  EmptyState,
  CurrentPlanCard,
  UserBillingCard,
  NotificationSettingsCard,
  LanguageTimezoneCard,
} from "@/components/dashboard";
import { ComponentStoryCard } from "../component-story-card";

export function FeatureModulesStories() {
  const [kycStatus, setKycStatus] = React.useState<"confirmed" | "under_review" | "rejected">("confirmed");

  return (
    <div className="space-y-6">
      {/* Verification Banner */}
      <ComponentStoryCard
        id="verification-banner"
        title="Verification Status Banner"
        category="Feature Modules"
        tag="Molecule"
        description="Dynamic banner indicating KYC verification level (Confirmed, In Review, or Rejected) with actions."
        importPath="import { VerificationBanner } from '@/components/dashboard';"
        codeSnippet='<VerificationBanner status="confirmed" />'
        controls={
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setKycStatus("confirmed")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                kycStatus === "confirmed" ? "bg-emerald-500 text-white" : "text-muted-foreground"
              }`}
            >
              Confirmed
            </button>
            <button
              onClick={() => setKycStatus("under_review")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                kycStatus === "under_review" ? "bg-blue-500 text-white" : "text-muted-foreground"
              }`}
            >
              In Review
            </button>
            <button
              onClick={() => setKycStatus("rejected")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                kycStatus === "rejected" ? "bg-red-500 text-white" : "text-muted-foreground"
              }`}
            >
              Rejected
            </button>
          </div>
        }
      >
        <VerificationBanner status={kycStatus} />
      </ComponentStoryCard>

      {/* Billing Cards */}
      <ComponentStoryCard
        id="billing-cards"
        title="Billing & Subscription Cards"
        category="Feature Modules"
        tag="Organism"
        description="Subscription overview, plan tier limits, and renewal management."
        importPath="import { CurrentPlanCard, UserBillingCard } from '@/components/dashboard';"
        codeSnippet={`<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
  <CurrentPlanCard />
  <UserBillingCard />
</div>`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <CurrentPlanCard />
          <UserBillingCard />
        </div>
      </ComponentStoryCard>

      {/* Settings Cards */}
      <ComponentStoryCard
        id="settings-cards"
        title="Settings & Preferences Cards"
        category="Feature Modules"
        tag="Organism"
        description="Configuration modules for email/SMS notifications, languages, and regional timezones."
        importPath="import { NotificationSettingsCard, LanguageTimezoneCard } from '@/components/dashboard';"
        codeSnippet={`<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
  <NotificationSettingsCard />
  <LanguageTimezoneCard />
</div>`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <NotificationSettingsCard />
          <LanguageTimezoneCard />
        </div>
      </ComponentStoryCard>

      {/* Empty State */}
      <ComponentStoryCard
        id="empty-state"
        title="Empty State Illustration Card"
        category="Feature Modules"
        tag="Molecule"
        description="Friendly empty state for unpopulated contract lists or zero search results."
        importPath="import { EmptyState } from '@/components/dashboard';"
        codeSnippet='<EmptyState title="No contracts found" description="Try adjusting your filters or create a new contract." />'
      >
        <EmptyState
          title="No contracts found matching your filters"
          description="Try adjusting your keyword search, or click below to draft a new agreement."
          actionText="Create New Contract"
        />
      </ComponentStoryCard>
    </div>
  );
}
