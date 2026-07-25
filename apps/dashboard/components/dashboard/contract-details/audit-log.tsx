import { History, ShieldCheck } from "lucide-react";
import { AuditLogEntry } from "../types";

interface AuditLogProps {
  logs?: AuditLogEntry[];
}

const defaultLogs: AuditLogEntry[] = [
  { id: "a1", action: "Contract Created", user: "Ashi Jaycob", timestamp: "Jul 24, 2026 • 10:15 AM", details: "Document template SOW-2026 generated" },
  { id: "a2", action: "Email Notification Sent", user: "System Automations", timestamp: "Jul 24, 2026 • 10:20 AM", details: "Dispatched to john@acmecorp.com" },
  { id: "a3", action: "Document Viewed", user: "John Doe (IP 192.168.1.1)", timestamp: "Jul 24, 2026 • 11:05 AM", details: "Session duration 4m 12s" },
  { id: "a4", action: "Digital Signature Applied", user: "John Doe", timestamp: "Jul 24, 2026 • 02:45 PM", details: "256-bit RSA Signature Verified" },
  { id: "a5", action: "Contract Fully Executed", user: "System", timestamp: "Jul 24, 2026 • 04:32 PM", details: "PDF copy sent to all parties" },
];

export function AuditLog({ logs = defaultLogs }: AuditLogProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-foreground/80" />
          <h3 className="font-semibold text-base text-foreground">Audit Trail & History</h3>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-secondary text-muted-foreground">
          Immutable Log
        </span>
      </div>

      <div className="space-y-3 relative pl-2">
        <div className="absolute top-2 bottom-2 left-4 w-0.5 bg-border/60 z-0" />

        {logs.map((entry) => (
          <div key={entry.id} className="relative z-10 flex items-start gap-3 text-xs">
            <div className="w-5 h-5 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground shrink-0 mt-0.5">
              <ShieldCheck className="w-3 h-3 text-foreground/70" />
            </div>
            <div className="flex-1 p-3 rounded-xl border border-border/50 bg-background/50 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground">{entry.action}</span>
                <span className="text-[10px] text-muted-foreground">{entry.timestamp}</span>
              </div>
              <div className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
                <span>By {entry.user}</span>
                {entry.details && (
                  <>
                    <span>•</span>
                    <span className="truncate">{entry.details}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
