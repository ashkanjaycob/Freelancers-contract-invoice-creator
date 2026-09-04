"use client";

import * as React from "react";
import {
  Search,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  Download,
  Trash2,
  Clock,
  XCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { StatusBadge } from "@/components/dashboard";
import { ThemeToggle } from "@/components/theme-toggle";
import { ComponentStoryCard } from "../component-story-card";

export function PrimitivesStories() {
  const [selectedDate, setSelectedDate] = React.useState<string>("2026-09-15");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [btnLoading, setBtnLoading] = React.useState(false);

  return (
    <div className="space-y-6">
      {/* Buttons Showcase */}
      <ComponentStoryCard
        id="buttons"
        title="Button Component"
        category="Primitives"
        tag="Primitive"
        description="Core interactive button with 6 visual variants, 8 responsive sizes, and built-in icon alignment."
        importPath="import { Button } from '@/components/ui/button';"
        codeSnippet={`<Button variant="default" size="default">Primary Action</Button>
<Button variant="outline" size="default">Outline</Button>
<Button variant="secondary" size="default">Secondary</Button>
<Button variant="destructive" size="default">Destructive</Button>
<Button variant="ghost" size="default">Ghost</Button>
<Button variant="link" size="default">Link Action</Button>`}
        controls={
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setBtnLoading(true);
              setTimeout(() => setBtnLoading(false), 1500);
            }}
            className="h-7 text-[11px]"
          >
            {btnLoading ? "Simulating..." : "Test Loading"}
          </Button>
        }
      >
        <div className="space-y-6">
          {/* Variants */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Variants
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="default">Default Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link Style</Button>
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Sizes
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="xs">Extra Small (xs)</Button>
              <Button size="sm">Small (sm)</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large (lg)</Button>
            </div>
          </div>

          {/* With Icons & States */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              States & Icons
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <Button className="gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>New Contract</span>
              </Button>
              <Button variant="outline" className="gap-1.5">
                <Download className="w-3.5 h-3.5" />
                <span>Export PDF</span>
              </Button>
              <Button variant="destructive" className="gap-1.5">
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </Button>
              <Button disabled>Disabled</Button>
              <Button size="icon" variant="outline" aria-label="Search">
                <Search className="w-3.5 h-3.5" />
              </Button>
              <Button size="icon-sm" variant="secondary" aria-label="Next">
                <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </ComponentStoryCard>

      {/* Badges & Statuses */}
      <ComponentStoryCard
        id="status-badges"
        title="Status Badges & Verification Pills"
        category="Primitives"
        tag="Primitive"
        description="Visual indicators reflecting lifecycle states for contracts, clients, and verification levels."
        importPath="import { StatusBadge } from '@/components/dashboard';"
        codeSnippet={`<StatusBadge status="Draft" />
<StatusBadge status="Pending" />
<StatusBadge status="Signed" />
<StatusBadge status="Rejected" />`}
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Contract Statuses
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status="Draft" />
              <StatusBadge status="Pending" />
              <StatusBadge status="Signed" />
              <StatusBadge status="Canceled" />
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Client KYC Verification Statuses
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>KYC Complete</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border bg-blue-500/10 text-blue-600 border-blue-500/20">
                <Zap className="w-3.5 h-3.5" />
                <span>OTP Verified</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border bg-amber-500/10 text-amber-600 border-amber-500/20">
                <Clock className="w-3.5 h-3.5" />
                <span>Pending KYC</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border bg-slate-500/10 text-slate-600 border-slate-500/20">
                <XCircle className="w-3.5 h-3.5" />
                <span>Unverified</span>
              </span>
            </div>
          </div>
        </div>
      </ComponentStoryCard>

      {/* Form Controls & DatePicker */}
      <ComponentStoryCard
        id="form-controls"
        title="Form Inputs & Date Picker"
        category="Primitives"
        tag="Primitive"
        description="Standardized interactive form controls with validation styling, focus rings, and calendar integration."
        importPath="import { DatePicker } from '@/components/ui/date-picker';"
        codeSnippet={`<input className="w-full h-10 px-3 rounded-xl border border-input bg-card text-xs" />
<DatePicker value={selectedDate} onChange={setSelectedDate} />`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">
              Search Input with Icon
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search contracts or clients..."
                className="w-full h-9.5 pl-9 pr-3 rounded-xl border border-input bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">
              Password with Visibility Toggle
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                defaultValue="SecurePass@2026"
                className="w-full h-9.5 pl-9 pr-10 rounded-xl border border-input bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label="Toggle password"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">
              Date Picker Calendar
            </label>
            <DatePicker value={selectedDate} onChange={setSelectedDate} />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">
              Theme Mode Switcher
            </label>
            <div className="flex items-center gap-3 pt-1">
              <ThemeToggle />
              <span className="text-xs text-muted-foreground">
                Click to cycle Light / Dark / System
              </span>
            </div>
          </div>
        </div>
      </ComponentStoryCard>
    </div>
  );
}
