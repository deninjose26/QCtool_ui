import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { AppLogo } from "@/components/icons/AppIcons";
import {
  LayoutDashboard,
  Upload,
  History,
  ClipboardCheck,
  Image,
  Users,
  FileBarChart,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Building2,
  UserCog,
  FolderOpen,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const vendorNavItems: NavItem[] = [
  { label: "Dashboard", href: "/vendor", icon: LayoutDashboard },
  { label: "Create Batch", href: "/vendor/create-batch", icon: FolderOpen },
  { label: "Upload", href: "/vendor/upload", icon: Upload },
  { label: "History", href: "/vendor/history", icon: History },
];

const qcNavItems: NavItem[] = [
  { label: "Dashboard", href: "/qc", icon: LayoutDashboard },
  { label: "Tasks", href: "/qc/tasks", icon: ClipboardCheck },
  { label: "Image Viewer", href: "/qc/viewer", icon: Image },
  { label: "History", href: "/qc/history", icon: History },
];

const adminNavItems: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Allocate QC", href: "/admin/allocate", icon: ClipboardCheck },
  { label: "Allocation History", href: "/admin/allocation-history", icon: History },
  { label: "User Management", href: "/admin/users", icon: Users },
  { label: "QC Reports", href: "/admin/reports", icon: FileBarChart },
];

const managerNavItems: NavItem[] = [
  { label: "Dashboard", href: "/manager", icon: LayoutDashboard },
  { label: "Vendor Allocation", href: "/manager/vendor-allocation", icon: Building2 },
  { label: "Monitoring", href: "/manager/monitoring", icon: BarChart3 },
  { label: "Reports", href: "/manager/reports", icon: FileBarChart },
];

const getNavItems = (role: string): NavItem[] => {
  switch (role) {
    case 'vendor': return vendorNavItems;
    case 'qc': return qcNavItems;
    case 'admin': return adminNavItems;
    case 'manager': return managerNavItems;
    default: return [];
  }
};

export const AppSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const navItems = getNavItems(user.role);

  return (
    <aside className={cn(
      "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className={cn(
          "flex items-center h-16 px-4 border-b border-sidebar-border",
          collapsed ? "justify-center" : "justify-between"
        )}>
          {!collapsed && (
            <Link to="/" className="flex items-center gap-3">
              <AppLogo className="h-9 w-9" />
              <div className="flex flex-col">
                <span className="font-bold text-sidebar-foreground text-sm">Purvaj QC</span>
                <span className="text-[10px] text-sidebar-foreground/60 uppercase tracking-wider">
                  {user.role}
                </span>
              </div>
            </Link>
          )}
          {collapsed && <AppLogo className="h-9 w-9" />}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent",
              collapsed && "absolute -right-3 top-6 bg-sidebar border border-sidebar-border rounded-full"
            )}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href || 
              (item.href !== `/${user.role}` && location.pathname.startsWith(item.href));
            
            const linkContent = (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <item.icon className={cn("h-5 w-5 shrink-0", isActive && "text-sidebar-primary")} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );

            if (collapsed) {
              return (
                <Tooltip key={item.href} delayDuration={0}>
                  <TooltipTrigger asChild>
                    {linkContent}
                  </TooltipTrigger>
                  <TooltipContent side="right" className="ml-2">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return linkContent;
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-sidebar-border">
          {!collapsed && (
            <div className="px-3 py-2 mb-2">
              <p className="text-xs text-sidebar-foreground/60">Logged in as</p>
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
            </div>
          )}
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                onClick={logout}
                className={cn(
                  "w-full text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  collapsed ? "px-0 justify-center" : "justify-start"
                )}
              >
                <LogOut className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="ml-3">Logout</span>}
              </Button>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right" className="ml-2">
                Logout
              </TooltipContent>
            )}
          </Tooltip>
        </div>
      </div>
    </aside>
  );
};
