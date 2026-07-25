export type ContractStatus =
  | "Signed"
  | "Awaiting Signature"
  | "Sent"
  | "Draft"
  | "Canceled"
  | "Pending"
  | "Under Review"
  | "Expired";

export interface TimelineStep {
  id: string;
  title: string;
  description: string;
  timestamp?: string;
  status: "completed" | "current" | "upcoming";
}

export interface Signer {
  id: string;
  name: string;
  email: string;
  role: "Sender" | "Signer" | "Reviewer";
  signed: boolean;
  signedAt?: string;
  avatarInitials: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details?: string;
}

export interface Contract {
  id: string;
  name: string;
  parties: string;
  amount: string;
  status: ContractStatus;
  date: string;
  updatedAt?: string;
  content?: string;
  timeline?: TimelineStep[];
  signers?: Signer[];
  auditLogs?: AuditLogEntry[];
}

export interface StatItem {
  id: string;
  title: string;
  value: string;
  subtext: string;
  iconType: "file" | "clock" | "check" | "trending";
  badgeText?: string;
  variant?: "default" | "warning" | "success";
}
