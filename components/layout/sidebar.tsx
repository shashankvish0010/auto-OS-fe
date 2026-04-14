"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AizenLogo } from "@/components/shared";
import { NavLink } from "./nav-link";
import { getMainNavItems, getBottomNavItems } from "@/lib/data";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ============================================================
// Sidebar Component
// Single Responsibility: Dashboard navigation sidebar
// ============================================================

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const mainNavItems = getMainNavItems();
  const bottomNavItems = getBottomNavItems();

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-sidebar transition-all duration-300",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "flex h-16 items-center border-b px-4",
            isCollapsed && "justify-center px-2"
          )}
        >
          <AizenLogo collapsed={isCollapsed} />
        </div>

        {/* Main Navigation */}
        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="flex flex-col gap-1">
            {mainNavItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                collapsed={isCollapsed}
                badge={item.badge}
              />
            ))}
          </nav>
        </ScrollArea>

        {/* Bottom Navigation */}
        <div className="mt-auto">
          <Separator />
          <div className="px-3 py-4">
            <nav className="flex flex-col gap-1">
              {bottomNavItems.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  collapsed={isCollapsed}
                />
              ))}
            </nav>
          </div>

          {/* Collapse Toggle */}
          <div className="border-t px-3 py-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className={cn(
                "w-full justify-center",
                !isCollapsed && "justify-start"
              )}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  <span>Collapse</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
