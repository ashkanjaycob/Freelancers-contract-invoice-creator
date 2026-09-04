"use client";

import * as React from "react";
import { X, Send, FileText, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupportTicket, TicketMessage } from "./types";

interface TicketDetailsModalProps {
  ticket: SupportTicket | null;
  isOpen: boolean;
  onClose: () => void;
  onAddReply: (ticketId: string, replyText: string) => void;
}

export function TicketDetailsModal({
  ticket,
  isOpen,
  onClose,
  onAddReply,
}: TicketDetailsModalProps) {
  const [replyText, setReplyText] = React.useState("");

  if (!isOpen || !ticket) return null;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onAddReply(ticket.id, replyText.trim());
    setReplyText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl max-h-[85vh] p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xl space-y-5 z-10 animate-in zoom-in-95 duration-200 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-4 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                {ticket.id}
              </span>
              <span className="inline-flex items-center text-[11px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 whitespace-nowrap shrink-0">
                {ticket.category}
              </span>
              <span
                className={`inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase whitespace-nowrap shrink-0 ${
                  ticket.status === "Open"
                    ? "bg-amber-500/10 dark:text-amber-300 border border-amber-500/20"
                    : ticket.status === "In Progress"
                      ? "bg-blue-500/10 text-blue-700 border border-blue-500/20"
                      : ticket.status === "Resolved"
                        ? "bg-emerald-500/10 dark:text-emerald-300 border border-emerald-500/20"
                        : "bg-muted text-muted-foreground"
                }`}
              >
                {ticket.status}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-foreground truncate">
              {ticket.subject}
            </h2>
            {ticket.contractRef && (
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                <span>Ref: {ticket.contractRef}</span>
              </p>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-xl text-muted-foreground hover:text-foreground shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Conversation Message Log */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-none">
          {ticket.messages.map((msg: TicketMessage) => {
            const isUser = msg.senderRole === "user";
            return (
              <div
                key={msg.id}
                className={`p-4 rounded-2xl border ${
                  isUser
                    ? "bg-secondary/40 border-border/60"
                    : "bg-primary/5 border-primary/20"
                } space-y-2`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full font-bold flex items-center justify-center text-xs shadow-2xs ${
                        isUser
                          ? "bg-foreground text-background"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {msg.avatar}
                    </div>
                    <div>
                      <span className="font-bold text-xs text-foreground flex items-center gap-1">
                        {msg.senderName}
                        {!isUser && (
                          <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                        )}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {msg.timestamp}
                  </span>
                </div>
                <p className="text-xs text-foreground leading-relaxed pl-9">
                  {msg.message}
                </p>
              </div>
            );
          })}
        </div>

        {/* Message Reply Form */}
        <form
          onSubmit={handleSendReply}
          className="space-y-2 pt-2 border-t border-border/60 shrink-0"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply to support team..."
              className="flex-1 px-4 py-2 text-xs rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Button
              type="submit"
              disabled={!replyText.trim()}
              className="rounded-xl text-xs px-4 h-9 font-semibold gap-1.5 shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Reply
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
