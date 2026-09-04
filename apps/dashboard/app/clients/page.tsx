"use client";

import * as React from "react";
import {
  Search,
  Users,
  SlidersHorizontal,
  FilterX,
  ShieldCheck,
  FileText,
  DollarSign,
  Clock,
  Eye,
  UserPlus,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  MOCK_CLIENTS,
  CLIENT_STATUS_FILTERS,
  ClientItem,
  ClientStatus,
  DevControls,
  ClientsPageSkeleton,
} from "@/components/dashboard";
import { ClientDetailModal } from "@/components/dashboard/clients";

const VERIFICATION_STYLES: Record<string, string> = {
  "KYC Complete": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "OTP Verified": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  "Not Started": "bg-muted text-muted-foreground border-border",
};

const STATUS_BADGE_STYLES: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "Pending Signatures": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Verified: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Archived: "bg-muted text-muted-foreground border-border",
};

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedStatus, setSelectedStatus] = React.useState<"All" | ClientStatus>("All");
  const [detailClient, setDetailClient] = React.useState<ClientItem | null>(null);

  // Dev Controls
  const [isLoading, setIsLoading] = React.useState(false);
  const [isEmpty, setIsEmpty] = React.useState(false);

  const filteredClients = React.useMemo(() => {
    if (isEmpty) return [];

    return MOCK_CLIENTS.filter((c) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        c.name.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query);

      const matchesStatus =
        selectedStatus === "All" || c.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, selectedStatus, isEmpty]);

  // Metric cards
  const metrics = React.useMemo(() => {
    const totalClients = MOCK_CLIENTS.length;
    const activeAgreements = MOCK_CLIENTS.reduce((s, c) => s + c.contractCount, 0);
    const pendingSigs = MOCK_CLIENTS.filter((c) => c.status === "Pending Signatures").length;
    const totalValueNum = MOCK_CLIENTS.reduce((s, c) => {
      return s + parseFloat(c.totalValue.replace(/[^0-9.-]+/g, ""));
    }, 0);
    return { totalClients, activeAgreements, pendingSigs, totalValue: `$${totalValueNum.toLocaleString()}` };
  }, []);

  return (
    <AppLayout>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
              <Users className="w-7 h-7 text-primary" />
              Clients & Signers
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your counterparties, signers, and collaborators across all contracts.
            </p>
          </div>
          <Button className="gap-2 rounded-xl px-4 h-9 text-xs sm:text-sm font-semibold shadow-xs shrink-0 self-start md:self-auto">
            <UserPlus className="w-4 h-4" />
            Add Client
          </Button>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: "Total Clients", value: String(metrics.totalClients), icon: Users, color: "text-primary" },
            { label: "Active Agreements", value: String(metrics.activeAgreements), icon: FileText, color: "text-blue-500" },
            { label: "Pending Signatures", value: String(metrics.pendingSigs), icon: Clock, color: "text-amber-500" },
            { label: "Total Value Signed", value: metrics.totalValue, icon: DollarSign, color: "text-emerald-500" },
          ].map((m) => (
            <div
              key={m.label}
              className="p-4 sm:p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{m.label}</span>
                <m.icon className={`w-4.5 h-4.5 ${m.color}`} />
              </div>
              <p className="text-lg sm:text-xl font-bold tracking-tight">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Filter Toolbar */}
        <div className="p-4 rounded-2xl border border-border bg-card space-y-3.5 shadow-2xs">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, company, or email..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-secondary/50 border border-border/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none">
            <span className="text-xs font-semibold text-muted-foreground shrink-0 mr-1 hidden sm:inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Status:
            </span>
            {CLIENT_STATUS_FILTERS.map((status) => {
              const isActive = selectedStatus === status;
              return (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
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

        {/* Content */}
        {isLoading ? (
          <ClientsPageSkeleton />
        ) : filteredClients.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-80">
            <div className="w-12 h-12 rounded-2xl bg-secondary/80 text-muted-foreground flex items-center justify-center border border-border/60">
              <FilterX className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="text-base font-semibold text-foreground">
                No matching clients
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isEmpty
                  ? "No clients added yet. Start building your contact directory."
                  : "No clients match your current search or status filter."}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Desktop Table */}
            <div className="hidden md:block rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                    <tr>
                      <th className="px-6 py-3.5 font-medium">Client</th>
                      <th className="px-6 py-3.5 font-medium">Company</th>
                      <th className="px-6 py-3.5 font-medium">Status</th>
                      <th className="px-6 py-3.5 font-medium">Verification</th>
                      <th className="px-6 py-3.5 font-medium">Contracts</th>
                      <th className="px-6 py-3.5 font-medium">Total Value</th>
                      <th className="px-6 py-3.5 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filteredClients.map((client) => (
                      <tr key={client.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs border border-primary/20 shrink-0">
                              {client.avatarInitials}
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-sm truncate">{client.name}</p>
                              <p className="text-[11px] text-muted-foreground truncate">{client.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground text-xs">{client.company}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0 ${STATUS_BADGE_STYLES[client.status] || ""}`}>
                            {client.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0 ${VERIFICATION_STYLES[client.verification] || ""}`}>
                            <ShieldCheck className="w-3 h-3" />
                            {client.verification}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center font-semibold text-xs">{client.contractCount}</td>
                        <td className="px-6 py-4 font-semibold text-xs">{client.totalValue}</td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-lg gap-1 text-xs"
                            onClick={() => setDetailClient(client)}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="block md:hidden space-y-3">
              {filteredClients.map((client) => (
                <div
                  key={client.id}
                  className="p-4 rounded-2xl border border-border bg-card space-y-3 shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs border border-primary/20 shrink-0">
                      {client.avatarInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm truncate">{client.name}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{client.company} · {client.email}</p>
                    </div>
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 whitespace-nowrap ${STATUS_BADGE_STYLES[client.status] || ""}`}>
                      {client.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
                    <span>{client.contractCount} contracts · {client.totalValue}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-lg h-7 text-xs font-semibold"
                      onClick={() => setDetailClient(client)}
                    >
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <ClientDetailModal
        client={detailClient}
        isOpen={!!detailClient}
        onClose={() => setDetailClient(null)}
      />

      {/* Dev Controls */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isEmpty}
        setIsEmpty={setIsEmpty}
      />
    </AppLayout>
  );
}
