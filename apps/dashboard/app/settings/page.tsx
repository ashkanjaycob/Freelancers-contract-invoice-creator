"use client";

import * as React from "react";
import { Settings as SettingsIcon, Shield } from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import {
  NotificationSettingsCard,
  LanguageTimezoneCard,
  AccountDeleteCard,
  DevControls,
  SettingsPageSkeleton,
} from "@/components/dashboard";

export default function SettingsPage() {
  const [isLoading, setIsLoading] = React.useState(false);

  return (
    <AppLayout>
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                <SettingsIcon className="w-4.5 h-4.5" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                General Account Settings
              </h1>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                Workspace Admin
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Manage system notification alerts, language & time zones, and security options.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-xl shrink-0 self-start sm:self-auto border border-border/50">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>2FA Protection Enabled</span>
          </div>
        </div>

        {/* Loading Skeleton vs Main Settings Cards */}
        {isLoading ? (
          <SettingsPageSkeleton />
        ) : (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            {/* 1. Notification Preferences Card */}
            <NotificationSettingsCard />

            {/* 2. Language & Time Zone Regional Settings Card */}
            <LanguageTimezoneCard />

            {/* 3. Danger Zone — Account Deletion with 2-Step Verification */}
            <AccountDeleteCard />
          </div>
        )}
      </div>

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />
    </AppLayout>
  );
}
