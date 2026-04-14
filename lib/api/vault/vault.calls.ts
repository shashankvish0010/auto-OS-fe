import { apiClient } from "../client";
import {
  StoreCredentialRequest,
  StoreCredentialResponse,
  VerifyCredentialRequest,
  VerifyCredentialTriggerResponse,
  VerifyCredentialResponse,
  GetActionResponse,
  ApiResponse
} from "@/lib/types/api";

// ============================================================
// Vault API Calls
// ============================================================

export const vaultCalls = {
  /**
   * Securely stores a platform credential for the tenant.
   */
  storeCredential: async (payload: StoreCredentialRequest): Promise<ApiResponse<StoreCredentialResponse>> => {
    return apiClient.post("/vault/credentials", { ...payload, tenantId: "e29b41d4-a716-4466-5544-000000000001" });
  },

  /**
   * Kicks off an async verify job. Returns immediately with a jobId to poll.
   */
  verifyCredential: async (payload: VerifyCredentialRequest): Promise<VerifyCredentialTriggerResponse> => {
    const response = await apiClient.post("/vault/credentials/verify", payload);
    return response as unknown as VerifyCredentialTriggerResponse;
  },

  /**
   * Polls the result of a verify job. Returns PENDING, VERIFIED, OTP_REQUIRED, FAILED, or NO_CREDENTIAL.
   */
  pollVerifyJob: async (jobId: string): Promise<VerifyCredentialResponse> => {
    const response = await apiClient.get(`/vault/credentials/verify/${jobId}`);
    return response as unknown as VerifyCredentialResponse;
  },

  /**
   * Fetches the current status of a pending vault action (e.g. OTP_REQUIRED).
   */
  getAction: async (actionId: string): Promise<GetActionResponse> => {
    const response = await apiClient.get(`/vault/actions/${actionId}`);
    return response as unknown as GetActionResponse;
  },
};
