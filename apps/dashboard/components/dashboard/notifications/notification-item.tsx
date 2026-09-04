import Link from "next/link";
import {
  CheckCircle2,
  FilePlus,
  Bell,
  AlertCircle,
  Check,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContractNotification } from "./types";

interface NotificationItemProps {
  notification: ContractNotification;
  onToggleRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationItem({
  notification,
  onToggleRead,
  onDelete,
}: NotificationItemProps) {
  const getIcon = () => {
    switch (notification.type) {
      case "contract_signed":
        return {
          icon: CheckCircle2,
          colorClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
          badgeLabel: "Signed",
        };
      case "contract_new":
        return {
          icon: FilePlus,
          colorClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
          badgeLabel: "New Contract",
        };
      case "contract_reminder":
        return {
          icon: Bell,
          colorClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          badgeLabel: "Reminder",
        };
      case "contract_cancelled":
        return {
          icon: AlertCircle,
          colorClass: "bg-destructive/10 text-destructive border-destructive/20",
          badgeLabel: "Canceled",
        };
    }
  };

  const { icon: Icon, colorClass, badgeLabel } = getIcon();

  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 bg-card shadow-2xs space-y-3 ${
        !notification.read
          ? "border-primary/40 bg-secondary/30 ring-2 ring-primary/10"
          : "border-border/60 hover:border-border"
      }`}
    >
      {/* Card Header: Icon, Title, Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center shrink-0 border shadow-2xs ${colorClass}`}
          >
            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {!notification.read && (
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
              )}
              <h3 className="font-bold text-sm text-foreground truncate">
                {notification.title}
              </h3>
            </div>
            <div className="text-[11px] text-muted-foreground/80 flex items-center gap-1.5 pt-0.5 truncate">
              <span className="font-medium text-foreground truncate">{notification.contractName}</span>
              <span>•</span>
              <span className="shrink-0">{notification.timestamp}</span>
            </div>
          </div>
        </div>

        <span
          className={`inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shrink-0 whitespace-nowrap ${colorClass}`}
        >
          {badgeLabel}
        </span>
      </div>

      {/* Card Body Message */}
      <p className="text-xs text-muted-foreground leading-relaxed pl-0 sm:pl-12">
        {notification.message}
      </p>

      {/* Card Footer Toolbar: Action Link & Controls */}
      <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2 pl-0 sm:pl-12">
        <Link href={notification.targetUrl} className="flex-1 sm:flex-initial">
          <Button
            size="sm"
            variant="outline"
            className="w-full sm:w-auto rounded-xl text-xs gap-1.5 h-8 px-3.5 font-semibold cursor-pointer justify-center"
          >
            View Contract <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>

        <div className="flex items-center gap-1 shrink-0">
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => onToggleRead(notification.id)}
            title={notification.read ? "Mark as unread" : "Mark as read"}
            className={`rounded-lg cursor-pointer ${
              notification.read ? "text-muted-foreground" : "text-primary hover:text-primary"
            }`}
          >
            <Check className="w-4 h-4" />
          </Button>

          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => onDelete(notification.id)}
            title="Delete notification"
            className="rounded-lg text-muted-foreground hover:text-destructive cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
