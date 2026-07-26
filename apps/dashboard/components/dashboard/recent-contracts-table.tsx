import Link from "next/link";
import { FileText, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { EmptyState } from "./empty-state";
import { TableSkeleton } from "./skeletons";
import { MOCK_CONTRACTS } from "./mock-data";
import { Contract } from "./types";

interface RecentContractsTableProps {
  contracts?: Contract[];
  isLoading?: boolean;
  isEmpty?: boolean;
  limit?: number;
}

export function RecentContractsTable({
  contracts = MOCK_CONTRACTS,
  isLoading = false,
  isEmpty = false,
  limit = 5,
}: RecentContractsTableProps) {
  if (isLoading) {
    return <TableSkeleton />;
  }

  const activeContracts = isEmpty ? [] : contracts.slice(0, limit);

  if (activeContracts.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
      <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-lg">Recent Contracts</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Showing latest {activeContracts.length} e-contracts across your workspace.
          </p>
        </div>
        <Link href="/contracts">
          <Button variant="ghost" size="sm" className="text-xs gap-1">
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>

      <div className="overflow-x-auto max-h-[520px] overflow-y-auto">
        <table className="w-full text-sm text-left relative min-w-[700px]">
          <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider sticky top-0 z-10 backdrop-blur-md">
            <tr>
              <th className="px-6 py-3.5 font-medium">Contract Name</th>
              <th className="px-6 py-3.5 font-medium">Parties</th>
              <th className="px-6 py-3.5 font-medium">Amount</th>
              <th className="px-6 py-3.5 font-medium">Status</th>
              <th className="px-6 py-3.5 font-medium">Date</th>
              <th className="px-6 py-3.5 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {activeContracts.map((contract) => (
              <tr
                key={contract.id}
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-6 py-3.5 font-medium whitespace-nowrap">
                  <Link
                    href={`/contracts/${contract.id}`}
                    className="flex items-center gap-2.5 hover:text-primary transition-colors group/link"
                  >
                    <FileText className="w-4 h-4 text-foreground/70 shrink-0 group-hover/link:text-primary" />
                    <span className="group-hover/link:underline">{contract.name}</span>
                  </Link>
                </td>
                <td className="px-6 py-3.5 text-muted-foreground whitespace-nowrap">
                  {contract.parties}
                </td>
                <td className="px-6 py-3.5 font-semibold whitespace-nowrap">
                  {contract.amount}
                </td>
                <td className="px-6 py-3.5 whitespace-nowrap">
                  <StatusBadge status={contract.status} />
                </td>
                <td className="px-6 py-3.5 text-muted-foreground text-xs whitespace-nowrap">
                  {contract.date}
                </td>
                <td className="px-6 py-3.5 text-right whitespace-nowrap">
                  <Link href={`/contracts/${contract.id}`}>
                    <Button variant="ghost" size="sm" className="rounded-lg">
                      View
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
