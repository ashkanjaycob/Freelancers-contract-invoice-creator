"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Bell,
  User,
  CreditCard,
  PanelLeftClose,
  PanelLeftOpen,
  Layers,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { NotificationsPopover } from "@/components/dashboard";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeVariant?: "default" | "warning" | "success";
}

const mainNavItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  {
    title: "Contracts",
    href: "/contracts",
    icon: FileText,
    badge: "14",
    badgeVariant: "warning",
  },
  {
    title: "Templates",
    href: "/templates",
    icon: FileCheck,
    badge: "New",
    badgeVariant: "success",
  },
  { title: "Clients & Signers", href: "/clients", icon: Users },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
];

const secondaryNavItems: NavItem[] = [
  {
    title: "Notifications",
    href: "/notifications",
    icon: Bell,
    badge: "3",
    badgeVariant: "warning",
  },
  { title: "User Profile", href: "/profile", icon: User },
  { title: "Billing & Plans", href: "/billing", icon: CreditCard },
  { title: "Settings", href: "/settings", icon: Settings },
  { title: "Help & Support", href: "/help", icon: HelpCircle },
  {
    title: "Component Library",
    href: "/storybook",
    icon: Layers,
    badge: "Dev",
    badgeVariant: "success",
  },
  {
    title: "Sign In / Out",
    href: "/login",
    icon: LogIn,
  },
];

interface SidebarContentProps {
  onCloseMobile?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

function SidebarContent({
  onCloseMobile,
  isCollapsed = false,
  onToggleCollapse,
}: SidebarContentProps) {
  const pathname = usePathname();

  const checkIsActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "";
    }
    if (href.startsWith("/")) {
      return pathname?.startsWith(href);
    }
    return false;
  };

  return (
    <div className="h-full flex flex-col justify-between select-none overflow-hidden">
      {/* Brand Header */}
      <div
        className={cn(
          "h-16 flex items-center border-b border-sidebar-border/60 transition-all duration-300",
          isCollapsed ? "px-0 justify-center" : "px-4 sm:px-5 justify-between"
        )}
      >
        {isCollapsed ? (
          <div className="flex items-center gap-2">
            <Link
              href="/"
              title="Fast E-Contract Workspace"
              className="h-9 w-9 rounded-2xl bg-foreground text-background flex items-center justify-center font-bold text-base shadow-xs"
            >
              <ShieldCheck className="w-5 h-5" />
            </Link>
            {onToggleCollapse && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleCollapse}
                title="Expand Sidebar"
                className="hidden lg:flex h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              >
                <PanelLeftOpen className="w-4.5 h-4.5" />
                <span className="sr-only">Expand Sidebar</span>
              </Button>
            )}
          </div>
        ) : (
          <>
            <Link href="/" className="flex items-center gap-3 min-w-0">
              <div className="h-9 w-9 rounded-2xl bg-foreground text-background flex items-center justify-center font-bold text-base shadow-xs shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-base tracking-tight leading-tight truncate">
                  Fast E-Contract
                </span>
                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                  Workspace
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-1">
              {onToggleCollapse && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onToggleCollapse}
                  title="Collapse Sidebar"
                  className="hidden lg:flex h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                >
                  <PanelLeftClose className="w-4.5 h-4.5" />
                  <span className="sr-only">Collapse Sidebar</span>
                </Button>
              )}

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
          </>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-6 scrollbar-none">
        <div>
          <nav className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = checkIsActive(item.href);

              if (isCollapsed) {
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    title={item.title}
                    onClick={() => {
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={cn(
                      "flex items-center justify-center h-10 w-10 mx-auto rounded-xl transition-all duration-200 group relative",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    )}
                  >
                    <Icon className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110" />
                    {item.badge && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-sidebar" />
                    )}
                  </Link>
                );
              }

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => {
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
                    <Icon
                      className={cn(
                        "w-4 h-4 transition-transform duration-200 group-hover:scale-105",
                        isActive
                          ? "text-primary-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    />
                    <span>{item.title}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        "text-[11px] px-2 py-0.5 rounded-full font-bold tracking-tight whitespace-nowrap shrink-0",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : item.badgeVariant === "warning"
                          ? "bg-amber-500/10 dark:text-amber-300 border border-amber-500/20"
                          : item.badgeVariant === "success"
                          ? "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <nav className="space-y-1">
            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = checkIsActive(item.href);

              if (isCollapsed) {
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    title={item.title}
                    onClick={() => {
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={cn(
                      "flex items-center justify-center h-10 w-10 mx-auto rounded-xl transition-all duration-200 group relative",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    )}
                  >
                    <Icon className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110" />
                  </Link>
                );
              }

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => {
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
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Pinned Section */}
      <div
        className={cn(
          "border-t border-sidebar-border/60 bg-sidebar/50 mt-auto transition-all duration-300",
          isCollapsed ? "p-2 flex flex-col items-center gap-3" : "p-3.5 space-y-3"
        )}
      >
        {/* Free Access Period Alert Card */}
        {!isCollapsed && (
          <div className="p-3.5 rounded-2xl bg-secondary/80 border border-border/80 relative overflow-hidden space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Sparkles className="w-3.5 h-3.5 text-foreground/80" /> Free Access
              Period
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This app is currently free until the next official information
              release from the company.
            </p>
          </div>
        )}

        {/* User Profile Footer */}
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2 py-1">
            <Link
              href="/profile"
              title="Ashi Jaycob (ashi@fastcontract.io)"
              className="w-9 h-9 rounded-full bg-foreground text-background font-bold flex items-center justify-center text-sm shadow-xs group-hover:scale-105 transition-transform"
            >
              A
            </Link>
            <ThemeToggle />
          </div>
        ) : (
          <div className="flex items-center justify-between pt-0.5">
            <Link
              href="/profile"
              className="flex items-center gap-3 min-w-0 group hover:opacity-90 transition-opacity cursor-pointer"
            >
              <div className="w-8.5 h-8.5 rounded-full bg-foreground text-background font-bold flex items-center justify-center text-sm shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                A
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-foreground truncate group-hover:underline">
                  Ashi Jaycob
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  ashi@fastcontract.io
                </div>
              </div>
            </Link>
            <div className="flex items-center gap-1">
              <ThemeToggle />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SidebarProps {
  children?: React.ReactNode;
}

const SIDEBAR_STORAGE_KEY = "fast_econtract_sidebar_collapsed";

function subscribeSidebar(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("sidebar-toggle", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("sidebar-toggle", callback);
  };
}

function getSidebarSnapshot(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getServerSidebarSnapshot(): boolean {
  return false;
}

export function AppLayout({ children }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);

  // Synchronize with localStorage using useSyncExternalStore (React 18 & 19 recommended pattern)
  // This eliminates hydration mismatches and avoids cascading renders/setState-in-effect warnings.
  const isCollapsed = React.useSyncExternalStore(
    subscribeSidebar,
    getSidebarSnapshot,
    getServerSidebarSnapshot
  );

  const toggleCollapse = React.useCallback(() => {
    try {
      const current = getSidebarSnapshot();
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(!current));
      window.dispatchEvent(new Event("sidebar-toggle"));
    } catch {
      // Ignore write errors
    }
  }, []);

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
    <div className="min-h-screen bg-background text-foreground flex antialiased">
      {/* Desktop Sidebar (Fixed Left with Collapsible Width) */}
      <aside
        className={cn(
          "hidden lg:flex flex-col border-r border-sidebar-border bg-sidebar fixed inset-y-0 left-0 z-30 transition-all duration-300 ease-in-out",
          isCollapsed ? "w-20" : "w-64 xl:w-72"
        )}
      >
        <SidebarContent
          isCollapsed={isCollapsed}
          onToggleCollapse={toggleCollapse}
        />
      </aside>

      {/* Mobile Sidebar Overlay + Slide-over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Container */}
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-sidebar border-r border-sidebar-border shadow-2xl animate-in slide-in-from-left duration-200 flex flex-col">
            <SidebarContent onCloseMobile={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Container Area */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out",
          isCollapsed ? "lg:pl-20" : "lg:pl-64 xl:pl-72"
        )}
      >
        {/* Top Navbar Header */}
        <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-4">
            {/* Mobile Menu Button + Search Bar at Start */}
            <div className="flex items-center gap-2.5 sm:gap-3 flex-1 max-w-md">
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden h-9 w-9 rounded-xl border-border bg-background shrink-0"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="w-5 h-5 text-foreground" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>

              {/* Quick Search Bar at Start */}
              <div className="flex-1 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search contracts, signers, IDs..."
                  className="w-full pl-9 pr-4 py-1.5 text-sm rounded-xl bg-secondary/50 border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
                />
              </div>
            </div>

            {/* Action Items */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setPopoverOpen(!popoverOpen)}
                  className="relative text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <Bell className="w-4.5 h-4.5" />
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-background shadow-2xs">
                    3
                  </span>
                </Button>

                <NotificationsPopover
                  isOpen={popoverOpen}
                  onClose={() => setPopoverOpen(false)}
                />
              </div>

              <div className="hidden lg:block">
                <ThemeToggle />
              </div>

              <Link href="/contracts/new">
                <Button className="gap-2 rounded-xl shadow-xs text-xs sm:text-sm px-3.5 sm:px-4">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">New Contract</span>
                  <span className="sm:hidden">New</span>
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
