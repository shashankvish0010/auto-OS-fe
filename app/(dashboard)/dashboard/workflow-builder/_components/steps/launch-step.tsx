"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useLaunchWorkflow } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Loader2, Sparkles, AlertCircle, PlayCircle, ShieldCheck, ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function LaunchStep() {
  const {
    versionId,
    setRunId,
    goToStep,
    nodes,
    prompt,
    draftName,
    isReviewMode,
    setRunStatus,
    isVerified
  } = useWorkflowPipelineStore();

  const launchMutation = useLaunchWorkflow();
  const [isLoading, setIsLoading] = useState(false);

  const handleLaunch = async () => {
    if (isReviewMode) {
      setIsLoading(true);
      setTimeout(() => {
        setRunId("mock-run-789");
        setRunStatus({
          runId: "mock-run-789",
          status: "RUNNING",
          activeAgent: "Market Insider",
          currentStep: 1,
          totalSteps: 4,
          lastOutput: "Initializing competitor ad hunt via Winning Hunter..."
        } as any);
        toast.success("Launch sequenced (Review Mode)");
        goToStep("MONITOR");
        setIsLoading(false);
      }, 1500);
      return;
    }

    if (!isVerified) {
      toast.error("Workflow integrity not confirmed. Verification required.");
      goToStep("VERIFY");
      return;
    }

    setIsLoading(true);
    try {
      const response = await launchMutation.mutateAsync({
        tenantId: "e29b41d4-a716-4466-5544-000000000001",
        workflowVersionId: versionId!,
        mode: "SINGLE_RUN",
        inputs: { prompt },
      });

      if (response.success) {
        setRunId((response.runId || response.data?.runId) as string);
        toast.success("Durable Launch Sequenced");
        goToStep("MONITOR");
      } else {
        toast.error(response.message || "Launch failed");
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-8 bg-background relative">
      {/* Sublte Back Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-8 left-8 h-8 w-8 text-muted-foreground opacity-40 hover:opacity-100 transition-opacity"
        onClick={() => goToStep("VERIFY")}
      >
        <ChevronLeft className="w-4 h-4" />
      </Button>

      <Card className="max-w-2xl w-full border-border/40 shadow-sm rounded-xl py-8 overflow-hidden">
        <CardHeader className="text-center space-y-4 pb-10">
          <div className="mx-auto w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 mb-2">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tight text-foreground uppercase">Ready to Deploy</CardTitle>
          <CardDescription className="text-sm font-medium opacity-70 italic font-mono uppercase tracking-widest">{draftName || "Deployment Bundle"}</CardDescription>
        </CardHeader>

        <CardContent className="p-8 space-y-12 px-12">
          <div className="grid grid-cols-2 gap-8 h-full">
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-black tracking-widest text-muted-foreground/70 flex items-center gap-2 italic">
                  <Sparkles className="w-3.5 h-3.5 opacity-40" />
                  Execution Specs
                </span>
                <div className="p-6 bg-muted/20 border-2 border-border/40 rounded-2xl flex flex-col gap-4 font-black text-[12px] uppercase tracking-tighter">
                  <div className="flex justify-between border-b border-border/20 pb-2">
                    <span className="opacity-40">Squad Hub</span>
                    <span className="text-primary italic">{nodes.length} Active Nodes</span>
                  </div>
                  <div className="flex justify-between border-b border-border/20 pb-2">
                    <span className="opacity-40">Environment</span>
                    <span className="text-foreground italic">Isolated Metal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted/10 rounded-2xl p-8 border border-border/40 flex flex-col justify-center items-center text-center space-y-4">
              <Badge variant="outline" className="px-3 py-1 font-bold uppercase text-[9px] tracking-widest border-border/60 text-muted-foreground mb-1">
                Mode: Durable
              </Badge>
              <div className="text-2xl font-bold text-foreground uppercase italic tracking-tighter">Execution Ignition</div>
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight max-w-[140px] leading-relaxed italic opacity-50">
                Self-healing script running on isolated sandbox.
              </p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-6 px-12">
          <Button
            className="w-full h-14 text-sm font-semibold gap-3 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]"
            size="lg"
            onClick={handleLaunch}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Queue Execution"}
            <ChevronRight className="w-4 h-4 opacity-50" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
