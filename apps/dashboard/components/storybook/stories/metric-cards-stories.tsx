"use client";

import * as React from "react";
import {
  StatCard,
  StatCardsGrid,
  AnalyticsKpiGrid,
  MOCK_STAT_ITEMS,
  MOCK_ANALYTICS,
} from "@/components/dashboard";
import { ComponentStoryCard } from "../component-story-card";

export function MetricCardsStories() {
  return (
    <div className="space-y-6">
      {/* Individual StatCard */}
      <ComponentStoryCard
        id="stat-card"
        title="Stat Card Component"
        category="Metrics & Cards"
        tag="Molecule"
        description="Key performance indicator card with title, numeric value, percentage change, and trend direction."
        importPath="import { StatCard } from '@/components/dashboard';"
        codeSnippet="<StatCard item={MOCK_STAT_ITEMS[0]} />"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_STAT_ITEMS.map((item) => (
            <StatCard key={item.id} item={item} />
          ))}
        </div>
      </ComponentStoryCard>

      {/* Full StatCardsGrid */}
      <ComponentStoryCard
        id="stat-cards-grid"
        title="Dashboard StatCardsGrid"
        category="Metrics & Cards"
        tag="Organism"
        description="Responsive 4-column metric grid connected to live dashboard summary stats."
        importPath="import { StatCardsGrid, MOCK_STAT_ITEMS } from '@/components/dashboard';"
        codeSnippet="<StatCardsGrid items={MOCK_STAT_ITEMS} />"
      >
        <StatCardsGrid items={MOCK_STAT_ITEMS} />
      </ComponentStoryCard>

      {/* Analytics KPI Grid */}
      <ComponentStoryCard
        id="analytics-kpi-grid"
        title="Analytics KPI Grid"
        category="Metrics & Cards"
        tag="Organism"
        description="Advanced analytics grid featuring completion rate, turnaround hours, pipeline value, and velocity."
        importPath="import { AnalyticsKpiGrid } from '@/components/dashboard/analytics';"
        codeSnippet={`<AnalyticsKpiGrid
  completionRate={88.4}
  completionDelta={4.2}
  medianTurnaroundHours={18}
  activePipelineValue="$248,000"
  signatureVelocity={76}
/>`}
      >
        <AnalyticsKpiGrid
          completionRate={MOCK_ANALYTICS.completionRate}
          completionDelta={MOCK_ANALYTICS.completionDelta}
          medianTurnaroundHours={MOCK_ANALYTICS.medianTurnaroundHours}
          activePipelineValue={MOCK_ANALYTICS.activePipelineValue}
          signatureVelocity={MOCK_ANALYTICS.signatureVelocity}
        />
      </ComponentStoryCard>
    </div>
  );
}
