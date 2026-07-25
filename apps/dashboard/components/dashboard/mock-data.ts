import { Contract, StatItem } from "./types";

export const MOCK_CONTRACTS: Contract[] = [
  {
    id: "1",
    name: "Web Development Master Agreement",
    parties: "Acme Corp & TechStudio",
    amount: "$5,400.00",
    status: "Signed",
    date: "Jul 24, 2026",
    updatedAt: "Jul 24, 2026 at 4:32 PM",
    content: `MASTER SERVICES AGREEMENT

This Master Services Agreement ("Agreement") is entered into as of July 24, 2026, by and between Acme Corp ("Client") and TechStudio Solutions ("Provider").

1. SCOPE OF SERVICES
Provider shall design, build, and deploy the customized frontend dashboard and contract workflow system as described in Statement of Work (SOW-2026-04).

2. FEES AND PAYMENT
Client agrees to pay Provider a total sum of $5,400.00 USD according to the following schedule:
- 50% initial deposit ($2,700.00 USD) upon execution of this Agreement.
- 50% final balance ($2,700.00 USD) upon final sign-off and production release.

3. INTELLECTUAL PROPERTY
Upon receipt of full payment, all custom code, assets, and deliverables developed specifically for Client shall belong exclusively to Client.

4. CONFIDENTIALITY
Both parties agree to protect and maintain confidential any non-public information disclosed during the execution of this contract.

5. SIGNATURES
IN WITNESS WHEREOF, the parties hereto have executed this Electronic Master Services Agreement on the dates indicated below.`,
    timeline: [
      { id: "1", title: "Create", description: "Contract drafted by Ashi Jaycob", timestamp: "Jul 24, 2026 • 10:15 AM", status: "completed" },
      { id: "2", title: "Send", description: "Sent to client (john@acmecorp.com)", timestamp: "Jul 24, 2026 • 10:20 AM", status: "completed" },
      { id: "3", title: "Viewed", description: "Opened and viewed by John Doe", timestamp: "Jul 24, 2026 • 11:05 AM", status: "completed" },
      { id: "4", title: "Signed", description: "Digitally signed by John Doe", timestamp: "Jul 24, 2026 • 02:45 PM", status: "completed" },
      { id: "5", title: "Complete", description: "Finalized & audit hash locked", timestamp: "Jul 24, 2026 • 04:32 PM", status: "completed" },
    ],
    signers: [
      { id: "s1", name: "Ashi Jaycob", email: "ashi@fastcontract.io", role: "Sender", signed: true, signedAt: "Jul 24, 2026 • 10:18 AM", avatarInitials: "AJ" },
      { id: "s2", name: "John Doe", email: "john@acmecorp.com", role: "Signer", signed: true, signedAt: "Jul 24, 2026 • 02:45 PM", avatarInitials: "JD" },
    ],
    auditLogs: [
      { id: "a1", action: "Contract Created", user: "Ashi Jaycob", timestamp: "Jul 24, 2026 • 10:15 AM", details: "Document template SOW-2026 generated" },
      { id: "a2", action: "Email Notification Sent", user: "System Automations", timestamp: "Jul 24, 2026 • 10:20 AM", details: "Dispatched to john@acmecorp.com" },
      { id: "a3", action: "Document Viewed", user: "John Doe (IP 192.168.1.1)", timestamp: "Jul 24, 2026 • 11:05 AM", details: "Session duration 4m 12s" },
      { id: "a4", action: "Digital Signature Applied", user: "John Doe", timestamp: "Jul 24, 2026 • 02:45 PM", details: "256-bit RSA Signature Verified" },
      { id: "a5", action: "Contract Fully Executed", user: "System", timestamp: "Jul 24, 2026 • 04:32 PM", details: "PDF copy sent to all parties" },
    ],
  },
  {
    id: "2",
    name: "UI/UX Design Monthly Retainer",
    parties: "Nexus Labs & Ashi",
    amount: "$3,200.00",
    status: "Awaiting Signature",
    date: "Jul 23, 2026",
    updatedAt: "Jul 23, 2026 at 2:10 PM",
    content: `DESIGN SERVICES RETAINER AGREEMENT

This Retainer Agreement is made between Nexus Labs ("Client") and Ashi Jaycob ("Designer").

1. SERVICES PROVIDED
Designer agrees to allocate 40 hours per month for product design, wireframing, component library maintenance, and user interface consultations.

2. COMPENSATION
Client agrees to pay $3,200.00 USD on the 1st day of each month.

3. TERM AND TERMINATION
Either party may terminate this agreement with a 14-day written notice.`,
    timeline: [
      { id: "1", title: "Create", description: "Contract created by Ashi Jaycob", timestamp: "Jul 23, 2026 • 09:00 AM", status: "completed" },
      { id: "2", title: "Send", description: "Dispatched to nexus@labs.io", timestamp: "Jul 23, 2026 • 09:30 AM", status: "completed" },
      { id: "3", title: "Viewed", description: "Opened by Sarah Connor", timestamp: "Jul 23, 2026 • 02:10 PM", status: "completed" },
      { id: "4", title: "Signed", description: "Awaiting recipient signature", status: "current" },
      { id: "5", title: "Complete", description: "Pending signatures", status: "upcoming" },
    ],
    signers: [
      { id: "s1", name: "Ashi Jaycob", email: "ashi@fastcontract.io", role: "Sender", signed: true, signedAt: "Jul 23, 2026 • 09:05 AM", avatarInitials: "AJ" },
      { id: "s2", name: "Sarah Connor", email: "sarah@nexuslabs.io", role: "Signer", signed: false, avatarInitials: "SC" },
    ],
    auditLogs: [
      { id: "a1", action: "Contract Drafted", user: "Ashi Jaycob", timestamp: "Jul 23, 2026 • 09:00 AM" },
      { id: "a2", action: "Signature Request Dispatched", user: "System", timestamp: "Jul 23, 2026 • 09:30 AM" },
      { id: "a3", action: "Document Opened", user: "Sarah Connor", timestamp: "Jul 23, 2026 • 02:10 PM" },
    ],
  },
  {
    id: "3",
    name: "Enterprise Cloud Hosting Terms",
    parties: "CloudScale Inc. & DevCo",
    amount: "$12,000.00",
    status: "Sent",
    date: "Jul 22, 2026",
    updatedAt: "Jul 22, 2026 at 11:45 AM",
    content: `ENTERPRISE CLOUD INFRASTRUCTURE TERMS

1. SERVICE LEVEL AGREEMENT (SLA)
CloudScale Inc. guarantees 99.99% uptime for high-availability clusters.

2. DEDICATED BANDWIDTH
Includes 10TB monthly bandwidth with automatic failover protection.`,
    timeline: [
      { id: "1", title: "Create", description: "Drafted by CloudScale Legal", timestamp: "Jul 22, 2026 • 11:00 AM", status: "completed" },
      { id: "2", title: "Send", description: "Sent to devco@company.com", timestamp: "Jul 22, 2026 • 11:45 AM", status: "completed" },
      { id: "3", title: "Viewed", description: "Awaiting recipient view", status: "current" },
      { id: "4", title: "Signed", description: "Pending signatures", status: "upcoming" },
      { id: "5", title: "Complete", description: "Pending execution", status: "upcoming" },
    ],
    signers: [
      { id: "s1", name: "CloudScale Operations", email: "ops@cloudscale.io", role: "Sender", signed: true, signedAt: "Jul 22, 2026 • 11:05 AM", avatarInitials: "CS" },
      { id: "s2", name: "Michael Scott", email: "michael@devco.com", role: "Signer", signed: false, avatarInitials: "MS" },
    ],
    auditLogs: [
      { id: "a1", action: "Contract Created", user: "Ops Team", timestamp: "Jul 22, 2026 • 11:00 AM" },
      { id: "a2", action: "Sent via Email", user: "System", timestamp: "Jul 22, 2026 • 11:45 AM" },
    ],
  },
  {
    id: "4",
    name: "SEO & Content Marketing Proposal",
    parties: "Growthify & Client X",
    amount: "$1,850.00",
    status: "Draft",
    date: "Jul 21, 2026",
    updatedAt: "Jul 21, 2026 at 3:20 PM",
    content: `SEO & CONTENT STRATEGY PROPOSAL

Draft document under review prior to sending to recipient.`,
    timeline: [
      { id: "1", title: "Create", description: "Draft created", timestamp: "Jul 21, 2026 • 03:20 PM", status: "current" },
      { id: "2", title: "Send", description: "Not yet sent", status: "upcoming" },
      { id: "3", title: "Viewed", description: "Not yet viewed", status: "upcoming" },
      { id: "4", title: "Signed", description: "Pending", status: "upcoming" },
      { id: "5", title: "Complete", description: "Pending", status: "upcoming" },
    ],
    signers: [
      { id: "s1", name: "Ashi Jaycob", email: "ashi@fastcontract.io", role: "Sender", signed: false, avatarInitials: "AJ" },
    ],
    auditLogs: [
      { id: "a1", action: "Draft Created", user: "Ashi Jaycob", timestamp: "Jul 21, 2026 • 03:20 PM" },
    ],
  },
  {
    id: "6",
    name: "Mobile App Development SOW",
    parties: "Vanguard Tech & Client Y",
    amount: "$18,500.00",
    status: "Canceled",
    date: "Jul 18, 2026",
    updatedAt: "Jul 19, 2026 at 10:15 AM",
    content: `MOBILE APP DEVELOPMENT STATEMENT OF WORK

[Contract Status: Canceled by sender on Jul 19, 2026]`,
    timeline: [
      { id: "1", title: "Create", description: "Contract drafted", timestamp: "Jul 18, 2026 • 09:00 AM", status: "completed" },
      { id: "2", title: "Send", description: "Dispatched", timestamp: "Jul 18, 2026 • 09:30 AM", status: "completed" },
      { id: "3", title: "Viewed", description: "Viewed", timestamp: "Jul 18, 2026 • 02:00 PM", status: "completed" },
      { id: "4", title: "Canceled", description: "Contract canceled by sender", timestamp: "Jul 19, 2026 • 10:15 AM", status: "completed" },
    ],
    signers: [
      { id: "s1", name: "Vanguard Lead", email: "lead@vanguard.io", role: "Sender", signed: true, avatarInitials: "VT" },
      { id: "s2", name: "Client Y", email: "contact@clienty.com", role: "Signer", signed: false, avatarInitials: "CY" },
    ],
    auditLogs: [
      { id: "a1", action: "Contract Drafted", user: "Vanguard", timestamp: "Jul 18, 2026 • 09:00 AM" },
      { id: "a2", action: "Contract Canceled", user: "Vanguard Lead", timestamp: "Jul 19, 2026 • 10:15 AM", details: "Canceled due to project scope changes" },
    ],
  },
];

export function getContractById(id: string): Contract | null {
  const match = MOCK_CONTRACTS.find((c) => c.id === id);
  if (match) return match;

  // Fallback default contract for any numeric ID testing
  if (id !== "error" && id !== "not-found") {
    return {
      ...MOCK_CONTRACTS[0],
      id: id,
      name: `Contract #${id} - General Service Agreement`,
    };
  }

  return null;
}

export const MOCK_STAT_ITEMS: StatItem[] = [
  {
    id: "total",
    title: "Total Contracts",
    value: "128",
    subtext: "+12% from last month",
    iconType: "file",
    variant: "default",
  },
  {
    id: "pending",
    title: "Pending Signatures",
    value: "14",
    subtext: "Requires client action",
    iconType: "clock",
    variant: "warning",
  },
  {
    id: "completed",
    title: "Completed",
    value: "114",
    subtext: "89% completion rate",
    iconType: "check",
    variant: "success",
  },
  {
    id: "volume",
    title: "Contract Volume",
    value: "$48,250",
    subtext: "+18.4% this quarter",
    iconType: "trending",
    variant: "default",
  },
];
