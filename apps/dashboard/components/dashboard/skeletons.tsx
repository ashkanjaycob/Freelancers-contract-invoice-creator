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
      <div className="overflow-x-auto max-h-[520px]">
        <table className="w-full text-sm text-left min-w-[700px]">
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
