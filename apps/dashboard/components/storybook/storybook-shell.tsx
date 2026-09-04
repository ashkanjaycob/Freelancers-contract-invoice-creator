"use client";

import * as React from "react";
import Link from "next/link";
import {
  Layers,
  Search,
  Monitor,
  Laptop,
  Tablet,
  Smartphone,
  ArrowLeft,
  Sparkles,
  Grid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

import { PrimitivesStories } from "./stories/primitives-stories";
import { MetricCardsStories } from "./stories/metric-cards-stories";
import { ChartsStories } from "./stories/charts-stories";
import { TablesStories } from "./stories/tables-stories";
import { ModalsStories } from "./stories/modals-stories";
import { FeatureModulesStories } from "./stories/feature-modules-stories";
import { SkeletonsStories } from "./stories/skeletons-stories";

type CategoryTab =
  | "all"
  | "primitives"
  | "metrics"
  | "charts"
  | "tables"
  | "modals"
  | "features"
  | "skeletons";

type ViewportWidth = "full" | "laptop" | "tablet" | "mobile";

const CATEGORIES: { id: CategoryTab; label: string; count: string }[] = [
  { id: "all", label: "All Stories", count: "18" },
  { id: "primitives", label: "Primitives & UI", count: "4" },
  { id: "metrics", label: "Metric Cards", count: "3" },
  { id: "charts", label: "Charts", count: "2" },
  { id: "tables", label: "Tables & Data", count: "3" },
  { id: "modals", label: "Modals & Drawers", count: "5" },
  { id: "features", label: "Feature Modules", count: "4" },
  { id: "skeletons", label: "Loading Skeletons", count: "7" },
];

export function StorybookShell() {
  const [activeTab, setActiveTab] = React.useState<CategoryTab>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [viewport, setViewport] = React.useState<ViewportWidth>("full");
  const [showGrid, setShowGrid] = React.useState(false);

  const viewportWidthClass = {
    full: "w-full",
    laptop: "max-w-[1024px] mx-auto border-x border-border shadow-2xl",
    tablet: "max-w-[768px] mx-auto border-x border-border shadow-2xl",
    mobile: "max-w-[390px] mx-auto border-x border-border shadow-2xl",
  }[viewport];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Storybook Command Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Left: Brand & Back */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors pr-3 border-r border-border"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-pink-500/10 text-pink-600 border border-pink-500/20 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-bold tracking-tight">
                  Dashboard Storybook
                </span>
                <span className="px-1.5 py-0.2 rounded text-[10px] font-extrabold uppercase tracking-wider bg-pink-500 text-white whitespace-nowrap shrink-0">
                  Design System
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex items-center flex-1 max-w-xs relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter components or props..."
            className="w-full h-8 pl-8 pr-3 rounded-lg border border-input bg-background text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Right: Viewport Toggles & Theme */}
        <div className="flex items-center gap-1.5">
          {/* Viewport Width Controls */}
          <div className="hidden lg:flex items-center p-0.5 rounded-lg border border-border bg-muted/40 text-muted-foreground mr-1">
            <button
              onClick={() => setViewport("full")}
              className={`p-1.5 rounded-md text-xs cursor-pointer ${
                viewport === "full"
                  ? "bg-background text-foreground shadow-2xs font-semibold"
                  : "hover:text-foreground"
              }`}
              title="Full Width (Desktop)"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport("laptop")}
              className={`p-1.5 rounded-md text-xs cursor-pointer ${
                viewport === "laptop"
                  ? "bg-background text-foreground shadow-2xs font-semibold"
                  : "hover:text-foreground"
              }`}
              title="Laptop (1024px)"
            >
              <Laptop className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport("tablet")}
              className={`p-1.5 rounded-md text-xs cursor-pointer ${
                viewport === "tablet"
                  ? "bg-background text-foreground shadow-2xs font-semibold"
                  : "hover:text-foreground"
              }`}
              title="Tablet (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport("mobile")}
              className={`p-1.5 rounded-md text-xs cursor-pointer ${
                viewport === "mobile"
                  ? "bg-background text-foreground shadow-2xs font-semibold"
                  : "hover:text-foreground"
              }`}
              title="Mobile (390px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowGrid(!showGrid)}
            className={`h-8 px-2 text-xs gap-1 rounded-lg ${
              showGrid ? "bg-muted text-foreground" : ""
            }`}
            title="Toggle Canvas Grid Pattern"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Grid</span>
          </Button>

          <ThemeToggle />
        </div>
      </header>

      {/* Category Navigation Bar */}
      <div className="border-b border-border bg-card/50 px-4 sm:px-6 py-2 overflow-x-auto flex items-center gap-1.5 select-none no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === cat.id
                ? "bg-primary text-primary-foreground shadow-2xs font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full whitespace-nowrap shrink-0 ${
                activeTab === cat.id
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Main Canvas Viewport Area */}
      <main
        className={`flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-300 ${viewportWidthClass}`}
        style={
          showGrid
            ? {
                backgroundImage: `radial-gradient(var(--border) 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }
            : undefined
        }
      >
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Banner */}
          <div className="p-5 rounded-2xl border border-border bg-linear-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fast E-Contract Component Catalog</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                Live Interactive Design System
              </h2>
              <p className="text-xs text-muted-foreground max-w-2xl">
                Explore, test props, and inspect code snippets for every UI
                component across the dashboard.
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <Link href="/login">
                <Button variant="outline" size="sm" className="h-8 text-xs">
                  View Login Page
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="h-8 text-xs">
                  View Register Page
                </Button>
              </Link>
            </div>
          </div>

          {/* Stories Section Rendering based on active tab */}
          {(activeTab === "all" || activeTab === "primitives") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Foundations & Primitives
              </h3>
              <PrimitivesStories />
            </section>
          )}

          {(activeTab === "all" || activeTab === "metrics") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Metrics & KPI Cards
              </h3>
              <MetricCardsStories />
            </section>
          )}

          {(activeTab === "all" || activeTab === "charts") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Charts & Data Visualizations
              </h3>
              <ChartsStories />
            </section>
          )}

          {(activeTab === "all" || activeTab === "tables") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Tables & Data Ledgers
              </h3>
              <TablesStories />
            </section>
          )}

          {(activeTab === "all" || activeTab === "modals") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Modals & Drawers
              </h3>
              <ModalsStories />
            </section>
          )}

          {(activeTab === "all" || activeTab === "features") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Feature Domain Blocks
              </h3>
              <FeatureModulesStories />
            </section>
          )}

          {(activeTab === "all" || activeTab === "skeletons") && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Loading Skeletons
              </h3>
              <SkeletonsStories />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
