"use client";

import * as React from "react";
import {
  FileCheck,
  Clock,
  Users,
  Star,
  Eye,
  ArrowRight,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TemplateItem, TemplateCategory } from "./../../dashboard/types";

const CATEGORY_COLORS: Record<TemplateCategory, string> = {
  "Services & Dev":
    "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "NDA & Confidentiality":
    "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  "HR & Employment":
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "Sales & Commercial":
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  "Real Estate & Lease":
    "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  Partnerships:
    "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
};

interface TemplateCardProps {
  template: TemplateItem;
  onPreview: (template: TemplateItem) => void;
}

export function TemplateCard({ template, onPreview }: TemplateCardProps) {
  const colorClass =
    CATEGORY_COLORS[template.category] ||
    "bg-muted text-muted-foreground border-border";

  return (
    <div className="group relative p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs hover:shadow-md hover:border-primary/30 transition-all duration-200 flex flex-col justify-between gap-4">
      {/* Featured Badge */}
      {template.isFeatured && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 dark:text-amber-400 border border-amber-500/20 whitespace-nowrap shrink-0">
            <Star className="w-3 h-3" />
            Popular
          </span>
        </div>
      )}

      {/* Top Section */}
      <div className="space-y-3">
        {/* Category Badge */}
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border whitespace-nowrap shrink-0 ${colorClass}`}
        >
          <FileCheck className="w-3 h-3" />
          {template.category}
        </span>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base tracking-tight leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {template.name}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {template.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-secondary/70 text-muted-foreground border border-border/50 whitespace-nowrap shrink-0"
            >
              <Tag className="w-2.5 h-2.5" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Meta Row */}
      <div className="flex items-center gap-4 text-[11px] text-muted-foreground pt-2 border-t border-border/50">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />~{template.estimatedMinutes} min
        </span>
        <span className="flex items-center gap-1">
          <Users className="w-3 h-3" />
          {template.usageCount} uses
        </span>
        <span className="flex items-center gap-1">
          {template.clauses.length} clauses
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPreview(template)}
          className="flex-1 rounded-xl text-xs h-8 gap-1.5 font-semibold"
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </Button>
        <Button
          size="sm"
          className="flex-1 rounded-xl text-xs h-8 gap-1.5 font-semibold"
        >
          Use Template
          <ArrowRight className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}
