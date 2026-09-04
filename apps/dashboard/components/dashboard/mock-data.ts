import { Contract, StatItem, TemplateItem, TemplateCategory, ClientItem, ClientStatus, AnalyticsData } from "./types";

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

// ── Template Mock Data ──

export const MOCK_TEMPLATES: TemplateItem[] = [
  {
    id: "t1",
    name: "Master Services Agreement",
    description: "Standard MSA for software development, consulting, and professional services engagements with comprehensive IP and liability clauses.",
    category: "Services & Dev",
    tags: ["MSA", "Software", "Professional Services"],
    clauses: [
      "1. SCOPE OF SERVICES — Provider shall deliver the services described in each Statement of Work (SOW) executed under this Agreement.",
      "2. COMPENSATION — Client shall pay Provider according to the fee schedule outlined in each SOW. Payment is due within 30 calendar days of invoice.",
      "3. INTELLECTUAL PROPERTY — All work product created specifically for Client shall be assigned to Client upon receipt of full payment.",
      "4. CONFIDENTIALITY — Both parties shall maintain the confidentiality of proprietary information disclosed during the engagement.",
      "5. LIMITATION OF LIABILITY — Neither party's aggregate liability shall exceed the total fees paid under this Agreement in the 12 months preceding the claim.",
      "6. TERM & TERMINATION — Either party may terminate with 30 days' written notice. Accrued payment obligations survive termination.",
    ],
    mergeFields: ["{{client_name}}", "{{provider_name}}", "{{effective_date}}", "{{fee_amount}}", "{{payment_terms}}"],
    estimatedMinutes: 15,
    usageCount: 47,
    createdAt: "Mar 10, 2026",
    isFeatured: true,
  },
  {
    id: "t2",
    name: "Mutual Non-Disclosure Agreement",
    description: "Bilateral NDA protecting confidential information shared between two parties during business discussions or potential partnerships.",
    category: "NDA & Confidentiality",
    tags: ["NDA", "Bilateral", "Confidentiality"],
    clauses: [
      "1. DEFINITION — 'Confidential Information' includes all non-public business, technical, and financial data disclosed by either party.",
      "2. OBLIGATIONS — Receiving party shall use Confidential Information solely for the Purpose and protect it with the same care as its own confidential data.",
      "3. EXCLUSIONS — Information that is publicly available, independently developed, or rightfully received from a third party is excluded.",
      "4. DURATION — Obligations under this NDA shall remain in effect for {{duration_years}} year(s) from the Effective Date.",
      "5. REMEDIES — Both parties acknowledge that monetary damages may be insufficient and injunctive relief may be sought.",
    ],
    mergeFields: ["{{party_a}}", "{{party_b}}", "{{effective_date}}", "{{duration_years}}", "{{governing_law}}"],
    estimatedMinutes: 8,
    usageCount: 83,
    createdAt: "Jan 15, 2026",
    isFeatured: true,
  },
  {
    id: "t3",
    name: "Employment Offer Letter",
    description: "Formal employment offer with compensation details, benefits summary, start date, and at-will employment acknowledgment.",
    category: "HR & Employment",
    tags: ["Offer Letter", "Employment", "HR"],
    clauses: [
      "1. POSITION — You are offered the position of {{job_title}} reporting to {{manager_name}}, starting {{start_date}}.",
      "2. COMPENSATION — Your annual base salary will be {{salary_amount}}, paid bi-weekly. You are eligible for a performance bonus of up to {{bonus_percentage}}%.",
      "3. BENEFITS — You will be eligible for the company's standard benefits package including health, dental, and vision insurance, effective on your start date.",
      "4. AT-WILL EMPLOYMENT — Your employment is at-will and may be terminated by either party at any time, with or without cause.",
      "5. CONFIDENTIALITY & IP — You agree to sign the company's standard CIIA upon commencement of employment.",
    ],
    mergeFields: ["{{candidate_name}}", "{{job_title}}", "{{manager_name}}", "{{start_date}}", "{{salary_amount}}", "{{bonus_percentage}}"],
    estimatedMinutes: 10,
    usageCount: 31,
    createdAt: "Feb 20, 2026",
  },
  {
    id: "t4",
    name: "Sales Commission Agreement",
    description: "Defines commission structure, quota targets, payment schedules, and clawback provisions for sales representatives.",
    category: "Sales & Commercial",
    tags: ["Sales", "Commission", "Incentive"],
    clauses: [
      "1. COMMISSION STRUCTURE — Representative shall earn {{commission_rate}}% on all closed-won revenue attributed to their pipeline.",
      "2. QUOTA — Quarterly quota is set at {{quarterly_quota}}. Achievement triggers tiered accelerators.",
      "3. PAYMENT SCHEDULE — Commissions are calculated monthly and paid on the 15th of the following month.",
      "4. CLAWBACK — Commissions on deals that churn within 90 days are subject to 100% clawback.",
      "5. TERRITORY — Representative is assigned to {{territory_name}} with exclusivity provisions.",
    ],
    mergeFields: ["{{representative_name}}", "{{commission_rate}}", "{{quarterly_quota}}", "{{territory_name}}", "{{effective_date}}"],
    estimatedMinutes: 12,
    usageCount: 22,
    createdAt: "Apr 05, 2026",
  },
  {
    id: "t5",
    name: "Commercial Lease Agreement",
    description: "Standard commercial property lease covering rent, maintenance responsibilities, insurance requirements, and renewal terms.",
    category: "Real Estate & Lease",
    tags: ["Lease", "Commercial Property", "Real Estate"],
    clauses: [
      "1. PREMISES — Landlord leases to Tenant the property located at {{property_address}}, comprising approximately {{square_footage}} sq ft.",
      "2. LEASE TERM — The lease term shall be {{lease_term}} months commencing on {{start_date}}.",
      "3. RENT — Tenant shall pay {{monthly_rent}} per month, due on the 1st of each calendar month.",
      "4. MAINTENANCE — Tenant is responsible for interior maintenance; Landlord maintains structural elements and common areas.",
      "5. INSURANCE — Tenant shall maintain commercial general liability insurance with a minimum coverage of $1,000,000.",
      "6. RENEWAL — Tenant may renew for an additional {{renewal_term}} months with 90 days' prior written notice.",
    ],
    mergeFields: ["{{landlord_name}}", "{{tenant_name}}", "{{property_address}}", "{{square_footage}}", "{{monthly_rent}}", "{{lease_term}}", "{{start_date}}", "{{renewal_term}}"],
    estimatedMinutes: 20,
    usageCount: 15,
    createdAt: "May 12, 2026",
  },
  {
    id: "t6",
    name: "Joint Venture Agreement",
    description: "Governs the formation, management, profit-sharing, and dissolution of a joint venture between two or more parties.",
    category: "Partnerships",
    tags: ["Joint Venture", "Partnership", "Collaboration"],
    clauses: [
      "1. PURPOSE — The parties agree to form a joint venture for the purpose of {{venture_purpose}}.",
      "2. CONTRIBUTIONS — Party A contributes {{contribution_a}}; Party B contributes {{contribution_b}}.",
      "3. PROFIT & LOSS SHARING — Profits and losses shall be shared in proportion to each party's capital contribution.",
      "4. MANAGEMENT — Day-to-day management is the responsibility of {{managing_party}}, with major decisions requiring unanimous consent.",
      "5. TERM — The joint venture shall operate for {{venture_term}} or until the Purpose is achieved, whichever comes first.",
      "6. DISSOLUTION — Either party may initiate dissolution with 60 days' written notice, subject to winding-down procedures.",
    ],
    mergeFields: ["{{party_a}}", "{{party_b}}", "{{venture_purpose}}", "{{contribution_a}}", "{{contribution_b}}", "{{managing_party}}", "{{venture_term}}"],
    estimatedMinutes: 18,
    usageCount: 9,
    createdAt: "Jun 01, 2026",
  },
  {
    id: "t7",
    name: "Freelance Contractor Agreement",
    description: "Independent contractor engagement letter defining scope, deliverables, payment terms, and contractor classification.",
    category: "Services & Dev",
    tags: ["Freelance", "Contractor", "Independent"],
    clauses: [
      "1. ENGAGEMENT — Client engages Contractor as an independent contractor to perform the services described herein.",
      "2. DELIVERABLES — Contractor shall deliver {{deliverables}} by {{deadline_date}}.",
      "3. COMPENSATION — Client shall pay Contractor {{project_fee}} upon satisfactory completion of deliverables.",
      "4. INDEPENDENT CONTRACTOR STATUS — Contractor is not an employee and is responsible for their own taxes and insurance.",
      "5. OWNERSHIP — All deliverables become the property of Client upon full payment.",
    ],
    mergeFields: ["{{client_name}}", "{{contractor_name}}", "{{deliverables}}", "{{deadline_date}}", "{{project_fee}}"],
    estimatedMinutes: 10,
    usageCount: 56,
    createdAt: "Feb 05, 2026",
    isFeatured: true,
  },
  {
    id: "t8",
    name: "Employee Non-Compete Agreement",
    description: "Restricts former employees from competing directly or soliciting clients for a defined period post-employment.",
    category: "HR & Employment",
    tags: ["Non-Compete", "Restrictive Covenant", "HR"],
    clauses: [
      "1. NON-COMPETE — For {{restriction_period}} months following termination, Employee shall not engage in competing business within {{geographic_scope}}.",
      "2. NON-SOLICITATION — Employee shall not solicit any clients or employees of the Company during the restricted period.",
      "3. CONSIDERATION — Employee acknowledges receipt of adequate consideration, including continued employment and access to confidential information.",
      "4. ENFORCEABILITY — If any provision is found unenforceable, the court may modify it to the minimum extent necessary.",
    ],
    mergeFields: ["{{employee_name}}", "{{company_name}}", "{{restriction_period}}", "{{geographic_scope}}"],
    estimatedMinutes: 8,
    usageCount: 18,
    createdAt: "Apr 18, 2026",
  },
  {
    id: "t9",
    name: "Software Licensing Agreement",
    description: "End-user or enterprise software license terms covering usage rights, restrictions, warranties, and support obligations.",
    category: "Sales & Commercial",
    tags: ["Software License", "SaaS", "Enterprise"],
    clauses: [
      "1. LICENSE GRANT — Licensor grants Licensee a non-exclusive, non-transferable license to use the Software for {{license_scope}}.",
      "2. RESTRICTIONS — Licensee shall not reverse engineer, decompile, or create derivative works from the Software.",
      "3. FEES — Licensee shall pay {{license_fee}} per {{billing_period}} for the license rights granted herein.",
      "4. SUPPORT — Licensor shall provide {{support_level}} support during standard business hours.",
      "5. WARRANTY — Licensor warrants that the Software will perform substantially as described in the documentation for 90 days.",
    ],
    mergeFields: ["{{licensor_name}}", "{{licensee_name}}", "{{license_scope}}", "{{license_fee}}", "{{billing_period}}", "{{support_level}}"],
    estimatedMinutes: 14,
    usageCount: 27,
    createdAt: "Mar 22, 2026",
  },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  "Services & Dev",
  "NDA & Confidentiality",
  "HR & Employment",
  "Sales & Commercial",
  "Real Estate & Lease",
  "Partnerships",
];

// ── Client Mock Data ──

export const MOCK_CLIENTS: ClientItem[] = [
  {
    id: "c1",
    name: "John Doe",
    company: "Acme Corp",
    email: "john@acmecorp.com",
    phone: "+1 (555) 012-3456",
    role: "Client",
    avatarInitials: "JD",
    verification: "KYC Complete",
    status: "Active",
    contractCount: 5,
    totalValue: "$24,200",
    lastActivity: "Jul 24, 2026",
    joinedDate: "Jan 10, 2026",
  },
  {
    id: "c2",
    name: "Sarah Connor",
    company: "Nexus Labs",
    email: "sarah@nexuslabs.io",
    phone: "+1 (555) 987-6543",
    role: "Signer",
    avatarInitials: "SC",
    verification: "OTP Verified",
    status: "Pending Signatures",
    contractCount: 3,
    totalValue: "$9,600",
    lastActivity: "Jul 23, 2026",
    joinedDate: "Mar 05, 2026",
  },
  {
    id: "c3",
    name: "Michael Scott",
    company: "DevCo",
    email: "michael@devco.com",
    phone: "+1 (555) 234-5678",
    role: "Client",
    avatarInitials: "MS",
    verification: "Pending",
    status: "Pending Signatures",
    contractCount: 2,
    totalValue: "$12,000",
    lastActivity: "Jul 22, 2026",
    joinedDate: "Apr 15, 2026",
  },
  {
    id: "c4",
    name: "Elena Rodriguez",
    company: "Growthify",
    email: "elena@growthify.co",
    phone: "+1 (555) 345-6789",
    role: "Partner",
    avatarInitials: "ER",
    verification: "KYC Complete",
    status: "Active",
    contractCount: 8,
    totalValue: "$38,500",
    lastActivity: "Jul 21, 2026",
    joinedDate: "Nov 20, 2025",
  },
  {
    id: "c5",
    name: "David Kim",
    company: "Vanguard Tech",
    email: "david@vanguard.io",
    phone: "+1 (555) 456-7890",
    role: "Signer",
    avatarInitials: "DK",
    verification: "OTP Verified",
    status: "Archived",
    contractCount: 1,
    totalValue: "$18,500",
    lastActivity: "Jul 19, 2026",
    joinedDate: "Jun 01, 2026",
  },
  {
    id: "c6",
    name: "Priya Sharma",
    company: "InnovateCo",
    email: "priya@innovateco.in",
    phone: "+91 98765-43210",
    role: "Client",
    avatarInitials: "PS",
    verification: "KYC Complete",
    status: "Verified",
    contractCount: 12,
    totalValue: "$67,400",
    lastActivity: "Jul 20, 2026",
    joinedDate: "Sep 12, 2025",
  },
  {
    id: "c7",
    name: "James Wilson",
    company: "CloudScale Inc.",
    email: "james@cloudscale.io",
    phone: "+1 (555) 567-8901",
    role: "Reviewer",
    avatarInitials: "JW",
    verification: "Not Started",
    status: "Active",
    contractCount: 4,
    totalValue: "$31,200",
    lastActivity: "Jul 18, 2026",
    joinedDate: "Feb 28, 2026",
  },
  {
    id: "c8",
    name: "Mia Chen",
    company: "DesignStudio Pro",
    email: "mia@designstudio.com",
    phone: "+1 (555) 678-9012",
    role: "Signer",
    avatarInitials: "MC",
    verification: "OTP Verified",
    status: "Active",
    contractCount: 6,
    totalValue: "$19,800",
    lastActivity: "Jul 17, 2026",
    joinedDate: "Dec 05, 2025",
  },
];

export const CLIENT_STATUS_FILTERS: Array<"All" | ClientStatus> = [
  "All",
  "Active",
  "Pending Signatures",
  "Verified",
  "Archived",
];

// ── Analytics Mock Data ──

export const MOCK_ANALYTICS: AnalyticsData = {
  completionRate: 87.5,
  completionDelta: 3.8,
  medianTurnaroundHours: 18.2,
  activePipelineValue: "$248,500",
  signatureVelocity: 91.2,
  monthlyVolume: [
    { month: "Feb", drafted: 14, sent: 11, signed: 9 },
    { month: "Mar", drafted: 18, sent: 15, signed: 13 },
    { month: "Apr", drafted: 22, sent: 19, signed: 16 },
    { month: "May", drafted: 16, sent: 14, signed: 14 },
    { month: "Jun", drafted: 25, sent: 22, signed: 19 },
    { month: "Jul", drafted: 28, sent: 24, signed: 21 },
  ],
  signingFunnel: [
    { label: "Drafted", value: 128, percentage: 100 },
    { label: "Sent", value: 112, percentage: 87.5 },
    { label: "Viewed", value: 98, percentage: 76.6 },
    { label: "Signed", value: 89, percentage: 69.5 },
    { label: "Completed", value: 84, percentage: 65.6 },
  ],
  templatePerformance: [
    { templateName: "Mutual NDA", category: "NDA & Confidentiality", avgHours: 4.2, totalSigned: 83 },
    { templateName: "Freelance Contractor", category: "Services & Dev", avgHours: 8.6, totalSigned: 56 },
    { templateName: "Master Services Agreement", category: "Services & Dev", avgHours: 22.4, totalSigned: 47 },
    { templateName: "Employment Offer Letter", category: "HR & Employment", avgHours: 12.1, totalSigned: 31 },
    { templateName: "Software License", category: "Sales & Commercial", avgHours: 16.8, totalSigned: 27 },
    { templateName: "Sales Commission", category: "Sales & Commercial", avgHours: 14.3, totalSigned: 22 },
  ],
};

