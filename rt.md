# Aizen OS: Full Preparation Flow (Mission Control)

This document outlines the strict 7-step sequence required to architect, verify, and launch a durable workflow. **Skipping steps is mathematically blocked by the OS gatekeepers.**

---

### Step 1: Logic Drafting (Architecting)
Translate objective into a structural graph.
- **Endpoint**: `POST /api/v1/workflows/draft`
- **Goal**: Generates a ReactFlow blueprint with feasibility notes.

### Step 2: Blueprint Confirmation (Commit)
Persist the logical configuration to the registry.
- **Endpoint**: `POST /api/v1/workflows/commit`
- **Payload**: Includes nodes, edges, and a `draftName`.

### Step 3: Vault Provisioning (Credential Gatekeeper)
Securely provide credentials for any external services (Reddit, Meta, S3).
- **Endpoint**: `POST /api/v1/vault/credentials`
- **Requirement**: Execution is blocked if required platform keys are missing.

### Step 4: Pre-flight Verification (Compiling)
Compile the ReactFlow draft into a deterministic LangGraph.
- **Endpoint**: `POST /api/v1/workflows/verify`
- **Result**: Validates safety constraints and generates a `langgraphHash`.

### Step 5: Durable Launch (Ignition)
Enqueue the verified workflow for background execution via Trigger.dev.
- **Endpoint**: `POST /api/v1/workflows/launch`
- **Payload**: Includes `workflowVersionId`, `mode`, and session `inputs`.

### Step 6: Runtime Monitoring (Telemetry)
Track real-time progress and agent outputs.
- **Endpoint**: `GET /api/v1/workflows/runs/{{runId}}/status`
- **Polling**: Recommended every 3-5 seconds.

### Step 7: Asset Retrieval (Final Delivery)
Retrieve final output links, articles, and media once status is `COMPLETED`.
- **Endpoint**: `GET /api/v1/workflows/runs/{{runId}}/assets`

---

> [!IMPORTANT]
> **Durable Execution**: Every step in this flow is tracked. If the system fails mid-execution, it can resume from the last successful checkpoint without loss of data.