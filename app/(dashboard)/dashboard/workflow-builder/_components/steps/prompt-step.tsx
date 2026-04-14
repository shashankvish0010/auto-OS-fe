"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useDraftWorkflow } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dice1, Dice2, Loader2, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function PromptStep() {
  const { prompt, setPrompt, setDraftResponse, goToStep } = useWorkflowPipelineStore();
  const draftMutation = useDraftWorkflow();
  const [isLoading, setIsLoading] = useState(false);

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

      if (response.success) {
        const draftData = response.data || response.draft;
        if (!draftData) {
          toast.error("Invalid response format: missing draft data");
          return;
        }
        setDraftResponse(draftData);
        goToStep("BLUEPRINT");
        toast.success("Blueprint generated successfully");
      } else {
        toast.error(response.message || "Failed to generate blueprint");
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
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
                Processing
              </>
            ) : (
              "Generate Blueprint"
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
