"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useVerifyWorkflow } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Loader2, CheckCircle2, ChevronRight, ChevronLeft, AlertCircle, Cpu, Clipboard, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const VERIFICATION_STEPS = [
  { id: "analyze", label: "Analyze schema" },
  { id: "validate", label: "Agent permissions" },
  { id: "compile", label: "Compile LangGraph" },
  { id: "hash", label: "Safety hash" },
];

export function VerifyStep() {
  const {
    versionId,
    setVerificationData,
    isVerified,
    verificationHash,
    goToStep,
    isReviewMode,
    pendingCredentials
  } = useWorkflowPipelineStore();

  const verifyMutation = useVerifyWorkflow();
  const [isLoading, setIsLoading] = useState(false);
  const [activeWait, setActiveWait] = useState<number>(-1);

  const prevStepId = pendingCredentials.length > 0 ? "CREDENTIALS" : "COMMIT";

  const handleVerify = async () => {
    setIsLoading(true);
    setActiveWait(0);

    const stepInterval = setInterval(() => {
      setActiveWait((prev) => (prev >= VERIFICATION_STEPS.length - 1 ? prev : prev + 1));
    }, 400); // Faster for review mode

    if (isReviewMode) {
      setTimeout(() => {
        setVerificationData(true, "sha256:7f8e9d0a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u");
        toast.success("Verification confirmed (Review Mode)");
        setIsLoading(false);
        clearInterval(stepInterval);
      }, 2000);
      return;
    }

    try {
      const response = await verifyMutation.mutateAsync({
        workflowVersionId: versionId!,
      });

      const isValid = response.isValid || response.data?.isValid;
      if (response.success && isValid) {
        const hash = response.langgraphHash || response.data?.langgraphHash;
        setVerificationData(true, hash || null);
        toast.success("Verification confirmed");
      } else {
        toast.error(response.message || "Verification failed");
        setActiveWait(-1);
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
      setActiveWait(-1);
    } finally {
      setIsLoading(false);
      clearInterval(stepInterval);
    }
  };

  return (
    <div className="h-full overflow-y-auto scrollbar-hide py-12 flex flex-col items-center justify-start bg-background px-6">
      <Card className="max-w-2xl w-full border-border/40 shadow-sm rounded-xl py-8 mb-12">
        <CardHeader className="text-center space-y-4 pb-10 relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-0 left-6 h-8 w-8 text-muted-foreground opacity-40 hover:opacity-100 transition-opacity"
            onClick={() => goToStep(prevStepId)}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="mx-auto w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 mb-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tight text-foreground">Integrity Analysis</CardTitle>
          <CardDescription className="text-sm font-medium opacity-70 italic">Deterministic logic check</CardDescription>
        </CardHeader>

        <CardContent className="space-y-12">
          <div className="flex flex-col gap-6 max-w-sm mx-auto">
            {VERIFICATION_STEPS.map((step, idx) => {
              const isActive = activeWait === idx;
              const isDone = activeWait > idx || isVerified;

              return (
                <div key={step.id} className="fle justifx items-center gap-6">
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-700",
                    isDone ? "bg-primary border-primary text-primary-foreground scale-110 shadow-lg" :
                      isActive ? "border-primary bg-primary/5 animate-pulse scale-105" : "border-border/60 opacity-30"
                  )}>
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Activity className="w-3 h-3 opacity-40" />}
                  </div>
                  <div className="flex flex-col">
                    <span className={cn(
                      "text-[10px] font-black tracking-widest transition-all duration-300 uppercase italic leading-none",
                      isDone ? "text-primary" : isActive ? "text-foreground" : "text-muted-foreground opacity-40"
                    )}>
                      {step.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {isVerified && (
            <div className="p-8 bg-muted/5 border-2 border-primary/10 rounded-3xl space-y-6 animate-in fade-in zoom-in duration-700">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3 text-primary">
                  <Cpu className="w-5 h-5 opacity-60" />
                  <span className="font-extrabold text-[11px] uppercase tracking-widest italic text-primary/80">Logic Graph Verified</span>
                </div>
                <Badge className="font-black uppercase tracking-widest px-4 py-1 bg-primary hover:bg-primary text-white scale-105 border-transparent shadow-sm">
                  Secure
                </Badge>
              </div>

              <div className="space-y-3 px-1">
                <Label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest italic opacity-40 ml-1">Signature Hash</Label>
                <div className="flex items-center gap-4 p-4 bg-muted/10 rounded-2xl border-2 border-dashed border-border/40 transition-all cursor-pointer">
                  <code className="text-[12px] font-mono opacity-80 break-all leading-tight flex-1 text-primary">
                    {verificationHash}
                  </code>
                  <Clipboard className="w-4 h-4 text-muted-foreground opacity-30" />
                </div>
              </div>
            </div>
          )}
        </CardContent>

        <CardFooter className="pt-6 px-12">
          {!isVerified ? (
            <Button
              className="w-full h-12 text-sm font-semibold gap-2 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]"
              onClick={handleVerify}
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ShieldCheck className="w-4 h-4 mr-2" />}
              Run integrity check
            </Button>
          ) : (
            <Button
              className="w-full h-12 text-sm font-semibold gap-2 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]"
              onClick={() => goToStep("LAUNCH")}
            >
              Verification finished
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
