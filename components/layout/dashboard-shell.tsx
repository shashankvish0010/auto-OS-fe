"use client";

import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/use-sidebar";
import { Sidebar } from "./sidebar";
import { Header } from "./header";

// ============================================================
// DashboardShell Component
// Single Responsibility: Main dashboard layout wrapper
// Composes Sidebar and Header components (Composition over Inheritance)
// ============================================================

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const { isCollapsed, toggle, isLoaded } = useSidebar();

  // Prevent layout shift while loading persisted state
  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <Sidebar isCollapsed={isCollapsed} onToggle={toggle} />
      <Header sidebarCollapsed={isCollapsed} />
      <main
        className={cn(
          "min-h-[calc(100vh-4rem)] p-6 transition-all duration-300",
          isCollapsed ? "ml-16" : "ml-64"
        )}
      >
        {children}
      </main>
    </div>
  );
}
