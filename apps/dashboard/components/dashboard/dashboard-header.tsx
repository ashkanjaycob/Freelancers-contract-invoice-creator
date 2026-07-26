import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { DashboardHeaderSkeleton } from "./skeletons";

interface DashboardHeaderProps {
  isLoading?: boolean;
}

export function DashboardHeader({ isLoading = false }: DashboardHeaderProps) {
  if (isLoading) {
    return <DashboardHeaderSkeleton />;
  }

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Contract Overview
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Monitor active agreements, pending signatures, and client activity.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="rounded-xl px-3.5">
          Download Report
        </Button>
        <Link href="/contracts/new">
          <Button size="sm" className="rounded-xl sm:hidden px-3.5">
            <Plus className="w-4 h-4 mr-1" /> New
          </Button>
        </Link>
      </div>
    </div>
  );
}
