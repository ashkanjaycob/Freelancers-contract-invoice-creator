"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  FileText,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FilterX,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  StatusBadge,
  MOCK_CONTRACTS,
  Contract,
  ContractStatus,
  DevControls,
  ContractsPageSkeleton,
} from "@/components/dashboard";

const STATUS_FILTERS: Array<"All" | ContractStatus> = [
  "All",
  "Draft",
  "Sent",
  "Awaiting Signature",
  "Signed",
  "Canceled",
];

type SortOption = "newest" | "oldest" | "amount_desc" | "amount_asc";

export default function ContractsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedStatus, setSelectedStatus] = React.useState<"All" | ContractStatus>("All");
  const [sortBy, setSortBy] = React.useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;

  // Dev testing state
  const [isLoading, setIsLoading] = React.useState(false);
  const [isEmptyState, setIsEmptyState] = React.useState(false);

  // Filter & Sort Logic
  const filteredContracts = React.useMemo(() => {
    if (isEmptyState) return [];

    return MOCK_CONTRACTS.filter((contract) => {
      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        contract.name.toLowerCase().includes(query) ||
        contract.parties.toLowerCase().includes(query);

      // Status match
      const matchesStatus =
        selectedStatus === "All" || contract.status === selectedStatus;

      return matchesSearch && matchesStatus;
    }).sort((a, b) => {
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      if (sortBy === "amount_desc") {
        const numA = parseFloat(a.amount.replace(/[^0-9.-]+/g, "")) || 0;
        const numB = parseFloat(b.amount.replace(/[^0-9.-]+/g, "")) || 0;
        return numB - numA;
      }
      if (sortBy === "amount_asc") {
        const numA = parseFloat(a.amount.replace(/[^0-9.-]+/g, "")) || 0;
        const numB = parseFloat(b.amount.replace(/[^0-9.-]+/g, "")) || 0;
        return numA - numB;
      }
      // default: newest
      return b.id.localeCompare(a.id);
    });
  }, [searchQuery, selectedStatus, sortBy, isEmptyState]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredContracts.length / itemsPerPage) || 1;
  const paginatedContracts = React.useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredContracts.slice(start, start + itemsPerPage);
  }, [filteredContracts, currentPage, itemsPerPage]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (status: "All" | ContractStatus) => {
    setSelectedStatus(status);
    setCurrentPage(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as SortOption);
    setCurrentPage(1);
  };

  return (
    <AppLayout>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              All Contracts
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Browse, search, and manage all your digital agreements in one place.
            </p>
          </div>
          <Link href="/contracts/new">
            <Button className="gap-2 rounded-xl px-4 h-9 text-xs sm:text-sm font-semibold shadow-xs shrink-0 self-start md:self-auto">
              <Plus className="w-4 h-4" />
              Create New Contract
            </Button>
          </Link>
        </div>

        {/* Filter Toolbar Container */}
        <div className="p-4 rounded-2xl border border-border bg-card space-y-3.5 shadow-2xs">
          {/* Search + Sort Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search contract title or counterparty..."
                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-secondary/50 border border-border/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium px-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort by:</span>
              </div>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="py-2 px-3 text-xs font-semibold rounded-xl bg-secondary/60 border border-border/60 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="amount_desc">Amount: High to Low</option>
                <option value="amount_asc">Amount: Low to High</option>
              </select>
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none">
            <span className="text-xs font-semibold text-muted-foreground shrink-0 mr-1 hidden sm:inline flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Status:
            </span>
            {STATUS_FILTERS.map((status) => {
              const isActive = selectedStatus === status;
              return (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold shadow-2xs"
                      : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Section (Loading / Empty / Table / Mobile List) */}
        {isLoading ? (
          <ContractsPageSkeleton />
        ) : filteredContracts.length === 0 ? (
          /* Empty Filter State */
          <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[320px]">
            <div className="w-12 h-12 rounded-2xl bg-secondary/80 text-muted-foreground flex items-center justify-center border border-border/60">
              <FilterX className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="text-base font-semibold text-foreground">
                No matching contracts
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No contracts found matching your search query or selected status filter.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Desktop Table View (md and up) */}
            <div className="hidden md:block rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                    <tr>
                      <th className="px-6 py-3.5 font-medium">Contract Title</th>
                      <th className="px-6 py-3.5 font-medium">Counterparty</th>
                      <th className="px-6 py-3.5 font-medium">Amount</th>
                      <th className="px-6 py-3.5 font-medium">Status</th>
                      <th className="px-6 py-3.5 font-medium">Date</th>
                      <th className="px-6 py-3.5 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {paginatedContracts.map((contract: Contract) => (
                      <tr
                        key={contract.id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <td className="px-6 py-4 font-medium">
                          <Link
                            href={`/contracts/${contract.id}`}
                            className="flex items-center gap-2.5 hover:text-primary transition-colors group/link"
                          >
                            <FileText className="w-4 h-4 text-foreground/70 shrink-0 group-hover/link:text-primary" />
                            <span className="group-hover/link:underline">{contract.name}</span>
                          </Link>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {contract.parties}
                        </td>
                        <td className="px-6 py-4 font-semibold">
                          {contract.amount}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={contract.status} />
                        </td>
                        <td className="px-6 py-4 text-muted-foreground text-xs">
                          {contract.date}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link href={`/contracts/${contract.id}`}>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-lg"
                            >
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

            {/* Mobile Card List View (below md) */}
            <div className="block md:hidden space-y-3">
              {paginatedContracts.map((contract: Contract) => (
                <div
                  key={contract.id}
                  className="p-4 rounded-2xl border border-border bg-card space-y-3 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/contracts/${contract.id}`}
                      className="flex items-center gap-2 font-semibold text-sm hover:text-primary transition-colors"
                    >
                      <FileText className="w-4 h-4 text-foreground/70 shrink-0" />
                      <span className="line-clamp-1 underline">{contract.name}</span>
                    </Link>
                    <StatusBadge status={contract.status} />
                  </div>

                  <div className="text-xs text-muted-foreground flex justify-between items-center pt-1 border-t border-border/50">
                    <div>
                      <span>Parties: </span>
                      <span className="font-medium text-foreground">
                        {contract.parties}
                      </span>
                    </div>
                    <div className="font-semibold text-foreground text-sm">
                      {contract.amount}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-muted-foreground">
                      Created {contract.date}
                    </span>
                    <Link href={`/contracts/${contract.id}`}>
                      <Button variant="outline" size="sm" className="rounded-lg h-7 text-xs font-semibold">
                        View Contract
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Toolbar */}
            <div className="p-4 rounded-2xl border border-border bg-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground shadow-2xs">
              <div>
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>{" "}
                to{" "}
                <span className="font-semibold text-foreground">
                  {Math.min(currentPage * itemsPerPage, filteredContracts.length)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-foreground">
                  {filteredContracts.length}
                </span>{" "}
                contracts
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  className="h-8 gap-1 rounded-xl text-xs"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </Button>

                <span className="px-2 font-medium text-foreground">
                  Page {currentPage} of {totalPages}
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  className="h-8 gap-1 rounded-xl text-xs"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isEmptyState}
        setIsEmpty={setIsEmptyState}
      />
    </AppLayout>
  );
}
