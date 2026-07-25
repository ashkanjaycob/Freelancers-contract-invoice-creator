import { FileText, Clock, CheckCircle2, TrendingUp } from "lucide-react";
import { StatItem } from "./types";

interface StatCardProps {
  item: StatItem;
}

export function StatCard({ item }: StatCardProps) {
  const renderIcon = () => {
    switch (item.iconType) {
      case "file":
        return <FileText className="w-5 h-5" />;
      case "clock":
        return <Clock className="w-5 h-5" />;
      case "check":
        return <CheckCircle2 className="w-5 h-5" />;
      case "trending":
        return <TrendingUp className="w-5 h-5" />;
    }
  };

  const getIconWrapperStyles = () => {
    switch (item.variant) {
      case "warning":
        return "bg-amber-500/10 text-amber-700 dark:text-amber-300";
      case "success":
        return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
      default:
        return "bg-secondary text-foreground";
    }
  };

  const isPositiveSubtext = item.subtext.startsWith("+") || item.subtext.includes("% completion");

  return (
    <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-2xs transition-all hover:shadow-xs">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {item.title}
        </span>
        <div className={`p-2.5 rounded-xl ${getIconWrapperStyles()}`}>
          {renderIcon()}
        </div>
      </div>
      <div className="mt-4">
        <div className="text-3xl font-extrabold tracking-tight">{item.value}</div>
        <p
          className={`text-xs flex items-center gap-1 mt-1 font-medium ${
            isPositiveSubtext
              ? "text-emerald-700 dark:text-emerald-300"
              : "text-muted-foreground"
          }`}
        >
          {isPositiveSubtext && <TrendingUp className="w-3.5 h-3.5" />}
          {item.subtext}
        </p>
      </div>
    </div>
  );
}
