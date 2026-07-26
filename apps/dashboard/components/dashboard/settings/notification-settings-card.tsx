"use client";

import * as React from "react";
import { Bell, Mail, MessageSquare, Send, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface NotificationSettingsData {
  emailNotify: boolean;
  emailSignatureAlerts: boolean;
  smsNotify: boolean;
  smsPhone: string;
  telegramNotify: boolean;
  telegramHandle: string;
  reminderFrequency: "immediate" | "daily_summary" | "24h_before";
}

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettingsData = {
  emailNotify: true,
  emailSignatureAlerts: true,
  smsNotify: false,
  smsPhone: "+1 (555) 019-2831",
  telegramNotify: true,
  telegramHandle: "@ashi_jaycob",
  reminderFrequency: "24h_before",
};

export function NotificationSettingsCard() {
  const [settings, setSettings] = React.useState<NotificationSettingsData>(
    DEFAULT_NOTIFICATION_SETTINGS
  );
  const [isSaved, setIsSaved] = React.useState(false);

  const handleToggle = (key: keyof NotificationSettingsData) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Notification Preferences</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Choose how and when you receive automated e-contract alerts and signing notifications.
            </p>
          </div>
        </div>

        {isSaved && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4" /> Settings Saved!
          </div>
        )}
      </div>

      {/* Toggles Container */}
      <div className="space-y-5">
        {/* Email Channel */}
        <div className="p-4 rounded-2xl border border-border/60 bg-secondary/30 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-background border flex items-center justify-center text-muted-foreground shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">Email Notifications</div>
                <div className="text-xs text-muted-foreground">
                  Receive audit logs, PDF contract attachments, and completion receipts via email.
                </div>
              </div>
            </div>
            <button
              onClick={() => handleToggle("emailNotify")}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                settings.emailNotify ? "bg-primary justify-end" : "bg-muted justify-start"
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          {settings.emailNotify && (
            <div className="pl-11 pt-2 border-t border-border/40 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Instant signature execution alerts</span>
              <input
                type="checkbox"
                checked={settings.emailSignatureAlerts}
                onChange={() => handleToggle("emailSignatureAlerts")}
                className="w-4 h-4 rounded accent-primary cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* SMS Channel */}
        <div className="p-4 rounded-2xl border border-border/60 bg-secondary/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-background border flex items-center justify-center text-muted-foreground shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">SMS Verification & Alerts</div>
                <div className="text-xs text-muted-foreground">
                  Receive urgent signing requests and 2FA OTP codes via text message.
                </div>
              </div>
            </div>
            <button
              onClick={() => handleToggle("smsNotify")}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                settings.smsNotify ? "bg-primary justify-end" : "bg-muted justify-start"
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          {settings.smsNotify && (
            <div className="pl-11 pt-2 border-t border-border/40 flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <label className="text-xs font-medium text-muted-foreground shrink-0">
                Mobile Number:
              </label>
              <input
                type="text"
                value={settings.smsPhone}
                onChange={(e) => setSettings({ ...settings, smsPhone: e.target.value })}
                className="px-3 py-1.5 text-xs rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 flex-1 w-full"
              />
            </div>
          )}
        </div>

        {/* Telegram Channel */}
        <div className="p-4 rounded-2xl border border-border/60 bg-secondary/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-background border flex items-center justify-center text-muted-foreground shrink-0">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">Telegram Bot Integration</div>
                <div className="text-xs text-muted-foreground">
                  Receive instant contract status updates directly inside your Telegram app.
                </div>
              </div>
            </div>
            <button
              onClick={() => handleToggle("telegramNotify")}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                settings.telegramNotify ? "bg-primary justify-end" : "bg-muted justify-start"
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          {settings.telegramNotify && (
            <div className="pl-11 pt-2 border-t border-border/40 flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <label className="text-xs font-medium text-muted-foreground shrink-0">
                Telegram Handle:
              </label>
              <input
                type="text"
                value={settings.telegramHandle}
                onChange={(e) => setSettings({ ...settings, telegramHandle: e.target.value })}
                placeholder="@username"
                className="px-3 py-1.5 text-xs rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 flex-1 w-full"
              />
            </div>
          )}
        </div>

        {/* Deadline Reminder Frequency */}
        <div className="p-4 rounded-2xl border border-border/60 bg-secondary/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-background border flex items-center justify-center text-muted-foreground shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">Deadline Reminder Frequency</div>
              <div className="text-xs text-muted-foreground">
                How often to remind counterparties about unsigned contracts.
              </div>
            </div>
          </div>
          <select
            value={settings.reminderFrequency}
            onChange={(e) =>
              setSettings({
                ...settings,
                reminderFrequency: e.target.value as NotificationSettingsData["reminderFrequency"],
              })
            }
            className="px-3 py-2 text-xs font-semibold rounded-xl bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer shrink-0"
          >
            <option value="immediate">Immediately on Deadline</option>
            <option value="24h_before">24 Hours Before Expiration</option>
            <option value="daily_summary">Daily Digest Summary</option>
          </select>
        </div>
      </div>

      {/* Save Action */}
      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} className="rounded-xl px-5 h-9 text-xs font-semibold shadow-xs">
          Save Notification Preferences
        </Button>
      </div>
    </div>
  );
}
