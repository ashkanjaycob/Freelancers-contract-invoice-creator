"use client";

import * as React from "react";
import {
  Search,
  FileCheck,
  SlidersHorizontal,
  Sparkles,
  FilterX,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import {
  MOCK_TEMPLATES,
  TEMPLATE_CATEGORIES,
  TemplateItem,
  TemplateCategory,
  DevControls,
  TemplatesPageSkeleton,
} from "@/components/dashboard";
import {
  TemplateCard,
  TemplatePreviewModal,
} from "@/components/dashboard/templates";

type CategoryFilter = "All" | TemplateCategory;

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<CategoryFilter>("All");
  const [previewTemplate, setPreviewTemplate] = React.useState<TemplateItem | null>(null);

  // Dev Controls
  const [isLoading, setIsLoading] = React.useState(false);
  const [isEmpty, setIsEmpty] = React.useState(false);

  const filteredTemplates = React.useMemo(() => {
    if (isEmpty) return [];

    return MOCK_TEMPLATES.filter((t) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query));

      const matchesCategory =
        selectedCategory === "All" || t.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, isEmpty]);

  // Category counts
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { All: MOCK_TEMPLATES.length };
    TEMPLATE_CATEGORIES.forEach((cat) => {
      counts[cat] = MOCK_TEMPLATES.filter((t) => t.category === cat).length;
    });
    return counts;
  }, []);

  return (
    <AppLayout>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
              <FileCheck className="w-7 h-7 text-primary" />
              Contract Templates
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Browse pre-built templates to create contracts faster. Preview clauses, customize merge fields, and deploy in minutes.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-secondary/60 border border-border/60 font-semibold">
              {MOCK_TEMPLATES.length} Templates
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-secondary/60 border border-border/60 font-semibold">
              {TEMPLATE_CATEGORIES.length} Categories
            </span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="p-4 rounded-2xl border border-border bg-card space-y-3.5 shadow-2xs">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates by name, tag, or keyword..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-secondary/50 border border-border/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none">
            <span className="text-xs font-semibold text-muted-foreground shrink-0 mr-1 hidden sm:inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Category:
            </span>
            {(["All", ...TEMPLATE_CATEGORIES] as CategoryFilter[]).map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold shadow-2xs"
                      : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {cat}
                  <span className="ml-1.5 opacity-60">({categoryCounts[cat] || 0})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <TemplatesPageSkeleton />
        ) : filteredTemplates.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[320px]">
            <div className="w-12 h-12 rounded-2xl bg-secondary/80 text-muted-foreground flex items-center justify-center border border-border/60">
              <FilterX className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="text-base font-semibold text-foreground">
                No matching templates
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isEmpty
                  ? "No templates available. Create a custom template to get started."
                  : "No templates match your current search or category filter."}
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Featured Section */}
            {selectedCategory === "All" && searchQuery === "" && !isEmpty && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Most Popular
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {filteredTemplates
                    .filter((t) => t.isFeatured)
                    .map((template) => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        onPreview={setPreviewTemplate}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* All Templates Grid */}
            <div className="space-y-3">
              {selectedCategory === "All" && searchQuery === "" && !isEmpty && (
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  All Templates
                </h2>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredTemplates
                  .filter((t) => selectedCategory !== "All" || searchQuery !== "" || !t.isFeatured)
                  .map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onPreview={setPreviewTemplate}
                    />
                  ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        isOpen={!!previewTemplate}
        onClose={() => setPreviewTemplate(null)}
      />

      {/* Dev Controls */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isEmpty}
        setIsEmpty={setIsEmpty}
      />
    </AppLayout>
  );
}
