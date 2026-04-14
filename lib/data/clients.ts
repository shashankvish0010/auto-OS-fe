import type { Client } from "@/lib/types";

// ============================================================
// Client Mock Data - Single Source of Truth
// ============================================================

export const clients: Client[] = [
  {
    id: "1",
    name: "Acme Corporation",
    email: "contact@acme.com",
    status: "active",
    activeAgents: 5,
    totalWorkflows: 8,
    lastActivity: "2024-01-15T10:30:00Z",
    industry: "Technology",
    plan: "enterprise",
  },
  {
    id: "2",
    name: "TechStart Inc",
    email: "hello@techstart.io",
    status: "active",
    activeAgents: 3,
    totalWorkflows: 4,
    lastActivity: "2024-01-14T15:45:00Z",
    industry: "Software",
    plan: "pro",
  },
  {
    id: "3",
    name: "Global Solutions",
    email: "info@globalsolutions.com",
    status: "pending",
    activeAgents: 0,
    totalWorkflows: 0,
    lastActivity: "2024-01-10T09:00:00Z",
    industry: "Consulting",
    plan: "free",
  },
  {
    id: "4",
    name: "DataFlow Analytics",
    email: "support@dataflow.ai",
    status: "active",
    activeAgents: 8,
    totalWorkflows: 12,
    lastActivity: "2024-01-15T08:20:00Z",
    industry: "Data Science",
    plan: "enterprise",
  },
  {
    id: "5",
    name: "CloudNine Systems",
    email: "team@cloudnine.dev",
    status: "inactive",
    activeAgents: 0,
    totalWorkflows: 12,
    lastActivity: "2023-12-20T14:00:00Z",
    industry: "Cloud Services",
    plan: "pro",
  },
  {
    id: "6",
    name: "InnovateTech Labs",
    email: "labs@innovatetech.co",
    status: "active",
    activeAgents: 12,
    totalWorkflows: 24,
    lastActivity: "2024-01-15T11:15:00Z",
    industry: "R&D",
    plan: "enterprise",
  },
];

// ============================================================
// Client Data Access Functions
// ============================================================

export function getClients(): Client[] {
  return clients;
}

export function getClientById(id: string): Client | undefined {
  return clients.find((client) => client.id === id);
}

export function getClientsByStatus(status: Client["status"]): Client[] {
  return clients.filter((client) => client.status === status);
}

export function getActiveClientsCount(): number {
  return clients.filter((client) => client.status === "active").length;
}

export function getTotalAgentsCount(): number {
  return clients.reduce((total, client) => total + client.activeAgents, 0);
}
