import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  FileText,
  CheckCircle2,
  Clock,
  TrendingUp,
  Plus,
  ArrowUpRight,
} from "lucide-react";

const mockContracts = [
  {
    id: "1",
    name: "Web Development Agreement",
    parties: "Acme Corp & TechStudio",
    amount: "$5,400.00",
    status: "Signed",
    date: "Jul 24, 2026",
  },
  {
    id: "2",
    name: "UI/UX Design Retainer",
    parties: "Nexus Labs & Ashi",
    amount: "$3,200.00",
    status: "Pending",
    date: "Jul 23, 2026",
  },
  {
    id: "3",
    name: "SEO & Marketing Service Contract",
    parties: "Growthify & Client X",
    amount: "$1,850.00",
    status: "Signed",
    date: "Jul 21, 2026",
  },
  {
    id: "4",
    name: "Non-Disclosure Agreement (NDA)",
    parties: "Starlight Media & DevCo",
    amount: "$0.00",
    status: "Signed",
    date: "Jul 20, 2026",
  },
  {
    id: "5",
    name: "SaaS Subscription Agreement",
    parties: "CloudScale Inc.",
    amount: "$12,000.00",
    status: "Under Review",
    date: "Jul 19, 2026",
  },
  {
    id: "6",
    name: "Mobile App Development Master Terms",
    parties: "Vanguard Tech",
    amount: "$18,500.00",
    status: "Pending",
    date: "Jul 18, 2026",
  },
  {
    id: "7",
    name: "Consulting Services SOW",
    parties: "Apex Solutions & Partner",
    amount: "$4,600.00",
    status: "Signed",
    date: "Jul 16, 2026",
  },
  {
    id: "8",
    name: "Software License & Support NDA",
    parties: "CyberShield Security",
    amount: "$8,900.00",
    status: "Draft",
    date: "Jul 15, 2026",
  },
  {
    id: "9",
    name: "Brand Identity Design Agreement",
    parties: "Studio Minimal & Client Y",
    amount: "$2,750.00",
    status: "Signed",
    date: "Jul 14, 2026",
  },
  {
    id: "10",
    name: "E-Commerce Integration Contract",
    parties: "Shopify Storefront & Ashi",
    amount: "$6,100.00",
    status: "Pending",
    date: "Jul 12, 2026",
  },
  {
    id: "11",
    name: "Infrastructure Maintenance SOW",
    parties: "DataCore Systems",
    amount: "$9,400.00",
    status: "Signed",
    date: "Jul 10, 2026",
  },
  {
    id: "12",
    name: "Copywriting & Content Strategy",
    parties: "Wordsmith Creative",
    amount: "$1,200.00",
    status: "Draft",
    date: "Jul 09, 2026",
  },
  {
    id: "13",
    name: "Legal Counsel Retainer Agreement",
    parties: "Justice & Partners LLP",
    amount: "$7,500.00",
    status: "Signed",
    date: "Jul 08, 2026",
  },
  {
    id: "14",
    name: "Cloud Migration SOW Phase 1",
    parties: "AWS Experts Group",
    amount: "$15,000.00",
    status: "Expired",
    date: "Jul 05, 2026",
  },
  {
    id: "15",
    name: "Video Production & Editing",
    parties: "Motion Craft Media",
    amount: "$3,800.00",
    status: "Signed",
    date: "Jul 04, 2026",
  },
  {
    id: "16",
    name: "API Integration & Webhooks SOW",
    parties: "FinTech Connect",
    amount: "$5,900.00",
    status: "Pending",
    date: "Jul 02, 2026",
  },
  {
    id: "17",
    name: "Staff Augmentation Contract",
    parties: "TalentHub Global",
    amount: "$14,200.00",
    status: "Signed",
    date: "Jun 30, 2026",
  },
  {
    id: "18",
    name: "Security Audit & PenTest Agreement",
    parties: "SecOps Guard",
    amount: "$11,500.00",
    status: "Under Review",
    date: "Jun 28, 2026",
  },
  {
    id: "19",
    name: "Domain & Hosting Transfer Terms",
    parties: "Registrar Inc.",
    amount: "$450.00",
    status: "Signed",
    date: "Jun 25, 2026",
  },
  {
    id: "20",
    name: "Annual Maintenance Agreement",
    parties: "Enterprise Solutions",
    amount: "$22,000.00",
    status: "Signed",
    date: "Jun 20, 2026",
  },
];

function renderStatusBadge(status: string) {
  switch (status) {
    case "Signed":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>{" "}
          Signed
        </span>
      );
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{" "}
          Pending
        </span>
      );
    case "Under Review":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Under
          Review
        </span>
      );
    case "Draft":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary text-foreground/80 border border-border">
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>{" "}
          Draft
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>{" "}
          {status}
        </span>
      );
  }
}

export default function Home() {
  return (
    <AppLayout>
      {/* Main Content Area */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Contract Overview
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Monitor active agreements, pending signatures, and client
              activity.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-xl px-3.5">
              Download Report
            </Button>
            <Button size="sm" className="rounded-xl sm:hidden px-3.5">
              <Plus className="w-4 h-4 mr-1" /> New
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-2xs transition-all hover:shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Total Contracts
              </span>
              <div className="p-2.5 rounded-xl bg-secondary text-foreground">
                <FileText className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold tracking-tight">128</div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp className="w-3.5 h-3.5" /> +12% from last month
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-2xs transition-all hover:shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Pending Signatures
              </span>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold tracking-tight">14</div>
              <p className="text-xs text-muted-foreground mt-1">
                Requires client action
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-2xs transition-all hover:shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Completed
              </span>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold tracking-tight">114</div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp className="w-3.5 h-3.5" /> 89% completion rate
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-2xs transition-all hover:shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contract Volume
              </span>
              <div className="p-2.5 rounded-xl bg-secondary text-foreground">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold tracking-tight">
                $48,250
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp className="w-3.5 h-3.5" /> +18.4% this quarter
              </p>
            </div>
          </div>
        </div>

        {/* Recent Contracts Section */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
          <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-lg">Recent Contracts</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Showing 20 latest e-contracts across your workspace.
              </p>
            </div>
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="overflow-x-auto max-h-[520px] overflow-y-auto">
            <table className="w-full text-sm text-left relative min-w-[700px]">
              <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th className="px-6 py-3.5 font-medium">Contract Name</th>
                  <th className="px-6 py-3.5 font-medium">Parties</th>
                  <th className="px-6 py-3.5 font-medium">Amount</th>
                  <th className="px-6 py-3.5 font-medium">Status</th>
                  <th className="px-6 py-3.5 font-medium">Date</th>
                  <th className="px-6 py-3.5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {mockContracts.map((contract) => (
                  <tr
                    key={contract.id}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-3.5 font-medium flex items-center gap-2.5 whitespace-nowrap">
                      <FileText className="w-4 h-4 text-foreground/70 shrink-0" />
                      <span>{contract.name}</span>
                    </td>
                    <td className="px-6 py-3.5 text-muted-foreground whitespace-nowrap">
                      {contract.parties}
                    </td>
                    <td className="px-6 py-3.5 font-semibold whitespace-nowrap">
                      {contract.amount}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      {renderStatusBadge(contract.status)}
                    </td>
                    <td className="px-6 py-3.5 text-muted-foreground text-xs whitespace-nowrap">
                      {contract.date}
                    </td>
                    <td className="px-6 py-3.5 text-right whitespace-nowrap">
                      <Button variant="ghost" size="sm" className="rounded-lg">
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
