import type { ActivityItem } from "@/lib/types";

// ============================================================
// Activity Mock Data - Single Source of Truth
// ============================================================

export const activities: ActivityItem[] = [
  {
    id: "act-1",
    type: "deployment",
    action: "deployed",
    description: "Support Agent v2.1 deployed to production",
    timestamp: "2024-01-15T08:00:00Z",
    user: "John Doe",
    metadata: { version: "2.1.0", environment: "production" },
  },
  {
    id: "act-2",
    type: "workflow",
    action: "completed",
    description: "Customer Support Automation workflow completed 145 runs",
    timestamp: "2024-01-15T10:30:00Z",
    metadata: { runsCompleted: 145, successRate: 98.5 },
  },
  {
    id: "act-3",
    type: "client",
    action: "updated",
    description: "Acme Corporation settings updated",
    timestamp: "2024-01-15T09:15:00Z",
    user: "Jane Smith",
  },
  {
    id: "act-4",
    type: "output",
    action: "generated",
    description: "Weekly Support Report generated successfully",
    timestamp: "2024-01-15T06:00:00Z",
    metadata: { outputId: "out-1", size: "2.4 MB" },
  },
  {
    id: "act-5",
    type: "deployment",
    action: "failed",
    description: "Invoice Processor Test deployment failed",
    timestamp: "2024-01-15T07:30:00Z",
    user: "Tom Brown",
    metadata: { error: "Configuration validation failed" },
  },
  {
    id: "act-6",
    type: "workflow",
    action: "paused",
    description: "Lead Qualification Bot workflow paused",
    timestamp: "2024-01-14T16:00:00Z",
    user: "Mike Johnson",
  },
  {
    id: "act-7",
    type: "client",
    action: "created",
    description: "New client Global Solutions onboarded",
    timestamp: "2024-01-10T09:00:00Z",
    user: "Sarah Wilson",
  },
  {
    id: "act-8",
    type: "system",
    action: "maintenance",
    description: "Scheduled system maintenance completed",
    timestamp: "2024-01-14T02:00:00Z",
  },
  {
    id: "act-9",
    type: "deployment",
    action: "deployed",
    description: "Security Monitor v4.2 deployed to production",
    timestamp: "2024-01-12T16:00:00Z",
    user: "Alice Chen",
    metadata: { version: "4.2.0", environment: "production" },
  },
  {
    id: "act-10",
    type: "output",
    action: "failed",
    description: "Failed Invoice Batch output generation failed",
    timestamp: "2024-01-15T07:45:00Z",
    metadata: { outputId: "out-6", error: "Source data unavailable" },
  },
];

// ============================================================
// Activity Data Access Functions
// ============================================================

export function getActivities(): ActivityItem[] {
  return activities;
}

export function getRecentActivities(limit: number = 10): ActivityItem[] {
  return [...activities]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit);
}

export function getActivitiesByType(type: ActivityItem["type"]): ActivityItem[] {
  return activities.filter((activity) => activity.type === type);
}

export function getActivitiesByUser(user: string): ActivityItem[] {
  return activities.filter((activity) => activity.user === user);
}

export function getActivitiesAfterDate(date: Date): ActivityItem[] {
  return activities.filter((activity) => new Date(activity.timestamp) > date);
}
