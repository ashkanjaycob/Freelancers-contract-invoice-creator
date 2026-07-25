import { Contract, StatItem } from "./types";

export const MOCK_CONTRACTS: Contract[] = [
  { id: "1", name: "Web Development Agreement", parties: "Acme Corp & TechStudio", amount: "$5,400.00", status: "Signed", date: "Jul 24, 2026" },
  { id: "2", name: "UI/UX Design Retainer", parties: "Nexus Labs & Ashi", amount: "$3,200.00", status: "Pending", date: "Jul 23, 2026" },
  { id: "3", name: "SEO & Marketing Service Contract", parties: "Growthify & Client X", amount: "$1,850.00", status: "Signed", date: "Jul 21, 2026" },
  { id: "4", name: "Non-Disclosure Agreement (NDA)", parties: "Starlight Media & DevCo", amount: "$0.00", status: "Signed", date: "Jul 20, 2026" },
  { id: "5", name: "SaaS Subscription Agreement", parties: "CloudScale Inc.", amount: "$12,000.00", status: "Under Review", date: "Jul 19, 2026" },
  { id: "6", name: "Mobile App Development Master Terms", parties: "Vanguard Tech", amount: "$18,500.00", status: "Pending", date: "Jul 18, 2026" },
  { id: "7", name: "Consulting Services SOW", parties: "Apex Solutions & Partner", amount: "$4,600.00", status: "Signed", date: "Jul 16, 2026" },
  { id: "8", name: "Software License & Support NDA", parties: "CyberShield Security", amount: "$8,900.00", status: "Draft", date: "Jul 15, 2026" },
  { id: "9", name: "Brand Identity Design Agreement", parties: "Studio Minimal & Client Y", amount: "$2,750.00", status: "Signed", date: "Jul 14, 2026" },
  { id: "10", name: "E-Commerce Integration Contract", parties: "Shopify Storefront & Ashi", amount: "$6,100.00", status: "Pending", date: "Jul 12, 2026" },
  { id: "11", name: "Infrastructure Maintenance SOW", parties: "DataCore Systems", amount: "$9,400.00", status: "Signed", date: "Jul 10, 2026" },
  { id: "12", name: "Copywriting & Content Strategy", parties: "Wordsmith Creative", amount: "$1,200.00", status: "Draft", date: "Jul 09, 2026" },
  { id: "13", name: "Legal Counsel Retainer Agreement", parties: "Justice & Partners LLP", amount: "$7,500.00", status: "Signed", date: "Jul 08, 2026" },
  { id: "14", name: "Cloud Migration SOW Phase 1", parties: "AWS Experts Group", amount: "$15,000.00", status: "Expired", date: "Jul 05, 2026" },
  { id: "15", name: "Video Production & Editing", parties: "Motion Craft Media", amount: "$3,800.00", status: "Signed", date: "Jul 04, 2026" },
  { id: "16", name: "API Integration & Webhooks SOW", parties: "FinTech Connect", amount: "$5,900.00", status: "Pending", date: "Jul 02, 2026" },
  { id: "17", name: "Staff Augmentation Contract", parties: "TalentHub Global", amount: "$14,200.00", status: "Signed", date: "Jun 30, 2026" },
  { id: "18", name: "Security Audit & PenTest Agreement", parties: "SecOps Guard", amount: "$11,500.00", status: "Under Review", date: "Jun 28, 2026" },
  { id: "19", name: "Domain & Hosting Transfer Terms", parties: "Registrar Inc.", amount: "$450.00", status: "Signed", date: "Jun 25, 2026" },
  { id: "20", name: "Annual Maintenance Agreement", parties: "Enterprise Solutions", amount: "$22,000.00", status: "Signed", date: "Jun 20, 2026" },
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
