"use client";

import React, { useState } from "react";
import type { AgentTool, AgentCapability } from "@/lib/types";
import { AgentBasicInfoCard } from "./agent-basic-info-card";
import { AgentModelConfigCard } from "./agent-model-config-card";
import { AgentToolsCapabilitiesCard } from "./agent-tools-capabilities-card";
import { AgentSystemPromptCard } from "./agent-system-prompt-card";
import { AgentActionsCard } from "./agent-actions-card";
import { toast } from "sonner";

// ============================================================
// AgentBuilderForm Component
// Single Responsibility: Orchestrate agent configuration sub-components
// Satisfies SRP: Acts only as a state container and layout orchestrator
// ============================================================

interface AgentBuilderFormProps {
  availableTools: AgentTool[];
  modelOptions: { id: string; name: string; provider: string; description: string }[];
  defaultCapabilities: AgentCapability[];
  templates: { id: string; name: string; description: string }[];
}

export function AgentBuilderForm({
  availableTools,
  modelOptions,
  defaultCapabilities,
  templates,
}: AgentBuilderFormProps) {
  // State Management
  const [agentName, setAgentName] = useState("");
  const [agentDescription, setAgentDescription] = useState("");
  const [selectedModel, setSelectedModel] = useState("gpt-4");
  const [temperature, setTemperature] = useState([0.7]);
  const [maxTokens, setMaxTokens] = useState([2048]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [capabilities, setCapabilities] = useState(defaultCapabilities);
  const [systemPrompt, setSystemPrompt] = useState("You are a helpful AI assistant.");
  const [isSaving, setIsSaving] = useState(false);

  // Handlers
  const toggleTool = (toolId: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  };

  const toggleCapability = (capId: string) => {
    setCapabilities((prev) =>
      prev.map((cap) =>
        cap.id === capId ? { ...cap, enabled: !cap.enabled } : cap
      )
    );
  };

  const handleSave = async () => {
    if (!agentName.trim()) {
      toast.error("Please enter an agent name");
      return;
    }
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    toast.success("Agent saved successfully");
  };

  const handleTest = () => {
    toast.info("Test mode coming soon!");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Main Configuration (Left & Middle Columns) */}
      <div className="lg:col-span-2 space-y-6">
        <AgentBasicInfoCard
          name={agentName}
          setName={setAgentName}
          description={agentDescription}
          setDescription={setAgentDescription}
          templates={templates}
        />

        <AgentModelConfigCard
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
          modelOptions={modelOptions}
          temperature={temperature}
          setTemperature={setTemperature}
          maxTokens={maxTokens}
          setMaxTokens={setMaxTokens}
        />

        <AgentToolsCapabilitiesCard
          availableTools={availableTools}
          selectedTools={selectedTools}
          toggleTool={toggleTool}
          capabilities={capabilities}
          toggleCapability={toggleCapability}
        />
      </div>

      {/* Sidebar (Right Column) */}
      <div className="space-y-6">
        <AgentSystemPromptCard
          value={systemPrompt}
          onChange={setSystemPrompt}
        />

        <AgentActionsCard
          onSave={handleSave}
          onTest={handleTest}
          isSaving={isSaving}
        />
      </div>
    </div>
  );
}
