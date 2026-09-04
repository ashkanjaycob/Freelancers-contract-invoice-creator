import { ContractStatus } from "./types";

interface StatusBadgeProps {
  status: ContractStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  switch (status) {
    case "Signed":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 dark:text-emerald-300 border border-emerald-500/20 whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Signed
        </span>
      );
    case "Awaiting Signature":
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 border border-amber-500/20 whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> {status}
        </span>
      );
    case "Sent":
    case "Under Review":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 border border-blue-500/20 whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {status}
        </span>
      );
    case "Draft":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary text-foreground/80 border border-border whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />{" "}
          Draft
        </span>
      );
    case "Canceled":
    case "Expired":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-700 border border-rose-500/20 whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> {status}
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-muted text-muted-foreground border border-border whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />{" "}
          {status}
        </span>
      );
  }
}
