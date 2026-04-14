// ============================================================
// Centralized Data Layer - Barrel Export
// Single import point for all data modules
// ============================================================

// Clients
export {
  clients,
  getClients,
  getClientById,
  getClientsByStatus,
  getActiveClientsCount,
  getTotalAgentsCount,
} from "./clients";

// Workflows
export {
  workflows,
  getWorkflows,
  getWorkflowById,
  getWorkflowsByStatus,
  getWorkflowsByClientId,
  getActiveWorkflowsCount,
  getTotalRunsToday,
  getAverageSuccessRate,
} from "./workflows";

// Deployments
export {
  deployments,
  getDeployments,
  getDeploymentById,
  getDeploymentsByStatus,
  getDeploymentsByEnvironment,
  getLiveDeploymentsCount,
  getDeploymentsByAgentId,
} from "./deployments";

// Outputs
export {
  outputs,
  getOutputs,
  getOutputById,
  getOutputsByStatus,
  getOutputsByWorkflowId,
  getOutputsByType,
  getCompletedOutputsCount,
  getRecentOutputs,
} from "./outputs";

// Agents
export {
  availableTools,
  defaultCapabilities,
  agentTemplates,
  modelOptions,
  defaultAgentConfig,
  getAvailableTools,
  getToolById,
  getToolsByCategory,
  getAgentTemplates,
  getModelOptions,
} from "./agents";

// Activity
export {
  activities,
  getActivities,
  getRecentActivities,
  getActivitiesByType,
  getActivitiesByUser,
  getActivitiesAfterDate,
} from "./activity";

// Navigation
export {
  mainNavItems,
  bottomNavItems,
  getMainNavItems,
  getBottomNavItems,
  getAllNavItems,
  getNavItemByHref,
} from "./navigation";
