export type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";
export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";
export type TicketCategory =
  | "Technical Issue"
  | "Billing & Subscription"
  | "E-Sign & Legal"
  | "Feature Request"
  | "Account & Security";

export interface TicketMessage {
  id: string;
  senderName: string;
  senderRole: "user" | "support_agent";
  avatar: string;
  message: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  lastUpdated: string;
  contractRef?: string;
  messages: TicketMessage[];
}

export const MOCK_TICKETS: SupportTicket[] = [
  {
    id: "TCK-9402",
    subject: "OTP code sms delivery delayed for counterparty signers",
    category: "Technical Issue",
    priority: "High",
    status: "In Progress",
    createdAt: "2 hours ago",
    lastUpdated: "35 mins ago",
    contractRef: "Software Dev SLA Agreement (#1)",
    messages: [
      {
        id: "m-1",
        senderName: "Ashi Jaycob",
        senderRole: "user",
        avatar: "A",
        message:
          "Hi team! We sent a signature request to client@acme.corp but their 6-digit SMS verification code took over 5 minutes to arrive. Could you check carrier routing?",
        timestamp: "2 hours ago",
      },
      {
        id: "m-2",
        senderName: "Elena Rostova (Support Specialist)",
        senderRole: "support_agent",
        avatar: "E",
        message:
          "Hello Ashi! Thanks for reporting. We investigated the SMS gateway carrier log for US mobile prefixes and identified a minor delay. We have rerouted SMS traffic to our backup Twilio gateway. Please retry sending the OTP now!",
        timestamp: "35 mins ago",
      },
    ],
  },
  {
    id: "TCK-9118",
    subject: "Inquiry about eIDAS Advanced Electronic Signature compliance",
    category: "E-Sign & Legal",
    priority: "Medium",
    status: "Open",
    createdAt: "5 hours ago",
    lastUpdated: "5 hours ago",
    contractRef: "NDAS Framework 2026",
    messages: [
      {
        id: "m-101",
        senderName: "Ashi Jaycob",
        senderRole: "user",
        avatar: "A",
        message:
          "Could you provide your official certificate of compliance for eIDAS Article 26 requirements for audit verification?",
        timestamp: "5 hours ago",
      },
    ],
  },
  {
    id: "TCK-8804",
    subject: "Request custom PDF branding watermark on finalized agreements",
    category: "Feature Request",
    priority: "Low",
    status: "Resolved",
    createdAt: "2 days ago",
    lastUpdated: "Yesterday",
    messages: [
      {
        id: "m-201",
        senderName: "Ashi Jaycob",
        senderRole: "user",
        avatar: "A",
        message:
          "Is it possible to add our company logo as a subtle background watermark on generated contract PDFs?",
        timestamp: "2 days ago",
      },
      {
        id: "m-202",
        senderName: "Mark Vance (Product Lead)",
        senderRole: "support_agent",
        avatar: "M",
        message:
          "Hi Ashi! Yes, this feature is included in our Custom Watermark Settings under Profile > Document Branding. We have enabled it on your account preview!",
        timestamp: "Yesterday",
      },
    ],
  },
  {
    id: "TCK-8120",
    subject: "Updating company VAT number on monthly billing receipts",
    category: "Billing & Subscription",
    priority: "Medium",
    status: "Closed",
    createdAt: "Jul 20, 2026",
    lastUpdated: "Jul 21, 2026",
    messages: [
      {
        id: "m-301",
        senderName: "Ashi Jaycob",
        senderRole: "user",
        avatar: "A",
        message: "Need to update our tax TIN/VAT on past invoice statement #INV-2026-004.",
        timestamp: "Jul 20, 2026",
      },
      {
        id: "m-302",
        senderName: "Sarah Chen (Billing Support)",
        senderRole: "support_agent",
        avatar: "S",
        message: "Updated invoice #INV-2026-004 generated and sent to ashi@fastcontract.io.",
        timestamp: "Jul 21, 2026",
      },
    ],
  },
];
