import type { Workflow } from "@/lib/types";

// ============================================================
// Workflow Mock Data - Single Source of Truth
// ============================================================

export const workflows: Workflow[] = [
  {
    id: "wf-1",
    name: "Customer Support Automation",
    description: "Automated customer inquiry handling and ticket routing",
    status: "active",
    clientId: "1",
    clientName: "Acme Corporation",
    lastRun: "2024-01-15T10:30:00Z",
    runsToday: 145,
    successRate: 98.5,
    category: "Support",
  },
  {
    id: "wf-2",
    name: "Data Pipeline Processing",
    description: "ETL pipeline for real-time data transformation",
    status: "active",
    clientId: "4",
    clientName: "DataFlow Analytics",
    lastRun: "2024-01-15T11:00:00Z",
    runsToday: 89,
    successRate: 99.2,
    category: "Data",
  },
  {
    id: "wf-3",
    name: "Lead Qualification Bot",
    description: "AI-powered lead scoring and qualification",
    status: "paused",
    clientId: "2",
    clientName: "TechStart Inc",
    lastRun: "2024-01-14T16:00:00Z",
    runsToday: 0,
    successRate: 95.8,
    category: "Sales",
  },
  {
    id: "wf-4",
    name: "Content Generation Pipeline",
    description: "Automated content creation and publishing workflow",
    status: "active",
    clientId: "6",
    clientName: "InnovateTech Labs",
    lastRun: "2024-01-15T09:45:00Z",
    runsToday: 34,
    successRate: 97.1,
    category: "Content",
  },
  {
    id: "wf-5",
    name: "Invoice Processing",
    description: "Automated invoice extraction and processing",
    status: "draft",
    clientId: "1",
    clientName: "Acme Corporation",
    lastRun: "2024-01-10T14:30:00Z",
    runsToday: 0,
    successRate: 0,
    category: "Finance",
  },
  {
    id: "wf-6",
    name: "Security Monitoring",
    description: "Real-time security threat detection and alerting",
    status: "active",
    clientId: "4",
    clientName: "DataFlow Analytics",
    lastRun: "2024-01-15T11:15:00Z",
    runsToday: 256,
    successRate: 99.9,
    category: "Security",
  },
];

// ============================================================
// Workflow Data Access Functions
// ============================================================

export function getWorkflows(): Workflow[] {
  return workflows;
}

export function getWorkflowById(id: string): Workflow | undefined {
  return workflows.find((workflow) => workflow.id === id);
}

export function getWorkflowsByStatus(status: Workflow["status"]): Workflow[] {
  return workflows.filter((workflow) => workflow.status === status);
}

export function getWorkflowsByClientId(clientId: string): Workflow[] {
  return workflows.filter((workflow) => workflow.clientId === clientId);
}

export function getActiveWorkflowsCount(): number {
  return workflows.filter((workflow) => workflow.status === "active").length;
}

export function getTotalRunsToday(): number {
  return workflows.reduce((total, workflow) => total + workflow.runsToday, 0);
}

export function getAverageSuccessRate(): number {
  const activeWorkflows = workflows.filter((wf) => wf.status === "active");
  if (activeWorkflows.length === 0) return 0;
  const totalRate = activeWorkflows.reduce((sum, wf) => sum + wf.successRate, 0);
  return totalRate / activeWorkflows.length;
}
