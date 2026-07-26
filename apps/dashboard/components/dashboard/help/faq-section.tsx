"use client";

import * as React from "react";
import { HelpCircle, ChevronDown, Search } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Legal" | "E-Signatures" | "Billing" | "Security";
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Are electronically signed contracts legally binding under eIDAS and ESIGN Act?",
    answer:
      "Yes! Fast E-Contract complies with EU eIDAS Regulation (EU No 910/2014) and US ESIGN Act / UETA. Every signed contract generates an immutable, tamper-evident PKI 256-bit RSA audit trail recording IP addresses, timestamp, signer email, and OTP verification codes.",
    category: "Legal",
  },
  {
    id: "faq-2",
    question: "How do signers execute agreements without creating an account?",
    answer:
      "Signers receive a secure, encrypted tokenized URL via email or SMS. They review the full agreement text, scroll to bottom to unlock signing, choose draw/type/upload signature, and verify identity via a 6-digit OTP code.",
    category: "E-Signatures",
  },
  {
    id: "faq-3",
    question: "What happens if a contract expires or gets canceled?",
    answer:
      "If a contract reaches its expiration date or is manually canceled by an admin, all pending signers are notified immediately. Canceled agreements remain viewable in audit history marked with a Canceled status badge.",
    category: "Security",
  },
  {
    id: "faq-4",
    question: "Is there a limit on contract creation or active signers during the Free Beta period?",
    answer:
      "No! During our current Free Access Beta, all workspaces enjoy unlimited contract creation, unlimited party signers, and full access to priority support features.",
    category: "Billing",
  },
  {
    id: "faq-5",
    question: "How do I configure SMS or Telegram notification integration?",
    answer:
      "Navigate to Account Settings (/settings) > Notification Preferences. Enter your verified mobile number or Telegram handle (@username) and toggle SMS/Telegram alerts to ON.",
    category: "Security",
  },
];

export function FAQSection() {
  const [openFaqId, setOpenFaqId] = React.useState<string | null>("faq-1");
  const [searchQuery, setSearchQuery] = React.useState("");

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const filteredFaqs = React.useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div id="faq" className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Frequently Asked Questions</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Quick answers to common questions about legal validity, signature execution, and billing.
            </p>
          </div>
        </div>

        {/* Quick Filter Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs..."
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Accordion Cards */}
      <div className="space-y-3">
        {filteredFaqs.map((item) => {
          const isOpen = openFaqId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-border/60 bg-secondary/20 overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggleFaq(item.id)}
                className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-secondary/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 shrink-0">
                    {item.category}
                  </span>
                  <span className="font-semibold text-xs sm:text-sm text-foreground truncate">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-foreground" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs text-muted-foreground leading-relaxed border-t border-border/40 bg-card/60 animate-in fade-in duration-200">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
