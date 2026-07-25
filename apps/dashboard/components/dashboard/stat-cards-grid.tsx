import { StatCard } from "./stat-card";
import { MOCK_STAT_ITEMS } from "./mock-data";
import { StatItem } from "./types";
import { StatCardsGridSkeleton } from "./skeletons";

interface StatCardsGridProps {
  items?: StatItem[];
  isLoading?: boolean;
  isEmpty?: boolean;
}

export function StatCardsGrid({
  items = MOCK_STAT_ITEMS,
  isLoading = false,
  isEmpty = false,
}: StatCardsGridProps) {
  if (isLoading) {
    return <StatCardsGridSkeleton />;
  }

  const displayedItems = isEmpty
    ? items.map((item) => ({
        ...item,
        value: item.id === "volume" ? "$0" : "0",
        subtext: "No active activity",
      }))
    : items;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {displayedItems.map((item) => (
        <StatCard key={item.id} item={item} />
      ))}
    </div>
  );
}
