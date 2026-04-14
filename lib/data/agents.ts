import type { Agent, AgentTool, AgentCapability } from "@/lib/types";

// ============================================================
// Agent Tools - Reusable across agents
// ============================================================

export const availableTools: AgentTool[] = [
  {
    id: "tool-1",
    name: "Web Search",
    description: "Search the web for information",
    icon: "Search",
    category: "data",
  },
  {
    id: "tool-2",
    name: "Database Query",
    description: "Query internal databases",
    icon: "Database",
    category: "data",
  },
  {
    id: "tool-3",
    name: "Email Sender",
    description: "Send emails to users",
    icon: "Mail",
    category: "communication",
  },
  {
    id: "tool-4",
    name: "Slack Integration",
    description: "Send messages to Slack channels",
    icon: "MessageSquare",
    category: "communication",
  },
  {
    id: "tool-5",
    name: "Data Analyzer",
    description: "Analyze data and generate insights",
    icon: "BarChart",
    category: "analysis",
  },
  {
    id: "tool-6",
    name: "Document Parser",
    description: "Extract information from documents",
    icon: "FileText",
    category: "analysis",
  },
  {
    id: "tool-7",
    name: "API Connector",
    description: "Connect to external APIs",
    icon: "Plug",
    category: "integration",
  },
  {
    id: "tool-8",
    name: "Webhook Trigger",
    description: "Trigger external webhooks",
    icon: "Webhook",
    category: "integration",
  },
];

// ============================================================
// Agent Capabilities
// ============================================================

export const defaultCapabilities: AgentCapability[] = [
  { id: "cap-1", name: "Natural Language Understanding", enabled: true },
  { id: "cap-2", name: "Context Retention", enabled: true },
  { id: "cap-3", name: "Multi-turn Conversations", enabled: true },
  { id: "cap-4", name: "Code Generation", enabled: false },
  { id: "cap-5", name: "Image Analysis", enabled: false },
  { id: "cap-6", name: "Voice Processing", enabled: false },
];

// ============================================================
// Agent Templates
// ============================================================

export const agentTemplates = [
  {
    id: "template-1",
    name: "Customer Support",
    description: "Handle customer inquiries and support tickets",
    suggestedTools: ["tool-1", "tool-2", "tool-3", "tool-4"],
    suggestedModel: "gpt-4",
  },
  {
    id: "template-2",
    name: "Data Analyst",
    description: "Analyze data and generate reports",
    suggestedTools: ["tool-2", "tool-5", "tool-6"],
    suggestedModel: "gpt-4",
  },
  {
    id: "template-3",
    name: "Sales Assistant",
    description: "Qualify leads and assist with sales",
    suggestedTools: ["tool-1", "tool-2", "tool-3", "tool-7"],
    suggestedModel: "gpt-4",
  },
  {
    id: "template-4",
    name: "Content Creator",
    description: "Generate and edit content",
    suggestedTools: ["tool-1", "tool-6"],
    suggestedModel: "gpt-4",
  },
];

// ============================================================
// Model Options
// ============================================================

export const modelOptions = [
  { id: "gpt-4", name: "GPT-4", provider: "OpenAI", description: "Most capable model" },
  { id: "gpt-4-turbo", name: "GPT-4 Turbo", provider: "OpenAI", description: "Faster, optimized for speed" },
  { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "OpenAI", description: "Cost-effective option" },
  { id: "claude-3-opus", name: "Claude 3 Opus", provider: "Anthropic", description: "Excellent reasoning" },
  { id: "claude-3-sonnet", name: "Claude 3 Sonnet", provider: "Anthropic", description: "Balanced performance" },
];

// ============================================================
// Default Agent Configuration
// ============================================================

export const defaultAgentConfig: Omit<Agent, "id" | "name" | "description"> = {
  type: "conversational",
  model: "gpt-4",
  temperature: 0.7,
  maxTokens: 2048,
  tools: [],
  capabilities: defaultCapabilities,
  systemPrompt: "You are a helpful AI assistant.",
};

// ============================================================
// Agent Data Access Functions
// ============================================================

export function getAvailableTools(): AgentTool[] {
  return availableTools;
}

export function getToolById(id: string): AgentTool | undefined {
  return availableTools.find((tool) => tool.id === id);
}

export function getToolsByCategory(category: AgentTool["category"]): AgentTool[] {
  return availableTools.filter((tool) => tool.category === category);
}

export function getAgentTemplates() {
  return agentTemplates;
}

export function getModelOptions() {
  return modelOptions;
}
