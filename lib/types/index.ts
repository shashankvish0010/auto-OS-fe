// ============================================================
// Domain Types - Single Responsibility: Type Definitions Only
// ============================================================

import { type LucideIcon } from "lucide-react";


// Base entity with common fields
export interface BaseEntity {
  id: string;
  createdAt?: string;
  updatedAt?: string;
}

// ============================================================
// Status Types
// ============================================================

export type ClientStatus = "active" | "inactive" | "pending";
export type WorkflowStatus = "active" | "paused" | "draft" | "archived";
export type DeploymentStatus = "live" | "deploying" | "failed" | "stopped";
export type OutputStatus = "completed" | "processing" | "failed" | "pending";

export type StatusType = ClientStatus | WorkflowStatus | DeploymentStatus | OutputStatus;

// Status configuration for consistent styling
export interface StatusConfig {
  label: string;
  variant: "success" | "warning" | "destructive" | "secondary" | "default";
}

export const STATUS_CONFIGS: Record<string, StatusConfig> = {
  // Client statuses
  active: { label: "Active", variant: "success" },
  inactive: { label: "Inactive", variant: "secondary" },
  pending: { label: "Pending", variant: "warning" },
  
  // Workflow statuses
  paused: { label: "Paused", variant: "warning" },
  draft: { label: "Draft", variant: "secondary" },
  archived: { label: "Archived", variant: "secondary" },
  
  // Deployment statuses
  live: { label: "Live", variant: "success" },
  deploying: { label: "Deploying", variant: "warning" },
  failed: { label: "Failed", variant: "destructive" },
  stopped: { label: "Stopped", variant: "secondary" },
  
  // Output statuses
  completed: { label: "Completed", variant: "success" },
  processing: { label: "Processing", variant: "warning" },
};

// ============================================================
// Client Types
// ============================================================

export interface Client extends BaseEntity {
  name: string;
  email: string;
  status: ClientStatus;
  activeAgents: number;
  totalWorkflows: number;
  lastActivity: string;
  avatar?: string;
  industry?: string;
  plan?: "free" | "pro" | "enterprise";
}

export interface TeamMember extends BaseEntity {
  name: string;
  email: string;
  role: "owner" | "admin" | "member" | "viewer";
  avatar?: string;
  status: "active" | "pending";
}


// ============================================================
// Workflow Types
// ============================================================

export interface Workflow extends BaseEntity {
  name: string;
  description: string;
  status: WorkflowStatus;
  clientId: string;
  clientName: string;
  lastRun: string;
  runsToday: number;
  successRate: number;
  category?: string;
}

// ============================================================
// Deployment Types
// ============================================================

export interface Deployment extends BaseEntity {
  name: string;
  agentId: string;
  agentName: string;
  status: DeploymentStatus;
  environment: "production" | "staging" | "development";
  version: string;
  deployedAt: string;
  deployedBy: string;
  region?: string;
  url?: string;
}

// ============================================================
// Output Types
// ============================================================

export interface Output extends BaseEntity {
  name: string;
  workflowId: string;
  workflowName: string;
  type: "report" | "data" | "notification" | "log";
  status: OutputStatus;
  generatedAt: string;
  size?: string;
  format?: string;
}

// ============================================================
// Agent Types
// ============================================================

export interface AgentTool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: "data" | "communication" | "analysis" | "integration";
}

export interface AgentCapability {
  id: string;
  name: string;
  enabled: boolean;
}

export interface Agent extends BaseEntity {
  name: string;
  description: string;
  type: string;
  model: string;
  temperature: number;
  maxTokens: number;
  tools: AgentTool[];
  capabilities: AgentCapability[];
  systemPrompt?: string;
}

// ============================================================
// Dashboard Stats Types
// ============================================================

export interface StatItem {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: "increase" | "decrease" | "neutral";
  };
  icon?: string;
}

export interface DashboardStats {
  totalClients: StatItem;
  activeWorkflows: StatItem;
  liveDeployments: StatItem;
  totalOutputs: StatItem;
}

// ============================================================
// Navigation Types
// ============================================================

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  children?: NavItem[];
}


// ============================================================
// Settings Types
// ============================================================

export interface UserSettings {
  theme: "light" | "dark" | "system";
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  language: string;
  timezone: string;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsed: string;
  environment: "production" | "development";
  permissions?: string[];
}


// ============================================================
// Activity Types
// ============================================================

export interface ActivityItem {
  id: string;
  type: "client" | "workflow" | "deployment" | "output" | "system";
  action: string;
  description: string;
  timestamp: string;
  user?: string;
  metadata?: Record<string, unknown>;
}

// ============================================================
// Filter & Sort Types
// ============================================================

export interface FilterOptions<T = string> {
  search?: string;
  status?: T[];
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
