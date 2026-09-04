"use client";

import * as React from "react";
import { Receipt, Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvoiceItem } from "./types";

const MOCK_INVOICES: InvoiceItem[] = [
  {
    id: "inv_1",
    invoiceNumber: "INV-2026-001",
    date: "Jul 01, 2026",
    amount: "$0.00",
    status: "free_beta",
    planName: "Free Access Beta",
    downloadUrl: "#",
  },
  {
    id: "inv_2",
    invoiceNumber: "INV-2026-002",
    date: "Jun 01, 2026",
    amount: "$0.00",
    status: "free_beta",
    planName: "Free Access Beta",
    downloadUrl: "#",
  },
  {
    id: "inv_3",
    invoiceNumber: "INV-2026-003",
    date: "May 01, 2026",
    amount: "$0.00",
    status: "free_beta",
    planName: "Free Access Beta",
    downloadUrl: "#",
  },
];

export function PaymentHistoryTable() {
  const [downloadingId, setDownloadingId] = React.useState<string | null>(null);

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => setDownloadingId(null), 1200);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-4">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <Receipt className="w-4 h-4 text-foreground/80" /> Payment History &
            Invoices
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Download past statements and billing receipts for tax accounting.
          </p>
        </div>
      </div>

      {/* Table for Desktop, Cards for Mobile */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-foreground">
          <thead>
            <tr className="border-b border-border/60 text-muted-foreground font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3 px-3">Invoice #</th>
              <th className="py-3 px-3">Billing Date</th>
              <th className="py-3 px-3">Plan</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Download Statement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {MOCK_INVOICES.map((inv) => (
              <tr
                key={inv.id}
                className="hover:bg-secondary/40 transition-colors"
              >
                <td className="py-3 px-3 font-mono font-bold">
                  {inv.invoiceNumber}
                </td>
                <td className="py-3 px-3 text-muted-foreground">{inv.date}</td>
                <td className="py-3 px-3 font-medium">{inv.planName}</td>
                <td className="py-3 px-3 font-bold text-foreground">
                  {inv.amount}
                </td>
                <td className="py-3 px-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 whitespace-nowrap shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> Paid (Beta)
                  </span>
                </td>
                <td className="py-3 px-3 text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownload(inv.id)}
                    disabled={downloadingId === inv.id}
                    className="rounded-xl text-xs h-8 px-3 font-medium gap-1.5 cursor-pointer"
                  >
                    <Download
                      className={`w-3.5 h-3.5 ${downloadingId === inv.id ? "animate-bounce" : ""}`}
                    />
                    {downloadingId === inv.id
                      ? "Downloading..."
                      : "PDF Statement"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
