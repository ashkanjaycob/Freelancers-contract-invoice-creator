"use client";

import * as React from "react";
import {
  MonthlyVolumeChart,
  SigningFunnelChart,
} from "@/components/dashboard/analytics";
import { MOCK_ANALYTICS } from "@/components/dashboard";
import { ComponentStoryCard } from "../component-story-card";

export function ChartsStories() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Volume Chart */}
        <ComponentStoryCard
          id="monthly-volume-chart"
          title="Monthly Volume Bar Chart"
          category="Visualizations"
          tag="Chart"
          description="Pure CSS dynamic bar chart visualizing contract volumes, completion, and drafts across months."
          importPath="import { MonthlyVolumeChart } from '@/components/dashboard/analytics';"
          codeSnippet="<MonthlyVolumeChart data={MOCK_ANALYTICS.monthlyVolume} />"
        >
          <MonthlyVolumeChart data={MOCK_ANALYTICS.monthlyVolume} />
        </ComponentStoryCard>

        {/* Signing Funnel Chart */}
        <ComponentStoryCard
          id="signing-funnel-chart"
          title="Signing Funnel Conversion Chart"
          category="Visualizations"
          tag="Chart"
          description="Visual funnel tracking conversion rates from contract creation down to execution and storage."
          importPath="import { SigningFunnelChart } from '@/components/dashboard/analytics';"
          codeSnippet="<SigningFunnelChart data={MOCK_ANALYTICS.signingFunnel} />"
        >
          <SigningFunnelChart data={MOCK_ANALYTICS.signingFunnel} />
        </ComponentStoryCard>
      </div>
    </div>
  );
}
