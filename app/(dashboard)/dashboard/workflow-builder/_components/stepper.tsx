"use client";

import { cn } from "@/lib/utils";
import { useWorkflowPipelineStore, PipelineStep } from "@/stores";
import { Check } from "lucide-react";

interface StepConfig {
  id: PipelineStep;
  label: string;
}

const STEPS: StepConfig[] = [
  { id: "PROMPT", label: "Objective" },
  { id: "BLUEPRINT", label: "Blueprint" },
  { id: "COMMIT", label: "Commit" },
  { id: "CREDENTIALS", label: "Connect" },
  { id: "VERIFY", label: "Verify" },
  { id: "LAUNCH", label: "Launch" },
  { id: "MONITOR", label: "Monitor" },
] as const;

export function Stepper() {
  const currentStep = useWorkflowPipelineStore((state) => state.currentStep);
  const goToStep = useWorkflowPipelineStore((state) => state.goToStep);
  const currentIdx = STEPS.findIndex((s) => s.id === currentStep);

  const handleStepClick = (stepId: PipelineStep, idx: number) => {
    // Allow navigating to any step that has been reached or if in Review Mode
    const isReview = useWorkflowPipelineStore.getState().isReviewMode;
    if (isReview || idx <= currentIdx) {
       goToStep(stepId);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-2">
      <div className="flex items-center justify-between w-full relative px-4">
        {/* Background Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-border -translate-y-1/2 mx-8" />
        
        {/* Active Progress Line */}
        <div 
          className="absolute top-1/2 left-0 h-[2px] bg-primary -translate-y-1/2 transition-all duration-700 ease-in-out mx-8"
          style={{ width: `calc(${((currentIdx) / (STEPS.length - 1)) * 100}% - 4rem)` }}
        />

        {STEPS.map((step, idx) => {
          const isActive = step.id === currentStep;
          const isCompleted = idx < currentIdx;
          const isNavigable = useWorkflowPipelineStore.getState().isReviewMode || idx <= currentIdx;

          return (
            <div 
              key={step.id} 
              className={cn(
                "relative z-10 flex flex-col items-center gap-2 group",
                isNavigable ? "cursor-pointer" : "cursor-default opacity-50"
              )}
              onClick={() => handleStepClick(step.id, idx)}
            >
              {/* Milestone Dot */}
              <div
                className={cn(
                  "w-2.5 h-2.5 rounded-full border-2 transition-all duration-500 bg-background",
                  isActive ? "border-primary scale-125 ring-4 ring-primary/10 shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]" : 
                  isCompleted ? "border-primary bg-primary" : 
                  "border-muted-foreground/30",
                  isNavigable && !isActive && "group-hover:border-primary/60 group-hover:scale-110"
                )}
              />
              
              {/* Minimal Label */}
              <span className={cn(
                "text-[10px] font-semibold tracking-tight transition-all duration-300 whitespace-nowrap",
                isActive ? "text-primary opacity-100 translate-y-0" : 
                isCompleted ? "text-foreground opacity-60" : 
                "text-muted-foreground opacity-40 translate-y-1",
                isNavigable && !isActive && "group-hover:text-primary group-hover:opacity-80"
              )}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
