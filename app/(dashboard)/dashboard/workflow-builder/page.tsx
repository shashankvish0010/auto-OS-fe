"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { PromptStep } from "./_components/steps/prompt-step";
import { CommitStep } from "./_components/steps/commit-step";
import { CredentialsStep } from "./_components/steps/credentials-step";
import { VerifyStep } from "./_components/steps/verify-step";
import { LaunchStep } from "./_components/steps/launch-step";
import { MonitorStep } from "./_components/steps/monitor-step";
import { Stepper } from "./_components/stepper";
import { BlueprintStep } from "./_components/steps/blueprint-step";
import { useState, useEffect } from "react";

export default function WorkflowBuilderPage() {
  const currentStep = useWorkflowPipelineStore((state) => state.currentStep);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "PROMPT":
        return <PromptStep />;
      case "BLUEPRINT":
        return <BlueprintStep />;
      case "COMMIT":
        return <CommitStep />;
      case "CREDENTIALS":
        return <CredentialsStep />;
      case "VERIFY":
        return <VerifyStep />;
      case "LAUNCH":
        return <LaunchStep />;
      case "MONITOR":
        return <MonitorStep />;
      default:
        return <PromptStep />;
    }
  };

  return (
    <div className="flex flex-col w-full h-[calc(100vh-4rem)] bg-background">
      {/* Top Stepper Navigation */}
      <div className="border-b bg-card p-3">
        <Stepper />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        {renderCurrentStep()}
      </div>
    </div>
  );
}
