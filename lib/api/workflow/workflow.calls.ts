import { apiClient } from "../client";
import {
  DraftWorkflowRequest,
  DraftWorkflowResponse,
  CommitWorkflowRequest,
  CommitWorkflowResponse,
  VerifyWorkflowRequest,
  VerifyWorkflowResponse,
  LaunchWorkflowRequest,
  LaunchWorkflowResponse,
  ResolveActionRequest,
  ResolveActionResponse,
  ApiResponse
} from "@/lib/types/api";

// ============================================================
// Workflow API Calls
// ============================================================

export const workflowCalls = {
  /**
   * Translates a plain-English objective into a structural ReactFlow-compatible graph.
   */
  draft: async (payload: DraftWorkflowRequest): Promise<ApiResponse<DraftWorkflowResponse>> => {
    return apiClient.post("/workflows/draft", { ...payload, tenantId: "e29b41d4-a716-4466-5544-000000000001" });
  },

  /**
   * Converts the ReactFlow draft into a permanent, versioned record.
   */
  commit: async (payload: CommitWorkflowRequest): Promise<ApiResponse<CommitWorkflowResponse>> => {
    return apiClient.post("/workflows/commit", { ...payload, tenantId: "e29b41d4-a716-4466-5544-000000000001" });
  },

  /**
   * Compiles the workflow version into a LangGraph and validates node connections.
   */
  verify: async (payload: VerifyWorkflowRequest): Promise<ApiResponse<VerifyWorkflowResponse>> => {
    return apiClient.post("/workflows/verify", payload);
  },

  /**
   * Triggers background execution via Trigger.dev.
   */
  launch: async (payload: LaunchWorkflowRequest): Promise<ApiResponse<LaunchWorkflowResponse>> => {
    return apiClient.post("/workflows/launch", { ...payload, tenantId: "e29b41d4-a716-4466-5544-000000000001" });
  },

  /**
   * Submits an OTP code or other payload to resolve a pending vault action.
   */
  resolveAction: async (payload: ResolveActionRequest): Promise<ResolveActionResponse> => {
    const response = await apiClient.post("/workflows/resolve-action", payload);
    return response as unknown as ResolveActionResponse;
  },
};
