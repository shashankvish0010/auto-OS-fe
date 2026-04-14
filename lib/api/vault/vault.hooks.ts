import { useMutation, useQuery } from "@tanstack/react-query";
import { vaultCalls } from "./vault.calls";
import { StoreCredentialRequest, VerifyCredentialRequest } from "@/lib/types/api";

// ============================================================
// Vault TanStack Query Hooks
// ============================================================

/**
 * Hook for securely storing a platform credential.
 */
export const useStoreCredential = () => {
  return useMutation({
    mutationFn: (payload: StoreCredentialRequest) => vaultCalls.storeCredential(payload),
  });
};

/**
 * Hook for triggering a live login test against the stored credential.
 */
export const useVerifyCredential = () => {
  return useMutation({
    mutationFn: (payload: VerifyCredentialRequest) => vaultCalls.verifyCredential(payload),
  });
};

/**
 * Hook for polling a verify job every 3 seconds while status is PENDING.
 */
export const usePollVerifyJob = (jobId: string | null, enabled: boolean) => {
  return useQuery({
    queryKey: ["verify-job", jobId],
    queryFn: () => vaultCalls.pollVerifyJob(jobId!),
    enabled: enabled && !!jobId,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (status === "PENDING" || status === undefined) return 3000;
      return false;
    },
    staleTime: 0,
  });
};

/**
 * Hook for polling the status of a pending vault action (e.g. OTP_REQUIRED).
 * Polls every 3 seconds while the action is PENDING.
 */
export const useGetAction = (actionId: string | null, enabled: boolean) => {
  return useQuery({
    queryKey: ["vault-action", actionId],
    queryFn: () => vaultCalls.getAction(actionId!),
    enabled: enabled && !!actionId,
    refetchInterval: (query) => {
      const status = query.state.data?.action?.status;
      if (status === "PENDING") return 3000;
      return false;
    },
    staleTime: 0,
  });
};
