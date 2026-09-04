"use client";

import * as React from "react";
import {
  RecentContractsTable,
  PaymentHistoryTable,
  PlanComparisonTable,
  MOCK_CONTRACTS,
} from "@/components/dashboard";
import { ComponentStoryCard } from "../component-story-card";

export function TablesStories() {
  return (
    <div className="space-y-6">
      {/* Recent Contracts Table */}
      <ComponentStoryCard
        id="recent-contracts-table"
        title="Recent Contracts Table"
        category="Tables & Data"
        tag="Organism"
        description="Core dashboard table rendering contract title, counterparty, amount, status badge, and contextual actions."
        importPath="import { RecentContractsTable, MOCK_CONTRACTS } from '@/components/dashboard';"
        codeSnippet="<RecentContractsTable contracts={MOCK_CONTRACTS.slice(0, 5)} />"
      >
        <RecentContractsTable contracts={MOCK_CONTRACTS.slice(0, 5)} />
      </ComponentStoryCard>

      {/* Payment History Table */}
      <ComponentStoryCard
        id="payment-history-table"
        title="Payment & Invoice History Table"
        category="Tables & Data"
        tag="Organism"
        description="Transactions ledger showing invoice numbers, dates, plan tier, and download receipt triggers."
        importPath="import { PaymentHistoryTable } from '@/components/dashboard';"
        codeSnippet="<PaymentHistoryTable />"
      >
        <PaymentHistoryTable />
      </ComponentStoryCard>

      {/* Plan Comparison Table */}
      <ComponentStoryCard
        id="plan-comparison-table"
        title="Subscription Plan Comparison Matrix"
        category="Tables & Data"
        tag="Organism"
        description="Tiered feature breakdown matrix contrasting Free Beta, Pro, and Enterprise tiers."
        importPath="import { PlanComparisonTable } from '@/components/dashboard';"
        codeSnippet="<PlanComparisonTable />"
      >
        <PlanComparisonTable />
      </ComponentStoryCard>
    </div>
  );
}
