import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { getAvailableTools, getModelOptions, defaultCapabilities, agentTemplates } from "@/lib/data";
import { AgentBuilderForm } from "./_components/agent-builder-form";

export const metadata: Metadata = {
  title: "Agent Library",
  description: "Browse and configure AI agent templates",
};

export default function AgentBuilderPage() {
  const tools = getAvailableTools();
  const models = getModelOptions();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Library"
        description="Select and configure pre-designed agent personas or build your own custom entities for use in workflows."
      />

      <AgentBuilderForm
        availableTools={tools}
        modelOptions={models}
        defaultCapabilities={defaultCapabilities}
        templates={agentTemplates}
      />
    </div>
  );
}
