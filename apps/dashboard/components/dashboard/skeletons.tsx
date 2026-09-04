export function StatCardSkeleton() {
  return (
    <div className="p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 bg-muted rounded-md" />
        <div className="w-10 h-10 rounded-xl bg-muted" />
      </div>
      <div className="space-y-2">
        <div className="h-8 w-20 bg-muted rounded-lg" />
        <div className="h-3.5 w-32 bg-muted rounded-md" />
      </div>
    </div>
  );
}

export function StatCardsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <StatCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="w-4 h-4 rounded bg-muted" />
          <div className="h-4 w-44 bg-muted rounded" />
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-36 bg-muted rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-20 bg-muted rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-20 rounded-full bg-muted" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-24 bg-muted rounded" />
      </td>
      <td className="px-6 py-4 text-right">
        <div className="h-7 w-14 ml-auto rounded-lg bg-muted" />
      </td>
    </tr>
  );
}

export function TableSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
      <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between">
        <div className="space-y-1.5 animate-pulse">
          <div className="h-5 w-36 bg-muted rounded" />
          <div className="h-3 w-56 bg-muted rounded" />
        </div>
        <div className="h-7 w-20 bg-muted rounded-lg animate-pulse" />
      </div>
      <div className="overflow-x-auto max-h-130">
        <table className="w-full text-sm text-left min-w-175">
          <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider">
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
            {Array.from({ length: 6 }).map((_, index) => (
              <TableRowSkeleton key={index} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DashboardHeaderSkeleton() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-56 bg-muted rounded-lg" />
        <div className="h-4 w-80 bg-muted rounded-md" />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-8 w-32 bg-muted rounded-xl" />
        <div className="h-8 w-20 bg-muted rounded-xl sm:hidden" />
      </div>
    </div>
  );
}

/* ==========================================================================
   NEW ROUTE-SPECIFIC SKELETONS
   ========================================================================== */

/**
 * 1. Contracts Page Skeleton (Filters toolbar + Contract Data Table)
 */
export function ContractsPageSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Search & Filter Toolbar Skeleton */}
      <div className="p-4 rounded-2xl border border-border bg-card space-y-3.5 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="h-10 flex-1 bg-muted rounded-xl" />
          <div className="h-10 w-36 bg-muted rounded-xl shrink-0" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pt-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-7 w-20 bg-muted rounded-xl shrink-0" />
          ))}
        </div>
      </div>

      {/* Main Contracts Table Skeleton */}
      <TableSkeleton />
    </div>
  );
}

/**
 * 2. Contract Details Skeleton (Header card, Timeline, 2-Column Document/Signers layout)
 */
export function ContractDetailsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Top Header Card Skeleton */}
      <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex items-center gap-3">
              <div className="h-7 w-64 bg-muted rounded-lg" />
              <div className="h-6 w-24 bg-muted rounded-full" />
            </div>
            <div className="flex items-center gap-4 pt-1">
              <div className="h-4 w-32 bg-muted rounded-md" />
              <div className="h-4 w-40 bg-muted rounded-md" />
              <div className="h-4 w-28 bg-muted rounded-md" />
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="h-9 w-28 bg-muted rounded-xl" />
            <div className="h-9 w-28 bg-muted rounded-xl" />
            <div className="h-9 w-32 bg-muted rounded-xl" />
          </div>
        </div>
      </div>

      {/* Timeline Steps Skeleton */}
      <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
        <div className="h-4 w-36 bg-muted rounded-md" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/40"
            >
              <div className="w-8 h-8 rounded-full bg-muted shrink-0" />
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="h-3.5 w-20 bg-muted rounded-md" />
                <div className="h-2.5 w-14 bg-muted rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Document Preview + Right Sidebar Info Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document Viewer Skeleton (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-4 min-h-120">
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div className="h-6 w-48 bg-muted rounded-lg" />
              <div className="h-7 w-20 bg-muted rounded-lg" />
            </div>
            <div className="space-y-3 pt-2">
              <div className="h-4 w-full bg-muted rounded-md" />
              <div className="h-4 w-11/12 bg-muted rounded-md" />
              <div className="h-4 w-4/5 bg-muted rounded-md" />
              <div className="h-24 w-full bg-muted/50 rounded-xl" />
              <div className="h-4 w-full bg-muted rounded-md" />
              <div className="h-4 w-3/4 bg-muted rounded-md" />
            </div>
          </div>
        </div>

        {/* Right Sidebar: Signers List & Audit Log Skeletons */}
        <div className="space-y-6">
          {/* Signers Card Skeleton */}
          <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
            <div className="h-5 w-32 bg-muted rounded-md" />
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/40"
                >
                  <div className="w-9 h-9 rounded-full bg-muted shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 w-28 bg-muted rounded-md" />
                    <div className="h-3 w-36 bg-muted rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Log Card Skeleton */}
          <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
            <div className="h-5 w-28 bg-muted rounded-md" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-1">
                  <div className="h-3.5 w-36 bg-muted rounded-md" />
                  <div className="h-3 w-24 bg-muted rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Billing Page Skeleton (User plan card, Comparison matrix, Payment methods)
 */
export function BillingPageSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-pulse">
      {/* Hero Billing Card Skeleton */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-7 w-44 bg-muted rounded-lg" />
              <div className="h-5 w-20 bg-muted rounded-full" />
            </div>
            <div className="h-4 w-72 bg-muted rounded-md" />
          </div>
          <div className="h-9 w-36 bg-muted rounded-xl shrink-0" />
        </div>

        {/* Progress Usage Bar Skeleton */}
        <div className="space-y-2 p-4 rounded-xl bg-muted/30 border border-border/50">
          <div className="flex justify-between items-center">
            <div className="h-4 w-40 bg-muted rounded-md" />
            <div className="h-4 w-24 bg-muted rounded-md" />
          </div>
          <div className="h-3 w-full bg-muted rounded-full" />
        </div>

        {/* Metrics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2"
            >
              <div className="h-3.5 w-24 bg-muted rounded-md" />
              <div className="h-6 w-16 bg-muted rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      {/* Plan Comparison Grid Skeleton (3 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4"
          >
            <div className="h-5 w-28 bg-muted rounded-md" />
            <div className="h-8 w-24 bg-muted rounded-lg" />
            <div className="space-y-2 pt-2">
              <div className="h-3.5 w-full bg-muted rounded-md" />
              <div className="h-3.5 w-5/6 bg-muted rounded-md" />
              <div className="h-3.5 w-4/5 bg-muted rounded-md" />
            </div>
            <div className="h-9 w-full bg-muted rounded-xl pt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 4. Notifications Page Skeleton (Filter pills, Vertical notification card items stack)
 */
export function NotificationsPageSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      {/* Filter Navigation Bar Skeleton */}
      <div className="flex items-center gap-2 p-1 rounded-2xl bg-muted/60 border border-border/60">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-8 w-24 bg-muted rounded-xl" />
        ))}
      </div>

      {/* Vertical Stack of Notification Item Skeletons */}
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl border border-border bg-card shadow-2xs flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-muted shrink-0" />
            <div className="flex-1 space-y-2 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="h-4 w-48 bg-muted rounded-md" />
                <div className="h-3.5 w-20 bg-muted rounded-md" />
              </div>
              <div className="h-3.5 w-full bg-muted/70 rounded-md" />
              <div className="h-3.5 w-3/4 bg-muted/60 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 5. Profile & Account Settings Page Skeleton (Tabs, Form grid, Identity box)
 */
export function ProfilePageSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Verification Banner Skeleton */}
      <div className="h-16 w-full bg-muted/50 rounded-2xl border border-border" />

      {/* Tab Navigation Skeleton */}
      <div className="flex items-center gap-2 p-1 rounded-2xl bg-muted/60 border border-border/60">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-9 w-40 bg-muted rounded-xl" />
        ))}
      </div>

      {/* Form Container Skeleton */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-6">
        <div className="h-6 w-44 bg-muted rounded-md border-b border-border pb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3.5 w-24 bg-muted rounded-md" />
              <div className="h-10 w-full bg-muted/60 rounded-xl" />
            </div>
          ))}
        </div>
        <div className="flex justify-end pt-4">
          <div className="h-10 w-32 bg-muted rounded-xl" />
        </div>
      </div>

      {/* Quick Identity Box Skeleton */}
      <div className="p-5 rounded-2xl bg-muted/30 border border-border/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-muted shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-4 w-24 bg-muted rounded-md" />
              <div className="h-3 w-32 bg-muted rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 6. Sign Contract Page Skeleton (Security banner, Document reader, Signature execution box)
 */
export function SignContractSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Large Document Viewer Card Skeleton */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-border/60 pb-4">
          <div className="h-6 w-56 bg-muted rounded-md" />
          <div className="h-5 w-28 bg-muted rounded-full" />
        </div>
        <div className="space-y-3 min-h-75 pt-2">
          <div className="h-4 w-full bg-muted rounded-md" />
          <div className="h-4 w-11/12 bg-muted rounded-md" />
          <div className="h-4 w-4/5 bg-muted rounded-md" />
          <div className="h-32 w-full bg-muted/40 rounded-xl" />
          <div className="h-4 w-full bg-muted rounded-md" />
        </div>
      </div>

      {/* Signature Execution Box Skeleton */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-6">
        <div className="h-6 w-48 bg-muted rounded-md" />
        <div className="flex items-center gap-2 border-b border-border pb-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-9 w-28 bg-muted rounded-xl" />
          ))}
        </div>
        <div className="h-44 w-full bg-muted/40 rounded-2xl border border-dashed border-border" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-4 w-64 bg-muted rounded-md" />
          <div className="h-10 w-36 bg-muted rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/**
 * 7. Create Contract Wizard Skeleton (Stepper bar, Step form card)
 */
export function CreateContractSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Stepper Progress Bar Skeleton */}
      <div className="p-4 rounded-2xl border border-border bg-card shadow-2xs flex items-center justify-between gap-2 overflow-x-auto">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-muted shrink-0" />
            <div className="h-3.5 w-20 bg-muted rounded-md hidden sm:block" />
          </div>
        ))}
      </div>

      {/* Main Step Form Container Skeleton */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-6">
        <div className="h-6 w-48 bg-muted rounded-md" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3.5 w-28 bg-muted rounded-md" />
              <div className="h-10 w-full bg-muted/60 rounded-xl" />
            </div>
          ))}
        </div>
        <div className="flex justify-between pt-4 border-t border-border">
          <div className="h-10 w-24 bg-muted rounded-xl" />
          <div className="h-10 w-28 bg-muted rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/**
 * 8. Settings Page Skeleton (Notification Card, Language & Timezone Card, Danger Zone Card)
 */
export function SettingsPageSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-pulse">
      {/* Notification Preferences Skeleton */}
      <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
        <div className="flex items-center justify-between border-b border-border/60 pb-5">
          <div className="space-y-2">
            <div className="h-6 w-48 bg-muted rounded-md" />
            <div className="h-3.5 w-72 bg-muted rounded-md" />
          </div>
        </div>
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 w-full bg-muted/40 rounded-2xl border border-border/40" />
          ))}
        </div>
      </div>

      {/* Language & Regional Settings Skeleton */}
      <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xs space-y-6">
        <div className="flex items-center justify-between border-b border-border/60 pb-5">
          <div className="space-y-2">
            <div className="h-6 w-56 bg-muted rounded-md" />
            <div className="h-3.5 w-80 bg-muted rounded-md" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="h-14 bg-muted/40 rounded-xl" />
          <div className="h-14 bg-muted/40 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/**
 * 9. Help & Support Page Skeleton (Contact Cards, Tickets Table, FAQ Accordion)
 */
export function HelpPageSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-pulse">
      {/* Contact Channels Cards Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-muted" />
            <div className="space-y-2">
              <div className="h-5 w-36 bg-muted rounded-md" />
              <div className="h-3.5 w-48 bg-muted rounded-md" />
            </div>
            <div className="h-9 w-full bg-muted/40 rounded-xl pt-2" />
          </div>
        ))}
      </div>

      {/* Support Tickets Table Skeleton */}
      <TableSkeleton />
    </div>
  );
}

// ── Templates Page Skeleton ──

export function TemplatesPageSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4 animate-pulse"
        >
          <div className="h-5 w-28 bg-muted rounded-lg" />
          <div className="space-y-2">
            <div className="h-4 w-3/4 bg-muted rounded" />
            <div className="h-3 w-full bg-muted rounded" />
            <div className="h-3 w-5/6 bg-muted rounded" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-5 w-14 bg-muted rounded-md" />
            <div className="h-5 w-16 bg-muted rounded-md" />
            <div className="h-5 w-12 bg-muted rounded-md" />
          </div>
          <div className="flex gap-3 pt-2 border-t border-border/40">
            <div className="h-3 w-16 bg-muted rounded" />
            <div className="h-3 w-14 bg-muted rounded" />
          </div>
          <div className="flex gap-2">
            <div className="flex-1 h-8 bg-muted rounded-xl" />
            <div className="flex-1 h-8 bg-muted rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Clients Page Skeleton ──

export function ClientsPageSkeleton() {
  return (
    <div className="space-y-4">
      {/* Desktop Table Skeleton */}
      <div className="hidden md:block rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/60 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
              <tr>
                <th className="px-6 py-3.5 font-medium">Client</th>
                <th className="px-6 py-3.5 font-medium">Company</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
                <th className="px-6 py-3.5 font-medium">Verification</th>
                <th className="px-6 py-3.5 font-medium">Contracts</th>
                <th className="px-6 py-3.5 font-medium">Total Value</th>
                <th className="px-6 py-3.5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted" />
                      <div className="space-y-1.5">
                        <div className="h-3.5 w-28 bg-muted rounded" />
                        <div className="h-3 w-36 bg-muted rounded" />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4"><div className="h-3.5 w-24 bg-muted rounded" /></td>
                  <td className="px-6 py-4"><div className="h-5 w-20 bg-muted rounded-full" /></td>
                  <td className="px-6 py-4"><div className="h-5 w-22 bg-muted rounded-full" /></td>
                  <td className="px-6 py-4"><div className="h-3.5 w-8 bg-muted rounded mx-auto" /></td>
                  <td className="px-6 py-4"><div className="h-3.5 w-16 bg-muted rounded" /></td>
                  <td className="px-6 py-4 text-right"><div className="h-7 w-14 ml-auto bg-muted rounded-lg" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards Skeleton */}
      <div className="block md:hidden space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-4 rounded-2xl border border-border bg-card space-y-3 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-muted" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-28 bg-muted rounded" />
                <div className="h-3 w-40 bg-muted rounded" />
              </div>
              <div className="h-5 w-16 bg-muted rounded-full" />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border/50">
              <div className="h-3 w-28 bg-muted rounded" />
              <div className="h-7 w-14 bg-muted rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Analytics Page Skeleton ──

export function AnalyticsPageSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-3 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 bg-muted rounded" />
              <div className="w-9 h-9 rounded-xl bg-muted" />
            </div>
            <div className="space-y-2">
              <div className="h-8 w-20 bg-muted rounded-lg" />
              <div className="h-3 w-32 bg-muted rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4 animate-pulse">
            <div className="space-y-1.5">
              <div className="h-4 w-44 bg-muted rounded" />
              <div className="h-3 w-56 bg-muted rounded" />
            </div>
            <div className="h-40 w-full bg-muted/40 rounded-xl" />
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs animate-pulse">
        <div className="p-5 sm:p-6 border-b border-border space-y-1.5">
          <div className="h-4 w-48 bg-muted rounded" />
          <div className="h-3 w-64 bg-muted rounded" />
        </div>
        <div className="p-6 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-3.5 w-36 bg-muted rounded" />
              <div className="h-3.5 w-28 bg-muted rounded" />
              <div className="h-3.5 w-12 bg-muted rounded" />
              <div className="h-3.5 w-10 bg-muted rounded" />
              <div className="flex-1 h-2 bg-muted rounded-full max-w-[120px]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
