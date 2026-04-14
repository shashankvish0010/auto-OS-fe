import { useMutation } from "@tanstack/react-query";
import { workflowCalls } from "./workflow.calls";
import { 
  DraftWorkflowRequest, 
  CommitWorkflowRequest, 
  VerifyWorkflowRequest, 
  LaunchWorkflowRequest,
  ResolveActionRequest
} from "@/lib/types/api";

// ============================================================
// Workflow TanStack Query Hooks
// ============================================================

/**
 * Hook for translating a plain-English objective into a draft graph.
 */
export const useDraftWorkflow = () => {
  return useMutation({
    mutationFn: (payload: DraftWorkflowRequest) => workflowCalls.draft(payload),
  });
};

/**
 * Hook for committing a draft blueprint to the database.
 */
export const useCommitWorkflow = () => {
  return useMutation({
    mutationFn: (payload: CommitWorkflowRequest) => workflowCalls.commit(payload),
  });
};

/**
 * Hook for verifying the soundness of a saved workflow version.
 */
export const useVerifyWorkflow = () => {
  return useMutation({
    mutationFn: (payload: VerifyWorkflowRequest) => workflowCalls.verify(payload),
  });
};

/**
 * Hook for enqueuing a workflow for durable execution.
 */
export const useLaunchWorkflow = () => {
  return useMutation({
    mutationFn: (payload: LaunchWorkflowRequest) => workflowCalls.launch(payload),
  });
};

/**
 * Hook for submitting an OTP code to resolve a pending workflow action.
 */
export const useResolveWorkflowAction = () => {
  return useMutation({
    mutationFn: (payload: ResolveActionRequest) => workflowCalls.resolveAction(payload),
  });
};
