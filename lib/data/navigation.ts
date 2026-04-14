import { 
  LayoutDashboard, 
  Users, 
  Workflow, 
  Bot, 
  Rocket, 
  FileOutput, 
  Settings,
  Zap
} from "lucide-react";
import type { NavItem } from "@/lib/types";

// ============================================================
// Navigation Configuration - Single Source of Truth
// ============================================================

export const mainNavItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Clients",
    href: "/dashboard/clients",
    icon: Users,
  },
  {
    label: "Workflow Builder",
    href: "/dashboard/workflow-builder",
    icon: Zap,
    badge: "New",
  },
  {
    label: "Agent Library",
    href: "/dashboard/agent-builder",
    icon: Bot,
  },
  {
    label: "Workflows",
    href: "/dashboard/workflows",
    icon: Workflow,
  },
  {
    label: "Deployments",
    href: "/dashboard/deployments",
    icon: Rocket,
  },
  {
    label: "Intelligence Registry",
    href: "/dashboard/outputs",
    icon: FileOutput,
  },
];

export const bottomNavItems: NavItem[] = [
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

// ============================================================
// Navigation Data Access Functions
// ============================================================

export function getMainNavItems(): NavItem[] {
  return mainNavItems;
}

export function getBottomNavItems(): NavItem[] {
  return bottomNavItems;
}

export function getAllNavItems(): NavItem[] {
  return [...mainNavItems, ...bottomNavItems];
}

export function getNavItemByHref(href: string): NavItem | undefined {
  return getAllNavItems().find((item) => item.href === href);
}
