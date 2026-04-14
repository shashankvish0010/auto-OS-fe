import { useQuery, useMutation } from "@tanstack/react-query";
import { runCalls } from "./run.calls";
import { ResolveActionRequest } from "@/lib/types/api";

// ============================================================
// Run TanStack Query Hooks
// ============================================================

/**
 * Hook for polling progress of a workflow run.
 */
export const useRunStatus = (runId: string | null, options?: { enabled?: boolean; refetchInterval?: number }) => {
  return useQuery({
    queryKey: ["runStatus", runId],
    queryFn: () => runCalls.getStatus(runId!),
    enabled: !!runId && options?.enabled !== false,
    refetchInterval: options?.refetchInterval ?? 4000,
  });
};

/**
 * Hook for fetching final artifacts.
 */
export const useRunAssets = (runId: string | null, enabled: boolean) => {
  return useQuery({
    queryKey: ["runAssets", runId],
    queryFn: () => runCalls.getAssets(runId!),
    enabled: !!runId && enabled,
  });
};

/**
 * Hook for fetching final result (markdown/json).
 */
export const useRunOutput = (runId: string | null, enabled: boolean) => {
  return useQuery({
    queryKey: ["runOutput", runId],
    queryFn: () => runCalls.getOutput(runId!),
    enabled: !!runId && enabled,
  });
};

/**
 * Hook for listing all historical outputs.
 */
export const useAllOutputs = () => {
  return useQuery({
    queryKey: ["allOutputs"],
    queryFn: () => runCalls.listOutputs(),
  });
};

/**
 * Hook for resolving a HITL run action.
 */
export const useResolveRunAction = () => {
  return useMutation({
    mutationFn: (payload: ResolveActionRequest) => runCalls.resolveAction(payload),
  });
};
