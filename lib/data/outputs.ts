import type { Output } from "@/lib/types";

// ============================================================
// Output Mock Data - Single Source of Truth
// ============================================================

export const outputs: Output[] = [
  {
    id: "out-1",
    name: "Weekly Support Report",
    workflowId: "wf-1",
    workflowName: "Customer Support Automation",
    type: "report",
    status: "completed",
    generatedAt: "2024-01-15T06:00:00Z",
    size: "2.4 MB",
    format: "PDF",
  },
  {
    id: "out-2",
    name: "Data Pipeline Results",
    workflowId: "wf-2",
    workflowName: "Data Pipeline Processing",
    type: "data",
    status: "completed",
    generatedAt: "2024-01-15T11:00:00Z",
    size: "156 MB",
    format: "Parquet",
  },
  {
    id: "out-3",
    name: "Lead Scores Export",
    workflowId: "wf-3",
    workflowName: "Lead Qualification Bot",
    type: "data",
    status: "completed",
    generatedAt: "2024-01-14T16:30:00Z",
    size: "1.2 MB",
    format: "CSV",
  },
  {
    id: "out-4",
    name: "Content Generation Batch",
    workflowId: "wf-4",
    workflowName: "Content Generation Pipeline",
    type: "report",
    status: "processing",
    generatedAt: "2024-01-15T10:00:00Z",
    size: "Pending",
    format: "JSON",
  },
  {
    id: "out-5",
    name: "Security Alert Log",
    workflowId: "wf-6",
    workflowName: "Security Monitoring",
    type: "log",
    status: "completed",
    generatedAt: "2024-01-15T11:15:00Z",
    size: "45 KB",
    format: "JSON",
  },
  {
    id: "out-6",
    name: "Failed Invoice Batch",
    workflowId: "wf-5",
    workflowName: "Invoice Processing",
    type: "notification",
    status: "failed",
    generatedAt: "2024-01-15T07:45:00Z",
    size: "N/A",
    format: "N/A",
  },
  {
    id: "out-7",
    name: "Monthly Analytics Summary",
    workflowId: "wf-2",
    workflowName: "Data Pipeline Processing",
    type: "report",
    status: "completed",
    generatedAt: "2024-01-01T00:00:00Z",
    size: "8.7 MB",
    format: "PDF",
  },
  {
    id: "out-8",
    name: "Customer Feedback Analysis",
    workflowId: "wf-1",
    workflowName: "Customer Support Automation",
    type: "report",
    status: "pending",
    generatedAt: "2024-01-15T12:00:00Z",
    size: "Pending",
    format: "PDF",
  },
];

// ============================================================
// Output Data Access Functions
// ============================================================

export function getOutputs(): Output[] {
  return outputs;
}

export function getOutputById(id: string): Output | undefined {
  return outputs.find((output) => output.id === id);
}

export function getOutputsByStatus(status: Output["status"]): Output[] {
  return outputs.filter((output) => output.status === status);
}

export function getOutputsByWorkflowId(workflowId: string): Output[] {
  return outputs.filter((output) => output.workflowId === workflowId);
}

export function getOutputsByType(type: Output["type"]): Output[] {
  return outputs.filter((output) => output.type === type);
}

export function getCompletedOutputsCount(): number {
  return outputs.filter((output) => output.status === "completed").length;
}

export function getRecentOutputs(limit: number = 5): Output[] {
  return [...outputs]
    .sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime())
    .slice(0, limit);
}
