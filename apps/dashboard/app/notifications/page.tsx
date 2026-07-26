"use client";

import * as React from "react";
import { CheckCheck, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  MOCK_NOTIFICATIONS,
  ContractNotification,
  NotificationItem,
  EmptyNotificationsState,
  DevControls,
  NotificationsPageSkeleton,
} from "@/components/dashboard";

export default function NotificationsPage() {
  const [notifications, setNotifications] = React.useState<ContractNotification[]>(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = React.useState<"all" | "unread" | "signed" | "reminder">("all");

  // Dev Controls States
  const [isLoading, setIsLoading] = React.useState(false);
  const [isEmpty, setIsEmpty] = React.useState(false);

  const unreadCount = React.useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  // Filtered notifications list
  const filteredNotifications = React.useMemo(() => {
    if (isEmpty) return [];

    return notifications.filter((n) => {
      if (filter === "unread") return !n.read;
      if (filter === "signed") return n.type === "contract_signed";
      if (filter === "reminder") return n.type === "contract_reminder";
      return true;
    });
  }, [notifications, filter, isEmpty]);

  return (
    <AppLayout>
      <div className="max-w-5xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {/* Header Banner - Responsive Mobile Stack */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                Contract Notifications Center
              </h1>
              {unreadCount > 0 && (
                <span className="text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground shadow-2xs">
                  {unreadCount} Unread
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Centralized activity hub for signature events, new contracts, and deadline reminders.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllRead}
                className="rounded-xl text-xs gap-1 px-3 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5 text-emerald-500" /> Mark All as Read
              </Button>
            )}

            {notifications.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="rounded-xl text-xs text-muted-foreground hover:text-destructive gap-1 px-2.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear All
              </Button>
            )}
          </div>
        </div>

        {/* Horizontal Scrollable Filter Navigation Bar */}
        {notifications.length > 0 && !isEmpty && (
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/60 border border-border/60 text-xs font-semibold overflow-x-auto scrollbar-none">
            {[
              { id: "all", label: "All Activity", count: notifications.length },
              { id: "unread", label: "Unread", count: unreadCount },
              {
                id: "signed",
                label: "Signatures",
                count: notifications.filter((n) => n.type === "contract_signed").length,
              },
              {
                id: "reminder",
                label: "Reminders",
                count: notifications.filter((n) => n.type === "contract_reminder").length,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as "all" | "unread" | "signed" | "reminder")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-secondary text-muted-foreground font-mono">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {isLoading ? (
          <NotificationsPageSkeleton />
        ) : filteredNotifications.length === 0 ? (
          <EmptyNotificationsState
            onReset={() => {
              setNotifications(MOCK_NOTIFICATIONS);
              setIsEmpty(false);
            }}
          />
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onToggleRead={handleToggleRead}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Dev Control Panel for Testing States */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isEmpty}
        setIsEmpty={setIsEmpty}
      />
    </AppLayout>
  );
}
