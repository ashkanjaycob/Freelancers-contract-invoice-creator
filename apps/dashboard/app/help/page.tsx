"use client";

import * as React from "react";
import { HelpCircle, Plus } from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  SupportContactCards,
  TicketsListTable,
  CreateTicketModal,
  TicketDetailsModal,
  FAQSection,
  MOCK_TICKETS,
  SupportTicket,
  DevControls,
  HelpPageSkeleton,
} from "@/components/dashboard";

export default function HelpAndSupportPage() {
  const [tickets, setTickets] = React.useState<SupportTicket[]>(MOCK_TICKETS);
  const [isCreateModalOpen, setIsCreateModalOpen] = React.useState(false);
  const [selectedTicket, setSelectedTicket] = React.useState<SupportTicket | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = React.useState(false);

  // Dev controls state
  const [isLoading, setIsLoading] = React.useState(false);

  const handleCreateTicket = (newTicket: SupportTicket) => {
    setTickets((prev) => [newTicket, ...prev]);
  };

  const handleSelectTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setIsDetailsModalOpen(true);
  };

  const handleAddReply = (ticketId: string, replyText: string) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          const updatedMessages = [
            ...t.messages,
            {
              id: `m-${Date.now()}`,
              senderName: "Ashi Jaycob",
              senderRole: "user" as const,
              avatar: "A",
              message: replyText,
              timestamp: "Just now",
            },
          ];
          const updatedTicket: SupportTicket = {
            ...t,
            lastUpdated: "Just now",
            status: t.status === "Resolved" ? "In Progress" : t.status,
            messages: updatedMessages,
          };

          // Also sync active selected ticket
          if (selectedTicket?.id === ticketId) {
            setSelectedTicket(updatedTicket);
          }

          return updatedTicket;
        }
        return t;
      })
    );
  };

  return (
    <AppLayout>
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                <HelpCircle className="w-4.5 h-4.5" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                Help & Support Hub
              </h1>
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                24/7 SLA Priority
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Contact our legal and technical support engineers or manage active support tickets.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <Button
              onClick={() => setIsCreateModalOpen(true)}
              className="rounded-xl px-4 h-9 text-xs font-semibold gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Submit Support Ticket
            </Button>
          </div>
        </div>

        {/* Loading Skeleton vs Content */}
        {isLoading ? (
          <HelpPageSkeleton />
        ) : (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            {/* 1. Direct Support Channels & Contact Cards */}
            <SupportContactCards />

            {/* 2. Interactive Support Ticket System & Filtered Table */}
            <TicketsListTable
              tickets={tickets}
              onOpenCreateModal={() => setIsCreateModalOpen(true)}
              onSelectTicket={handleSelectTicket}
            />

            {/* 3. Interactive FAQ & Knowledge Base Accordion */}
            <FAQSection />
          </div>
        )}
      </div>

      {/* Submit Ticket Modal */}
      <CreateTicketModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmitTicket={handleCreateTicket}
      />

      {/* Ticket Details & Reply Modal */}
      <TicketDetailsModal
        ticket={selectedTicket}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        onAddReply={handleAddReply}
      />

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />
    </AppLayout>
  );
}
