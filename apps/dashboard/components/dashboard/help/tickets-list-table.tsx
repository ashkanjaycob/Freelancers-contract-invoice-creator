"use client";

import * as React from "react";
import { Search, Plus, MessageSquare, FilterX, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupportTicket, TicketStatus } from "./types";

interface TicketsListTableProps {
  tickets: SupportTicket[];
  onOpenCreateModal: () => void;
  onSelectTicket: (ticket: SupportTicket) => void;
}

const STATUS_FILTERS: Array<"All" | TicketStatus> = [
  "All",
  "Open",
  "In Progress",
  "Resolved",
  "Closed",
];

export function TicketsListTable({
  tickets,
  onOpenCreateModal,
  onSelectTicket,
}: TicketsListTableProps) {
  const [selectedStatus, setSelectedStatus] = React.useState<
    "All" | TicketStatus
  >("All");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredTickets = React.useMemo(() => {
    return tickets.filter((t) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        t.subject.toLowerCase().includes(query) ||
        t.id.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query);

      const matchesStatus =
        selectedStatus === "All" || t.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [tickets, selectedStatus, searchQuery]);

  return (
    <div className="space-y-4">
      {/* Header & Create Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-foreground">
              Your Support Tickets
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono">
              {tickets.length} Total
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Track, filter, and respond to ongoing support and technical
            inquiries.
          </p>
        </div>

        <Button
          onClick={onOpenCreateModal}
          className="rounded-xl px-4 h-9 text-xs font-semibold gap-1.5 shadow-xs shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Create Support Ticket
        </Button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl border border-border bg-card space-y-3.5 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ticket subject, ID (#TCK-...), or category..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-secondary/50 border border-border/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
            />
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {STATUS_FILTERS.map((status) => {
              const isActive = selectedStatus === status;
              const count =
                status === "All"
                  ? tickets.length
                  : tickets.filter((t) => t.status === status).length;

              return (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold shadow-2xs"
                      : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <span>{status}</span>
                  {count > 0 && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-background/20 font-mono">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tickets Table / List */}
      {filteredTickets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[260px]">
          <div className="w-12 h-12 rounded-2xl bg-secondary/80 text-muted-foreground flex items-center justify-center border border-border/60">
            <FilterX className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-sm">
            <h3 className="text-base font-semibold text-foreground">
              No matching tickets
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No tickets match your filter criteria. Create a new support ticket
              above if you need help.
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                <tr>
                  <th className="px-5 py-3 font-medium">Ticket ID</th>
                  <th className="px-5 py-3 font-medium">Subject</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Priority</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Updated</th>
                  <th className="px-5 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredTickets.map((t: SupportTicket) => (
                  <tr
                    key={t.id}
                    onClick={() => onSelectTicket(t)}
                    className="hover:bg-muted/40 transition-colors cursor-pointer group"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-foreground">
                      {t.id}
                    </td>
                    <td className="px-5 py-3.5 font-medium max-w-xs truncate text-foreground group-hover:text-primary">
                      {t.subject}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {t.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase whitespace-nowrap shrink-0 ${
                          t.priority === "Urgent"
                            ? "bg-destructive/10 text-destructive border border-destructive/20"
                            : t.priority === "High"
                              ? "bg-amber-500/10 text-amber-700 border border-amber-500/20"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase whitespace-nowrap shrink-0 ${
                          t.status === "Open"
                            ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
                            : t.status === "In Progress"
                              ? "bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                              : t.status === "Resolved"
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                                : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {t.lastUpdated}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="rounded-lg text-xs gap-1 group-hover:text-primary"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
