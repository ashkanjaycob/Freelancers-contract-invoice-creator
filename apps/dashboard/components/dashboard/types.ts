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

// ── Templates ──

export type TemplateCategory =
  | "Services & Dev"
  | "NDA & Confidentiality"
  | "HR & Employment"
  | "Sales & Commercial"
  | "Real Estate & Lease"
  | "Partnerships";

export interface TemplateItem {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  tags: string[];
  clauses: string[];
  mergeFields: string[];
  estimatedMinutes: number;
  usageCount: number;
  createdAt: string;
  isFeatured?: boolean;
}

// ── Clients & Signers ──

export type ClientVerification = "OTP Verified" | "KYC Complete" | "Pending" | "Not Started";
export type ClientStatus = "Active" | "Pending Signatures" | "Verified" | "Archived";

export interface ClientItem {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  role: "Client" | "Signer" | "Reviewer" | "Partner";
  avatarInitials: string;
  verification: ClientVerification;
  status: ClientStatus;
  contractCount: number;
  totalValue: string;
  lastActivity: string;
  joinedDate: string;
}

// ── Analytics ──

export interface MonthlyVolume {
  month: string;
  drafted: number;
  sent: number;
  signed: number;
}

export interface FunnelStep {
  label: string;
  value: number;
  percentage: number;
}

export interface TemplatePerfItem {
  templateName: string;
  category: TemplateCategory;
  avgHours: number;
  totalSigned: number;
}

export interface AnalyticsData {
  completionRate: number;
  completionDelta: number;
  medianTurnaroundHours: number;
  activePipelineValue: string;
  signatureVelocity: number;
  monthlyVolume: MonthlyVolume[];
  signingFunnel: FunnelStep[];
  templatePerformance: TemplatePerfItem[];
}
