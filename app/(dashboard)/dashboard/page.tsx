"use client";

import { PageHeader, StatCard, DataCard } from "@/components/shared";
import { 
  getActiveClientsCount, 
  getActiveWorkflowsCount, 
  getLiveDeploymentsCount,
  getTotalRunsToday,
} from "@/lib/data";
import { useAllOutputs } from "@/lib/api";
import { Users, Workflow, Rocket, FileOutput, Loader2 } from "lucide-react";
import { RecentActivityList } from "./_components/recent-activity-list";
import { QuickStats } from "./_components/quick-stats";
import { ActivityItem } from "@/lib/types";

// ============================================================
// DashboardPage
// Single Responsibility: Real-time overview of platform status
// ============================================================

export default function DashboardPage() {
  const { data: response, isLoading } = useAllOutputs();
  
  const activeClients = getActiveClientsCount();
  const activeWorkflows = getActiveWorkflowsCount();
  const liveDeployments = getLiveDeploymentsCount();
  const totalRunsToday = getTotalRunsToday();

  const allOutputs = response?.data || [];
  const completedOutputsCount = allOutputs.filter(o => o.run.status === "COMPLETE").length;

  // Map real outputs to recent activities
  const recentActivities: ActivityItem[] = allOutputs
    .slice(0, 5)
    .map(output => ({
      id: output.id,
      type: "output",
      action: "Intelligence Generated",
      description: output.run.workflowVersion.workflow.name,
      timestamp: output.createdAt,
      metadata: { runId: output.runId }
    }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your AI platform."
      />

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Clients"
          value={activeClients}
          icon={Users}
          change={{ value: 12, type: "increase" }}
          description="from last month"
        />
        <StatCard
          title="Active Workflows"
          value={activeWorkflows}
          icon={Workflow}
          change={{ value: 8, type: "increase" }}
          description="from last week"
        />
        <StatCard
          title="Live Deployments"
          value={liveDeployments}
          icon={Rocket}
          change={{ value: 2, type: "increase" }}
          description="new this week"
        />
        <StatCard
          title="Completed Outputs"
          value={isLoading ? "..." : completedOutputsCount}
          icon={FileOutput}
          change={{ value: 4, type: "increase" }}
          description="from telemetry"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DataCard
          title="Live Execution History"
          description="Latest mission intelligence generated"
        >
          {isLoading ? (
            <div className="flex items-center justify-center h-48 opacity-20">
               <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : (
            <RecentActivityList activities={recentActivities} />
          )}
        </DataCard>

        <DataCard
          title="Quick Stats"
          description="Platform performance metrics"
        >
          <QuickStats totalRunsToday={totalRunsToday} />
        </DataCard>
      </div>
    </div>
  );
}
