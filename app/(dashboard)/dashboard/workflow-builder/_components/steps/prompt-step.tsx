"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useDraftWorkflow, workflowCalls } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dice2, Loader2, Sparkles, Wand2, CheckCircle2, AlertCircle } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function PromptStep() {
  const { prompt, setPrompt, setDraftResponse, goToStep } = useWorkflowPipelineStore();
  const draftMutation = useDraftWorkflow();
  const [isLoading, setIsLoading] = useState(false);
  const [isPolling, setIsPolling] = useState(false);
  const [pollingStatus, setPollingStatus] = useState<string>("PENDING");
  const [pollingError, setPollingError] = useState<string | null>(null);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startPolling = async (draftId: string) => {
    setIsPolling(true);
    setPollingStatus("PENDING");
    setPollingError(null);

    const poll = async () => {
      try {
        const response = await workflowCalls.getDraftStatus(draftId);
        
        if (response.success) {
          setPollingStatus(response.status);
          
          if (response.status === "COMPLETED" || response.status === "DRAFTED") {
            if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
            setIsPolling(false);
            
            const draftData = response.draft;
            if (!draftData) {
              toast.error("Draft completed but no data returned");
              setIsLoading(false);
              return;
            }
            
            setDraftResponse(draftData);
            toast.success("Blueprint generated successfully");
            goToStep("BLUEPRINT");
            setIsLoading(false);
          } else if (response.status === "FAILED") {
            if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
            setIsPolling(false);
            setPollingError(response.error || "Draft generation failed");
            setIsLoading(false);
            toast.error(response.error || "Draft generation failed");
          }
        }
      } catch (error: any) {
        if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
        setIsPolling(false);
        setIsLoading(false);
        setPollingError(error.message || "Polling failed");
        toast.error("Failed to check draft status");
      }
    };

    // Initial poll
    await poll();
    
    // Set up interval if still pending
    pollIntervalRef.current = setInterval(poll, 3000);
  };

  const handleGenerate = async () => {
    if (prompt.length < 10) {
      toast.error("Please enter a more detailed objective (at least 10 characters)");
      return;
    }

    setIsLoading(true);
    try {
      const response = await draftMutation.mutateAsync({
        tenantId: "e29b41d4-a716-4466-5544-000000000001",
        prompt,
      });

      if (response.success && response.draftId) {
        toast.info("Drafting initiated. Please wait...");
        await startPolling(response.draftId);
      } else {
        setIsLoading(false);
        toast.error(response.message || "Failed to initiate drafting");
      }
    } catch (error: any) {
      setIsLoading(false);
      toast.error(error.message || "An error occurred");
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-8 bg-background">
      <Card className="max-w-2xl w-full border-border/40 shadow-sm rounded-xl py-8">
        <CardHeader className="text-center space-y-4 pb-10">
          <CardTitle
            className="text-2xl flex justify-center items-center space-x-2 font-semibold tracking-tight text-foreground group"
          >
            <Dice2 className="w-5 h-5 text-primary transition-transform" />
            <span>Workflow Objective</span>
          </CardTitle>
          <CardDescription className="text-sm font-medium opacity-70">
            Describe the mission you want your AI agents to perform.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="relative">
            <Textarea
              placeholder="e.g. Research SaaS startups on LinkedIn, draft personalized outreach emails, and log details to my CRM..."
              className={cn(
                "min-h-[220px] text-base p-6 bg-muted/20 border-transparent focus:border-primary/20",
                "focus:ring-2 focus:ring-primary/5 transition-all resize-none font-medium leading-relaxed rounded-xl shadow-inner antialiased"
              )}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
            />
            <div className="absolute bottom-4 right-4 text-[10px] font-bold text-muted-foreground opacity-50 uppercase tracking-widest">
              {prompt.length} / 500
            </div>
            </div>

          <div className="grid grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-xl border border-border/40 bg-muted/10 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold text-[11px] uppercase tracking-wider">
                <Wand2 className="w-4 h-4" />
                Context is key
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                Specify the outcome, the platforms, and any required tools for the best results.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-border/40 bg-muted/10 space-y-2">
              <div className="flex items-center gap-2 text-foreground/70 font-bold text-[11px] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                What to expect
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                Your input will be analyzed and translated into a multi-agent execution blueprint.
              </p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-6">
          <Button
            className="w-full h-12 text-sm font-semibold gap-2 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]"
            onClick={handleGenerate}
            disabled={isLoading || prompt.length < 10}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isPolling ? "Drafting..." : "Initiating..."}
              </>
            ) : (
              "Generate Blueprint"
            )}
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={isPolling} onOpenChange={(open) => {
        if (!open && isPolling) {
          if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
          setIsPolling(false);
          setIsLoading(false);
        }
      }}>
        <DialogContent className="sm:max-w-[440px] border-none shadow-2xl bg-card/95 backdrop-blur-xl p-0 overflow-hidden rounded-3xl">
          <div className="h-1.5 w-full bg-primary/10 overflow-hidden relative">
            <div 
              className={cn(
                "h-full bg-gradient-to-r from-primary/40 via-primary to-primary/40 transition-all duration-1000 ease-in-out absolute left-0 top-0",
                pollingStatus === "PENDING" ? "w-full animate-[shimmer_2s_infinite]" : "w-full"
              )}
            />
          </div>

          <div className="p-8 space-y-6">
            <DialogHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-xl font-bold tracking-tight">
                  {pollingStatus === "PENDING" ? "Architecting Workflow" : 
                   pollingStatus === "FAILED" ? "Drafting Failed" : "Blueprint Ready"}
                </DialogTitle>
                <div className={cn(
                  "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  pollingStatus === "PENDING" ? "bg-primary/10 text-primary animate-pulse" : 
                  pollingStatus === "FAILED" ? "bg-destructive/10 text-destructive" : 
                  "bg-green-500/10 text-green-500"
                )}>
                  {pollingStatus === "PENDING" && <Loader2 className="h-3 w-3 animate-spin" />}
                  {pollingStatus}
                </div>
              </div>
              <DialogDescription className="text-sm text-muted-foreground/80 font-medium">
                {pollingStatus === "PENDING" 
                  ? "Our autonomous engine is translating your objective into a multi-agent execution strategy." 
                  : pollingStatus === "FAILED" 
                  ? "We encountered a logic or connection error while building your agents." 
                  : "Drafting complete. Redirecting to your interactive blueprint."}
              </DialogDescription>
            </DialogHeader>

            <div className="relative py-4 flex flex-col items-center justify-center min-h-[160px] bg-muted/20 rounded-2xl border border-border/40 overflow-hidden group">
              {/* Background Glow */}
              <div className={cn(
                "absolute inset-0 opacity-20 blur-3xl transition-colors duration-1000",
                pollingStatus === "PENDING" ? "bg-primary" : 
                pollingStatus === "FAILED" ? "bg-destructive" : "bg-green-500"
              )} />

              {pollingStatus === "PENDING" && (
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-[ping_3s_linear_infinite]" />
                    <div className="absolute inset-2 rounded-full border-2 border-primary/40 animate-[spin_4s_linear_infinite]" />
                    <Sparkles className="h-10 w-10 text-primary animate-pulse" />
                  </div>
                  <div className="mt-6 flex flex-col items-center gap-1">
                    <span className="text-xs font-bold text-foreground/80 uppercase tracking-[0.2em] animate-pulse">
                      Analyzing Capabilities
                    </span>
                    <span className="text-[10px] text-muted-foreground font-medium">
                      Injecting tools & logic constraints...
                    </span>
                  </div>
                </div>
              )}

              {pollingStatus === "FAILED" && (
                <div className="relative z-10 flex flex-col items-center text-center px-6">
                  <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                    <AlertCircle className="h-8 w-8 text-destructive" />
                  </div>
                  <p className="text-sm font-semibold text-foreground mb-1">Engine Error</p>
                  <p className="text-xs text-muted-foreground max-w-[200px]">
                    {pollingError || "The drafting process was interrupted or timed out."}
                  </p>
                  <Button variant="ghost" size="sm" onClick={() => setIsPolling(false)} className="mt-4 hover:bg-destructive/5 text-destructive font-bold text-[10px] uppercase tracking-wider">
                    Dismiss and Re-evalute
                  </Button>
                </div>
              )}

              {pollingStatus === "COMPLETED" && (
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4 scale-up-center">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">Synthesis Successful</p>
                </div>
              )}
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-2.5">
                <span>Agent Orchestration</span>
                <span>{pollingStatus === "PENDING" ? "64%" : "100%"}</span>
              </div>
              <div className="h-1.5 w-full bg-muted/60 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full transition-all duration-700 ease-out",
                    pollingStatus === "PENDING" ? "bg-primary w-[64%] animate-[shimmer_2s_infinite]" : 
                    pollingStatus === "FAILED" ? "bg-destructive w-full" : 
                    "bg-green-500 w-full"
                  )}
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
