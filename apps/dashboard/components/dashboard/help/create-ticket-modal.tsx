"use client";

import * as React from "react";
import { LifeBuoy, X, Send, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TicketCategory, TicketPriority, SupportTicket } from "./types";

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitTicket: (ticket: SupportTicket) => void;
}

export function CreateTicketModal({
  isOpen,
  onClose,
  onSubmitTicket,
}: CreateTicketModalProps) {
  const [subject, setSubject] = React.useState("");
  const [category, setCategory] = React.useState<TicketCategory>("Technical Issue");
  const [priority, setPriority] = React.useState<TicketPriority>("Medium");
  const [contractRef, setContractRef] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<{ subject?: string; message?: string }>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { subject?: string; message?: string } = {};

    if (!subject.trim()) newErrors.subject = "Subject title is required";
    if (!message.trim()) newErrors.message = "Please detail your issue or request";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newTicket: SupportTicket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: subject.trim(),
      category,
      priority,
      status: "Open",
      createdAt: "Just now",
      lastUpdated: "Just now",
      contractRef: contractRef.trim() || undefined,
      messages: [
        {
          id: `m-${Date.now()}`,
          senderName: "Ashi Jaycob",
          senderRole: "user",
          avatar: "A",
          message: message.trim(),
          timestamp: "Just now",
        },
      ],
    };

    onSubmitTicket(newTicket);
    setSubject("");
    setMessage("");
    setContractRef("");
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xl space-y-6 z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 shadow-2xs">
              <LifeBuoy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Submit New Support Ticket</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Our support team will review and reply within 15 minutes.
              </p>
            </div>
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Subject */}
          <div className="space-y-1.5">
            <label className="font-bold text-foreground">Ticket Subject *</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setErrors({ ...errors, subject: undefined });
              }}
              placeholder="e.g., SMS verification code delay for party signer"
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {errors.subject && (
              <p className="text-[11px] font-semibold text-destructive">{errors.subject}</p>
            )}
          </div>

          {/* Category & Priority Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-foreground">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TicketCategory)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option value="Technical Issue">Technical Issue</option>
                <option value="Billing & Subscription">Billing & Subscription</option>
                <option value="E-Sign & Legal">E-Sign & Legal</option>
                <option value="Feature Request">Feature Request</option>
                <option value="Account & Security">Account & Security</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-foreground">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TicketPriority)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
                <option value="Urgent">Urgent / Blocking</option>
              </select>
            </div>
          </div>

          {/* Contract Reference (Optional) */}
          <div className="space-y-1.5">
            <label className="font-bold text-foreground flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-muted-foreground" /> Related Contract (Optional)
            </label>
            <input
              type="text"
              value={contractRef}
              onChange={(e) => setContractRef(e.target.value)}
              placeholder="e.g., Software Development Agreement (#1)"
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label className="font-bold text-foreground">Detailed Message / Description *</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setErrors({ ...errors, message: undefined });
              }}
              placeholder="Please describe what happened or what you need assistance with..."
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed"
            />
            {errors.message && (
              <p className="text-[11px] font-semibold text-destructive">{errors.message}</p>
            )}
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl text-xs px-4 h-9"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-xl text-xs px-5 h-9 font-semibold gap-1.5 shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Submit Support Ticket
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
