import type { Deployment } from "@/lib/types";

// ============================================================
// Deployment Mock Data - Single Source of Truth
// ============================================================

export const deployments: Deployment[] = [
  {
    id: "dep-1",
    name: "Support Agent v2.1",
    agentId: "agent-1",
    agentName: "Customer Support AI",
    status: "live",
    environment: "production",
    version: "2.1.0",
    deployedAt: "2024-01-15T08:00:00Z",
    deployedBy: "John Doe",
    region: "us-east-1",
    url: "https://support.acme.com/agent",
  },
  {
    id: "dep-2",
    name: "Analytics Bot v1.5",
    agentId: "agent-2",
    agentName: "Data Analytics Assistant",
    status: "live",
    environment: "production",
    version: "1.5.2",
    deployedAt: "2024-01-14T14:30:00Z",
    deployedBy: "Jane Smith",
    region: "eu-west-1",
    url: "https://analytics.dataflow.ai/bot",
  },
  {
    id: "dep-3",
    name: "Sales Assistant Beta",
    agentId: "agent-3",
    agentName: "Lead Qualifier",
    status: "deploying",
    environment: "staging",
    version: "0.9.0",
    deployedAt: "2024-01-15T10:45:00Z",
    deployedBy: "Mike Johnson",
    region: "us-west-2",
  },
  {
    id: "dep-4",
    name: "Content Writer v3.0",
    agentId: "agent-4",
    agentName: "Content Generation AI",
    status: "live",
    environment: "production",
    version: "3.0.1",
    deployedAt: "2024-01-13T09:15:00Z",
    deployedBy: "Sarah Wilson",
    region: "ap-southeast-1",
    url: "https://content.innovatetech.co/writer",
  },
  {
    id: "dep-5",
    name: "Invoice Processor Test",
    agentId: "agent-5",
    agentName: "Invoice Processing Bot",
    status: "failed",
    environment: "development",
    version: "0.5.0",
    deployedAt: "2024-01-15T07:30:00Z",
    deployedBy: "Tom Brown",
    region: "us-east-1",
  },
  {
    id: "dep-6",
    name: "Security Monitor v4.2",
    agentId: "agent-6",
    agentName: "Security Sentinel",
    status: "live",
    environment: "production",
    version: "4.2.0",
    deployedAt: "2024-01-12T16:00:00Z",
    deployedBy: "Alice Chen",
    region: "us-east-1",
    url: "https://security.dataflow.ai/monitor",
  },
  {
    id: "dep-7",
    name: "Legacy Support Agent",
    agentId: "agent-7",
    agentName: "Legacy Support Bot",
    status: "stopped",
    environment: "production",
    version: "1.0.0",
    deployedAt: "2023-06-15T10:00:00Z",
    deployedBy: "System",
    region: "us-east-1",
  },
];

// ============================================================
// Deployment Data Access Functions
// ============================================================

export function getDeployments(): Deployment[] {
  return deployments;
}

export function getDeploymentById(id: string): Deployment | undefined {
  return deployments.find((deployment) => deployment.id === id);
}

export function getDeploymentsByStatus(status: Deployment["status"]): Deployment[] {
  return deployments.filter((deployment) => deployment.status === status);
}

export function getDeploymentsByEnvironment(
  environment: Deployment["environment"]
): Deployment[] {
  return deployments.filter((deployment) => deployment.environment === environment);
}

export function getLiveDeploymentsCount(): number {
  return deployments.filter((deployment) => deployment.status === "live").length;
}

export function getDeploymentsByAgentId(agentId: string): Deployment[] {
  return deployments.filter((deployment) => deployment.agentId === agentId);
}
