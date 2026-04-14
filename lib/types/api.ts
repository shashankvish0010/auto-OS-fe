// ============================================================
// API v2 Types - Requests and Responses
// ============================================================

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
  draft?: T;
  errors?: string[];
} & T;

// ------------------------------------------------------------
// Workflow Types
// ------------------------------------------------------------

export interface DraftWorkflowRequest {
  tenantId?: string;
  prompt: string;
}

export type DraftStatus = "PENDING" | "COMPLETED" | "FAILED" | "DRAFTED";

export interface InitiateDraftResponse {
  success: boolean;
  message: string;
  draftId: string;
  status: DraftStatus;
}

export interface DraftWorkflowResponse {
  status: "DRAFTED" | "REJECTED_OS_LIMITS";
  nodes: any[]; // ReactFlow nodes (with data: { name, role, instructions, tools })
  edges: any[]; // ReactFlow edges
  feasibilityNotes: {
    isPossible: boolean;
    warnings: string[];
    requiredInputs: RequiredInput[];
  };
}

export interface DraftStatusResponse {
  success: boolean;
  status: DraftStatus;
  draft: DraftWorkflowResponse | null;
  error: string | null;
}

export interface RequiredInput {
  agentName: string;
  type: "CREDENTIALS";
  platform: string;
  reason?: string;
}

export interface CommitWorkflowRequest {
  tenantId?: string;
  draftName: string;
  reactFlowNodes: any[];
  reactFlowEdges: any[];
}

export interface CommitWorkflowResponse {
  workflowId: string;
  versionId: string;
  credsNeeded: string[];
}

export interface VerifyWorkflowRequest {
  workflowVersionId: string;
}

export interface VerifyWorkflowResponse {
  isValid: boolean;
  langgraphHash: string;
  compilationErrors: string[];
}

export interface LaunchWorkflowRequest {
  tenantId?: string;
  workflowVersionId: string;
  mode?: "SINGLE_RUN" | "AUTONOMOUS_24_7";
  inputs?: Record<string, any>;
}

export interface LaunchWorkflowResponse {
  runId: string;
  externalTaskIdentifier: string;
}

// ------------------------------------------------------------
// Run Types
// ------------------------------------------------------------

export type RunStatus = "PENDING" | "RUNNING" | "PAUSED" | "COMPLETE" | "FAILED";

export interface RunStatusResponse {
  runId: string;
  status: RunStatus;
  progressPercent: number;
  activeAgent: string;
  lastOutput?: string;
  pendingActions: {
    id: string;
    type: string;
    description: string;
  }[];
  timestamp: string;
}

export interface RunOutputResponse {
  result: {
    runId: string;
    tenantId: string;
    globalPrompt: string;
    lastResult: string; // Markdown or JSON string
    error?: string | null;
  };
}

export interface RunAsset {
  id: string;
  type: "IMAGE" | "PDF" | "LINK" | "DOCUMENT";
  url: string;
  externalLinks?: string[];
}

export interface RunAssetsResponse {
  assets: RunAsset[];
}

export interface WorkflowOutputSummary {
  id: string;
  runId: string;
  finalJson: Record<string, any>;
  createdAt: string;
  run: {
    id: string;
    status: RunStatus;
    workflowVersion: {
      workflow: {
        name: string;
      };
    };
  };
}

export interface ResolveActionRequest {
  actionId: string;
  payload: Record<string, any>;
}

// ------------------------------------------------------------
// Vault Types
// ------------------------------------------------------------

export interface StoreCredentialRequest {
  tenantId?: string;
  serviceName: string;
  credential: string;
}

export interface StoreCredentialResponse {
  id: string;
  serviceName: string;
}

export type CredentialVerifyStatus = "VERIFIED" | "OTP_REQUIRED" | "FAILED" | "NO_CREDENTIAL" | "PENDING";
export type ActionStatus = "PENDING" | "RESOLVED" | "FAILED";

export interface VerifyCredentialRequest {
  tenantId: string;
  serviceName: string;
}

// Returned immediately from POST /vault/credentials/verify (~100ms)
export interface VerifyCredentialTriggerResponse {
  success: boolean;
  message: string;
  jobId: string;
  pollUrl: string;
}

// Returned from GET /vault/credentials/verify/:jobId (poll)
export interface VerifyCredentialResponse {
  success: boolean;
  status?: CredentialVerifyStatus;
  message?: string;
  jobId?: string;
  // OTP_REQUIRED fields
  actionId?: string;
  description?: string;
  // FAILED fields
  reason?: string;
}

export interface GetActionResponse {
  success: boolean;
  action?: {
    id: string;
    type: string;
    status: ActionStatus;
    description: string;
    fields: {
      requiredFields: string[];
      serviceName: string;
    };
    createdAt: string;
  };
  message?: string;
}

export interface ResolveActionResponse {
  success: boolean;
  message?: string;
  data?: {
    success: boolean;
    status: CredentialVerifyStatus;
    runId: string | null;
  };
}
