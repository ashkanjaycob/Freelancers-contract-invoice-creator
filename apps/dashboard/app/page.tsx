"use client";

import * as React from "react";
import { AppLayout } from "@/components/app-sidebar";
import {
  DashboardHeader,
  StatCardsGrid,
  RecentContractsTable,
  DevControls,
} from "@/components/dashboard";

export default function Home() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isEmpty, setIsEmpty] = React.useState(false);

  return (
    <AppLayout>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <DashboardHeader isLoading={isLoading} />
        <StatCardsGrid isLoading={isLoading} isEmpty={isEmpty} />
        <RecentContractsTable isLoading={isLoading} isEmpty={isEmpty} />
      </div>

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isEmpty}
        setIsEmpty={setIsEmpty}
      />
    </AppLayout>
  );
}
