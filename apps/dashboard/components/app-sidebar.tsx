"use client";

import * as React from "react";
import { 
  LayoutDashboard, 
  FileText, 
  FileCheck, 
  Users, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  Plus, 
  ShieldCheck, 
  X, 
  Menu, 
  ChevronRight, 
  Sparkles,
  Search,
  Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeVariant?: "default" | "warning" | "success";
}

const mainNavItems: NavItem[] = [
  { title: "Dashboard", href: "#", icon: LayoutDashboard },
  { title: "Contracts", href: "#contracts", icon: FileText, badge: "14", badgeVariant: "warning" },
  { title: "Templates", href: "#templates", icon: FileCheck, badge: "New", badgeVariant: "success" },
  { title: "Clients & Signers", href: "#clients", icon: Users },
  { title: "Analytics", href: "#analytics", icon: BarChart3 },
];

const secondaryNavItems: NavItem[] = [
  { title: "Settings", href: "#settings", icon: Settings },
  { title: "Help & Support", href: "#support", icon: HelpCircle },
];

interface SidebarContentProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
  onCloseMobile?: () => void;
}

function SidebarContent({ activeItem, setActiveItem, onCloseMobile }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border select-none">
      {/* Brand Header */}
      <div className="p-4 sm:p-5 flex items-center justify-between border-b border-sidebar-border/60">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-foreground text-background flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-base tracking-tight leading-none text-foreground">
              Fast E-Contract
            </div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Workspace Active
            </div>
          </div>
        </div>

        {/* Mobile close button inside sidebar */}
        {onCloseMobile && (
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
            onClick={onCloseMobile}
          >
            <X className="w-5 h-5" />
            <span className="sr-only">Close sidebar</span>
          </Button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-6">
        <div>
          <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            Main Menu
          </div>
          <nav className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.title;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => {
                    setActiveItem(item.title);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn("w-4 h-4 transition-transform duration-200 group-hover:scale-105", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                    <span>{item.title}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        "text-[11px] px-2 py-0.5 rounded-full font-bold tracking-tight",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : item.badgeVariant === "warning"
                          ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
                          : item.badgeVariant === "success"
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
            Preferences & Support
          </div>
          <nav className="space-y-1">
            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.title;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => {
                    setActiveItem(item.title);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 transition-transform group-hover:scale-105" />
                    <span>{item.title}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Free Access Period Alert Card */}
        <div className="p-4 rounded-2xl bg-secondary/80 border border-border/80 relative overflow-hidden space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <Sparkles className="w-3.5 h-3.5 text-foreground/80" /> Free Access Period
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            This app is currently free until the next official information release from the company.
          </p>
        </div>
      </div>

      {/* User Profile Footer */}
      <div className="p-3.5 border-t border-sidebar-border/60 bg-sidebar/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-foreground text-background font-bold flex items-center justify-center text-sm shadow-xs flex-shrink-0">
              A
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-foreground truncate">Ashi Jaycob</div>
              <div className="text-xs text-muted-foreground truncate">ashi@fastcontract.io</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}

interface SidebarProps {
  children?: React.ReactNode;
}

export function AppLayout({ children }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState("Dashboard");

  // Prevent background scroll when mobile sidebar drawer is open
  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground transition-colors duration-200">
      {/* Desktop Sidebar (hidden on small screens) */}
      <aside className="hidden lg:block w-64 xl:w-72 flex-shrink-0 fixed inset-y-0 left-0 z-30">
        <SidebarContent activeItem={activeItem} setActiveItem={setActiveItem} />
      </aside>

      {/* Mobile Backdrop & Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Dark Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
            onClick={() => setMobileOpen(false)}
          />

          {/* Slide-out Drawer Panel */}
          <div className="relative w-80 max-w-[85vw] bg-sidebar h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-300">
            <SidebarContent 
              activeItem={activeItem} 
              setActiveItem={setActiveItem} 
              onCloseMobile={() => setMobileOpen(false)} 
            />
          </div>
        </div>
      )}

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col lg:pl-64 xl:pl-72 min-w-0">
        {/* Top Navbar Header */}
        <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Mobile Menu Button + Title */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden h-9 w-9 rounded-full border-border bg-background"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="w-5 h-5 text-foreground" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>

              <div className="flex items-center gap-2.5">
                <div className="lg:hidden h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-xs">
                  <ShieldCheck className="w-4.5 h-4.5" />
                </div>
                <span className="font-bold text-base sm:text-lg tracking-tight">Fast E-Contract</span>
              </div>
            </div>

            {/* Quick Search Bar */}
            <div className="hidden md:flex flex-1 max-w-sm relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search contracts, signers, IDs..."
                className="w-full pl-9 pr-4 py-1.5 text-sm rounded-full bg-secondary/50 border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
              />
            </div>

            {/* Action Items */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-foreground"></span>
              </Button>

              <div className="hidden lg:block">
                <ThemeToggle />
              </div>

              <Button className="gap-2 rounded-full shadow-sm text-xs sm:text-sm px-3.5 sm:px-4">
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Contract</span>
                <span className="sm:hidden">New</span>
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
