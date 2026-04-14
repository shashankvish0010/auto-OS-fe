import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { 
  DraftWorkflowResponse, 
  RequiredInput, 
  RunStatus, 
  RunStatusResponse,
  RunAssetsResponse 
} from "@/lib/types/api";
import { 
  applyNodeChanges, 
  applyEdgeChanges, 
  addEdge, 
  NodeChange, 
  EdgeChange, 
  Connection, 
  Edge 
} from "@xyflow/react";

// ============================================================
// Workflow Pipeline Store - State Machine
// ============================================================

export type PipelineStep = 
  | "PROMPT"        // Step 1: Input objective
  | "BLUEPRINT"     // Step 2: Edit & Confirm (ReactFlow)
  | "COMMIT"        // Step 3: Name & Save
  | "CREDENTIALS"   // Step 4: Vault entry
  | "VERIFY"        // Step 5: Safety check
  | "LAUNCH"        // Step 6: Trigger enqueuing
  | "MONITOR"       // Step 7: Live tailing

interface WorkflowPipelineStore {
  // Navigation
  currentStep: PipelineStep;
  goToStep: (step: PipelineStep) => void;
  isReviewMode: boolean;
  setReviewMode: (isReview: boolean) => void;
  
  // Step 1: Prompt
  prompt: string;
  setPrompt: (p: string) => void;

  // Step 2: Blueprint (Draft Response)
  draftResponse: DraftWorkflowResponse | null;
  setDraftResponse: (d: DraftWorkflowResponse) => void;
  nodes: any[];
  edges: any[];
  setNodes: (nodes: any[]) => void;
  setEdges: (edges: any[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  updateNodeData: (nodeId: string, newData: any) => void;
  pendingCredentials: RequiredInput[];

  // Step 3: Commit
  draftName: string;
  setDraftName: (name: string) => void;
  workflowId: string | null;
  versionId: string | null;
  setCommitData: (workflowId: string, versionId: string, credsNeeded: string[]) => void;

  // Step 4: Credentials
  provisionedCredentials: string[]; // List of serviceNames
  markCredentialProvisioned: (serviceName: string) => void;

  // Step 5: Verify
  isVerified: boolean;
  verificationHash: string | null;
  setVerificationData: (isValid: boolean, hash: string | null) => void;

  // Step 6/7: Launch & Monitor
  runId: string | null;
  setRunId: (id: string) => void;
  runStatus: RunStatusResponse | null;
  setRunStatus: (status: RunStatusResponse) => void;
  assets: RunAssetsResponse | null;
  setAssets: (a: RunAssetsResponse) => void;

  // Common
  reset: () => void;
}

export const useWorkflowPipelineStore = create<WorkflowPipelineStore>()(
  persist(
    (set, get) => ({
      // Navigation
      currentStep: "PROMPT",
      goToStep: (step) => set({ currentStep: step }),
      isReviewMode: false,
      setReviewMode: (isReviewMode) => set({ isReviewMode }),

      // Step 1: Prompt
      prompt: "",
      setPrompt: (prompt) => set({ prompt }),

      // Step 2: Blueprint
      draftResponse: null,
      nodes: [],
      edges: [],
      pendingCredentials: [],
      setDraftResponse: (draftResponse) => {
        set({ 
          draftResponse,
          nodes: draftResponse.nodes,
          edges: draftResponse.edges,
          pendingCredentials: draftResponse.feasibilityNotes.requiredInputs || []
        });
      },
      setNodes: (nodes) => set({ nodes }),
      setEdges: (edges) => set({ edges }),
      onNodesChange: (changes) => {
        set({
          nodes: applyNodeChanges(changes, get().nodes),
        });
      },
      onEdgesChange: (changes) => {
        set({
          edges: applyEdgeChanges(changes, get().edges),
        });
      },
      onConnect: (connection) => {
        set({
          edges: addEdge(connection, get().edges),
        });
      },
      updateNodeData: (nodeId, newData) => set((state) => ({
        nodes: state.nodes.map((node) => 
          node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
        )
      })),

      // Step 3: Commit
      draftName: "",
      setDraftName: (draftName) => set({ draftName }),
      workflowId: null,
      versionId: null,
      setCommitData: (workflowId, versionId, credsNeeded) => set({ 
        workflowId, 
        versionId,
        pendingCredentials: (credsNeeded || []).map(platform => ({
          agentName: "OS-GATEKEEPER",
          type: "CREDENTIALS",
          platform: platform.toUpperCase(),
          reason: "Required by workflow blueprint"
        }))
      }),

      // Step 4: Credentials
      provisionedCredentials: [],
      markCredentialProvisioned: (serviceName) => set((state) => ({
        provisionedCredentials: [...state.provisionedCredentials, serviceName]
      })),

      // Step 5: Verify
      isVerified: false,
      verificationHash: null,
      setVerificationData: (isVerified, verificationHash) => set({ isVerified, verificationHash }),

      // Step 6/7: Launch & Monitor
      runId: null,
      setRunId: (runId) => set({ runId }),
      runStatus: null,
      setRunStatus: (runStatus) => set({ runStatus }),
      assets: null,
      setAssets: (assets) => set({ assets }),

      // Common

      // Reset
      reset: () => set({
        currentStep: "PROMPT",
        prompt: "",
        draftResponse: null,
        nodes: [],
        edges: [],
        pendingCredentials: [],
        draftName: "",
        workflowId: null,
        versionId: null,
        provisionedCredentials: [],
        isVerified: false,
        verificationHash: null,
        runId: null,
        runStatus: null,
        assets: null,
        isReviewMode: false,
      }),
    }),
    {
      name: "workflow-pipeline-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
