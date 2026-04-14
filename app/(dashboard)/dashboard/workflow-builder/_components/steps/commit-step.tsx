"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useCommitWorkflow } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Clipboard, Loader2, Save, ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function CommitStep() {
  const {
    nodes,
    edges,
    draftName,
    setDraftName,
    setCommitData,
    goToStep,
  } = useWorkflowPipelineStore();

  const commitMutation = useCommitWorkflow();
  const [isLoading, setIsLoading] = useState(false);

  const handleCommit = async () => {
    if (!draftName.trim()) {
      toast.error("Please provide a name for your workflow");
      return;
    }

    setIsLoading(true);
    try {
      const response = await commitMutation.mutateAsync({
        tenantId: "e29b41d4-a716-4466-5544-000000000001",
        draftName,
        reactFlowNodes: nodes,
        reactFlowEdges: edges,
      });

      if (response.success) {
        setCommitData(response.workflowId, response.versionId, response.credsNeeded);
        toast.success("Workflow configuration persisted");
        
        // Strict Gatekeeper: Always check for credentials before verification
        const hasCreds = response.credsNeeded && response.credsNeeded.length > 0;
        if (hasCreds) {
          goToStep("CREDENTIALS");
        } else {
          goToStep("VERIFY");
        }
      } else {
        toast.error(response.message || "Failed to save workflow");
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-8 bg-background">
      <Card className="max-w-xl w-full border-border/40 shadow-sm rounded-xl py-8">
        <CardHeader className="text-center space-y-4 pb-10 relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-0 left-6 h-8 w-8 text-muted-foreground opacity-40 hover:opacity-100 transition-opacity"
            onClick={() => goToStep("BLUEPRINT")}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="mx-auto w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 mb-2">
            <Clipboard className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="text-2xl font-semibold tracking-tight text-foreground">Save Configuration</CardTitle>
          <CardDescription className="text-sm font-medium opacity-70 italic">Persist your logic to the registry</CardDescription>
        </CardHeader>

        <CardContent className="space-y-8 px-10">
          <div className="space-y-3">
            <Label htmlFor="workflow-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">
              Workflow Identity
            </Label>
            <Input
              id="workflow-name"
              placeholder="e.g. Lead Research Engine"
              className="h-12 text-base font-semibold border-border/60 bg-muted/20 focus:bg-background transition-all rounded-xl px-4"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-6 rounded-xl border border-border/40 bg-muted/10 space-y-1 text-center">
              <span className="text-[9px] font-bold uppercase text-muted-foreground tracking-widest">Nodes</span>
              <div className="text-2xl font-semibold text-foreground italic">{nodes.length}</div>
            </div>
            <div className="p-6 rounded-xl border border-border/40 bg-muted/10 space-y-1 text-center">
              <span className="text-[9px] font-bold uppercase text-muted-foreground tracking-widest">Logical links</span>
              <div className="text-2xl font-semibold text-foreground italic">{edges.length}</div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-6 px-10">
          <Button
            className="w-full h-12 text-sm font-semibold gap-2 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]"
            onClick={handleCommit}
            disabled={isLoading || !draftName.trim()}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save & Continue"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
