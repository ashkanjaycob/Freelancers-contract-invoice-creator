"use client";

import * as React from "react";
import {
  StatCardsGridSkeleton,
  ContractsPageSkeleton,
  TemplatesPageSkeleton,
  ClientsPageSkeleton,
  AnalyticsPageSkeleton,
  BillingPageSkeleton,
  ProfilePageSkeleton,
} from "@/components/dashboard";
import { ComponentStoryCard } from "../component-story-card";

export function SkeletonsStories() {
  const [selectedSkeleton, setSelectedSkeleton] = React.useState<
    | "stats"
    | "contracts"
    | "templates"
    | "clients"
    | "analytics"
    | "billing"
    | "profile"
  >("stats");

  return (
    <div className="space-y-6">
      <ComponentStoryCard
        id="loading-skeletons"
        title="Loading Skeletons (High-Fidelity Placeholders)"
        category="Loading States"
        tag="Skeleton"
        description="Fluid pulse loading skeletons matching exact layout geometry to prevent layout shift (CLS)."
        importPath="import { ContractsPageSkeleton, TemplatesPageSkeleton } from '@/components/dashboard';"
        codeSnippet={`// Example Usage
if (isLoading) {
  return <ContractsPageSkeleton />;
}`}
        controls={
          <div className="flex flex-wrap items-center gap-1 text-xs">
            <button
              onClick={() => setSelectedSkeleton("stats")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "stats"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Stat Cards
            </button>
            <button
              onClick={() => setSelectedSkeleton("contracts")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "contracts"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Contracts
            </button>
            <button
              onClick={() => setSelectedSkeleton("templates")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "templates"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Templates
            </button>
            <button
              onClick={() => setSelectedSkeleton("clients")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "clients"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Clients
            </button>
            <button
              onClick={() => setSelectedSkeleton("analytics")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "analytics"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setSelectedSkeleton("billing")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "billing"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Billing
            </button>
            <button
              onClick={() => setSelectedSkeleton("profile")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer ${
                selectedSkeleton === "profile"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Profile
            </button>
          </div>
        }
      >
        <div className="p-4 rounded-xl border border-dashed border-border bg-card/50">
          {selectedSkeleton === "stats" && <StatCardsGridSkeleton />}
          {selectedSkeleton === "contracts" && <ContractsPageSkeleton />}
          {selectedSkeleton === "templates" && <TemplatesPageSkeleton />}
          {selectedSkeleton === "clients" && <ClientsPageSkeleton />}
          {selectedSkeleton === "analytics" && <AnalyticsPageSkeleton />}
          {selectedSkeleton === "billing" && <BillingPageSkeleton />}
          {selectedSkeleton === "profile" && <ProfilePageSkeleton />}
        </div>
      </ComponentStoryCard>
    </div>
  );
}
