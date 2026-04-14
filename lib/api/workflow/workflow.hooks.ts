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
 * This initiates the process and returns a draftId.
 */
export const useDraftWorkflow = () => {
  return useMutation({
    mutationFn: (payload: DraftWorkflowRequest) => workflowCalls.draft(payload),
  });
};

/**
 * Hook for polling the status of a draft process.
 */
export const useDraftStatus = (id: string | null, enabled: boolean = false) => {
  return useMutation({
    mutationKey: ["draftStatus", id],
    mutationFn: () => workflowCalls.getDraftStatus(id!),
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
