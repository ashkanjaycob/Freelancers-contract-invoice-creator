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

export default function Home() {
  return (
    <AppLayout>
      {/* Main Content Area */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Contract Overview</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Monitor active agreements, pending signatures, and client activity.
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
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Contracts</span>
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
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pending Signatures</span>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold tracking-tight">14</div>
              <p className="text-xs text-muted-foreground mt-1">Requires client action</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-2xs transition-all hover:shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Completed</span>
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
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contract Volume</span>
              <div className="p-2.5 rounded-xl bg-secondary text-foreground">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold tracking-tight">$48,250</div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp className="w-3.5 h-3.5" /> +18.4% this quarter
              </p>
            </div>
          </div>
        </div>

        {/* Recent Contracts Section */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-lg">Recent Contracts</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Latest e-contracts created and signed across your workspace.</p>
            </div>
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-wider">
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
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-foreground/70" />
                    Web Development Agreement
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Acme Corp & TechStudio</td>
                  <td className="px-6 py-4 font-semibold">$5,400.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Signed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">Jul 24, 2026</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="rounded-lg">View</Button>
                  </td>
                </tr>

                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-foreground/70" />
                    UI/UX Design Retainer
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Nexus Labs & Ashi</td>
                  <td className="px-6 py-4 font-semibold">$3,200.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Pending
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">Jul 23, 2026</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="rounded-lg">View</Button>
                  </td>
                </tr>

                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-foreground/70" />
                    SEO & Marketing Service
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">Growthify & Client X</td>
                  <td className="px-6 py-4 font-semibold">$1,850.00</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Signed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">Jul 21, 2026</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="rounded-lg">View</Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
