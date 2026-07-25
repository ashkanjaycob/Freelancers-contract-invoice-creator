import { Contract, StatItem } from "./types";

export const MOCK_CONTRACTS: Contract[] = [
  { id: "1", name: "Web Development Master Agreement", parties: "Acme Corp & TechStudio", amount: "$5,400.00", status: "Signed", date: "Jul 24, 2026" },
  { id: "2", name: "UI/UX Design Monthly Retainer", parties: "Nexus Labs & Ashi", amount: "$3,200.00", status: "Awaiting Signature", date: "Jul 23, 2026" },
  { id: "3", name: "Enterprise Cloud Hosting Terms", parties: "CloudScale Inc. & DevCo", amount: "$12,000.00", status: "Sent", date: "Jul 22, 2026" },
  { id: "4", name: "SEO & Content Marketing Proposal", parties: "Growthify & Client X", amount: "$1,850.00", status: "Draft", date: "Jul 21, 2026" },
  { id: "5", name: "Mutual Non-Disclosure Agreement (NDA)", parties: "Starlight Media & Ashi", amount: "$0.00", status: "Signed", date: "Jul 20, 2026" },
  { id: "6", name: "Mobile App Development SOW", parties: "Vanguard Tech & Client Y", amount: "$18,500.00", status: "Canceled", date: "Jul 18, 2026" },
  { id: "7", name: "IT Infrastructure Support SOW", parties: "DataCore Systems & Ashi", amount: "$9,400.00", status: "Awaiting Signature", date: "Jul 16, 2026" },
  { id: "8", name: "Software License & Maintenance NDA", parties: "CyberShield Security", amount: "$8,900.00", status: "Sent", date: "Jul 15, 2026" },
  { id: "9", name: "Brand Strategy & Rebranding Contract", parties: "Studio Minimal & Partner", amount: "$2,750.00", status: "Draft", date: "Jul 14, 2026" },
  { id: "10", name: "E-Commerce Gateway Integration", parties: "Shopify Storefront & Client", amount: "$6,100.00", status: "Signed", date: "Jul 12, 2026" },
  { id: "11", name: "Legal Advisory Retainer Agreement", parties: "Justice & Partners LLP", amount: "$7,500.00", status: "Awaiting Signature", date: "Jul 10, 2026" },
  { id: "12", name: "Vendor Procurement Terms", parties: "Global Logistics Corp", amount: "$4,200.00", status: "Canceled", date: "Jul 09, 2026" },
  { id: "13", name: "Cloud Migration SOW Phase 1", parties: "AWS Experts Group", amount: "$15,000.00", status: "Sent", date: "Jul 08, 2026" },
  { id: "14", name: "Video Production & Editing SOW", parties: "Motion Craft Media", amount: "$3,800.00", status: "Draft", date: "Jul 05, 2026" },
  { id: "15", name: "API Integration & Webhooks Terms", parties: "FinTech Connect", amount: "$5,900.00", status: "Signed", date: "Jul 04, 2026" },
  { id: "16", name: "Engineering Staff Augmentation", parties: "TalentHub Global", amount: "$14,200.00", status: "Awaiting Signature", date: "Jul 02, 2026" },
  { id: "17", name: "Cybersecurity PenTest Audit Contract", parties: "SecOps Guard & Client Z", amount: "$11,500.00", status: "Sent", date: "Jun 30, 2026" },
  { id: "18", name: "Domain & IP Transfer Agreement", parties: "Registrar Inc.", amount: "$450.00", status: "Signed", date: "Jun 28, 2026" },
  { id: "19", name: "Copywriting & Content Strategy", parties: "Wordsmith Creative", amount: "$1,200.00", status: "Draft", date: "Jun 25, 2026" },
  { id: "20", name: "Annual SLA Maintenance Contract", parties: "Enterprise Solutions", amount: "$22,000.00", status: "Canceled", date: "Jun 20, 2026" },
];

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
