"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  ArrowRight,
  CheckCircle2,
  FilePlus,
  AlertCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOCK_NOTIFICATIONS } from "./mock-notifications";
import { ContractNotification } from "./types";

interface NotificationsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationsPopover({
  isOpen,
  onClose,
}: NotificationsPopoverProps) {
  const [notifications, setNotifications] = React.useState<
    ContractNotification[]
  >(MOCK_NOTIFICATIONS.slice(0, 4));

  const popoverRef = React.useRef<HTMLDivElement | null>(null);

  const unreadCount = React.useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  // Close on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "contract_signed":
        return (
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        );
      case "contract_new":
        return <FilePlus className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />;
      case "contract_reminder":
        return <Bell className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />;
      default:
        return (
          <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
        );
    }
  };

  return (
    <>
      {/* Mobile Semi-transparent Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-background/60 backdrop-blur-3xs sm:hidden z-40 animate-in fade-in duration-150"
        onClick={onClose}
      />

      {/* Popover Card - Fixed Centered on Mobile (<640px / 380px), Absolute Dropdown on Desktop */}
      <div
        ref={popoverRef}
        className="fixed inset-x-3 top-16 sm:absolute sm:top-12 sm:right-0 sm:left-auto sm:inset-x-auto w-[calc(100vw-1.5rem)] sm:w-96 max-w-sm sm:max-w-none mx-auto sm:mx-0 rounded-2xl border border-border bg-card shadow-2xl z-50 overflow-hidden animate-in zoom-in-95 duration-150 space-y-0"
      >
        {/* Popover Header */}
        <div className="p-3.5 border-b border-border bg-muted/40 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-bold text-foreground truncate">
            <Bell className="w-4 h-4 text-primary shrink-0" />
            <span className="truncate">Quick Activity Notifications</span>
            {unreadCount > 0 && (
              <span className="inline-flex items-center text-[10px] px-2 py-0.2 rounded-full font-extrabold bg-primary text-primary-foreground shrink-0 whitespace-nowrap">
                {unreadCount} new
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3 h-3" /> Mark read
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground p-0.5 rounded-md cursor-pointer sm:hidden"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Popover Notification List */}
        <div className="divide-y divide-border/60 max-h-72 sm:max-h-80 overflow-y-auto">
          {notifications.map((item) => (
            <Link
              key={item.id}
              href={item.targetUrl}
              onClick={onClose}
              className={`p-3 flex items-start gap-3 hover:bg-secondary/60 transition-colors text-xs cursor-pointer ${
                !item.read ? "bg-secondary/30" : ""
              }`}
            >
              {getIcon(item.type)}
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-foreground truncate text-xs">
                    {item.title}
                  </span>
                  <span className="text-[10px] text-muted-foreground shrink-0">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                  {item.message}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Popover Footer Link to Full Page */}
        <div className="p-2.5 border-t border-border bg-muted/30 text-center">
          <Link href="/notifications" onClick={onClose}>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs font-semibold gap-1.5 h-8 text-foreground hover:text-primary cursor-pointer justify-center"
            >
              View All Notifications <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
