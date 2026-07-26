import { NewContractFormData } from "./types";
import { Mail, Phone, Send, MessageSquare, CheckCircle2 } from "lucide-react";

interface Step5SendNotificationsProps {
  formData: NewContractFormData;
  setFormData: React.Dispatch<React.SetStateAction<NewContractFormData>>;
}

export function Step5SendNotifications({
  formData,
  setFormData,
}: Step5SendNotificationsProps) {
  const toggleChannel = (field: keyof NewContractFormData) => {
    setFormData((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-border/60 pb-2">
        <h3 className="font-bold text-base text-foreground">Step 5: Send & Notification Channels</h3>
        <p className="text-xs text-muted-foreground">Select how the recipient will be notified to review and sign the contract.</p>
      </div>

      {/* Notification Method Selectors */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-foreground">
          Select Notification Channels (Select all that apply):
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Email Option */}
          <div
            onClick={() => toggleChannel("notifyViaEmail")}
            className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
              formData.notifyViaEmail
                ? "border-foreground bg-secondary/80 shadow-2xs"
                : "border-border/60 bg-background/60 hover:border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-background border border-border/60 flex items-center justify-center text-foreground">
                <Mail className="w-4 h-4" />
              </div>
              {formData.notifyViaEmail && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
            </div>
            <div>
              <div className="text-xs font-bold text-foreground">Email Dispatch</div>
              <div className="text-[11px] text-muted-foreground mt-0.5 truncate">
                {formData.partyEmail || "recipient@email.com"}
              </div>
            </div>
          </div>

          {/* WhatsApp Option */}
          <div
            onClick={() => toggleChannel("notifyViaWhatsApp")}
            className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
              formData.notifyViaWhatsApp
                ? "border-foreground bg-secondary/80 shadow-2xs"
                : "border-border/60 bg-background/60 hover:border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-background border border-border/60 flex items-center justify-center text-foreground">
                <Phone className="w-4 h-4" />
              </div>
              {formData.notifyViaWhatsApp && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
            </div>
            <div>
              <div className="text-xs font-bold text-foreground">WhatsApp Notification</div>
              <div className="text-[11px] text-muted-foreground mt-0.5 truncate">
                {formData.partyPhone || "Phone / WhatsApp number"}
              </div>
            </div>
          </div>

          {/* Telegram Option */}
          <div
            onClick={() => toggleChannel("notifyViaTelegram")}
            className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
              formData.notifyViaTelegram
                ? "border-foreground bg-secondary/80 shadow-2xs"
                : "border-border/60 bg-background/60 hover:border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-background border border-border/60 flex items-center justify-center text-foreground">
                <Send className="w-4 h-4" />
              </div>
              {formData.notifyViaTelegram && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
            </div>
            <div>
              <div className="text-xs font-bold text-foreground">Telegram Bot Alert</div>
              <div className="text-[11px] text-muted-foreground mt-0.5 truncate">
                {formData.partyTelegram || "@username / phone"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personalized Note Input */}
      <div className="space-y-1.5 pt-2">
        <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" /> Personalized Invitation Note
        </label>
        <textarea
          rows={3}
          name="customMessage"
          value={formData.customMessage}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, customMessage: e.target.value }))
          }
          placeholder="Hi! Please review and electronically sign our agreement..."
          className="w-full px-3.5 py-2 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
}
