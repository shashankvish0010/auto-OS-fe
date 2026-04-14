"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useResolveRunAction } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog";
import { AlertCircle, Loader2, Send, ShieldAlert, UserCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function HITLModal({ 
  isOpen, 
  actionId, 
  description 
}: { 
  isOpen: boolean; 
  actionId: string | null; 
  description: string; 
}) {
  const { setRunStatus } = useWorkflowPipelineStore();
  const resolveMutation = useResolveRunAction();
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleResolve = async () => {
    if (!actionId || !inputValue.trim()) return;

    setIsLoading(true);
    try {
      const response = await resolveMutation.mutateAsync({
        actionId,
        payload: { input: inputValue }, // Standardized key for HITL input
      });

      if (response.success) {
        toast.success("Action resolved. Resuming execution...");
        setInputValue("");
        // Status will be updated by the next poll in MonitorStep
      } else {
        toast.error(response.message || "Failed to resolve action");
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[450px] border-4 border-warning shadow-2xl animate-in zoom-in duration-500 bg-background/95 backdrop-blur-xl">
        <DialogHeader className="space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-warning/10 flex items-center justify-center mb-2 animate-bounce">
             <ShieldAlert className="w-10 h-10 text-warning" />
          </div>
          <div className="space-y-1 text-center">
            <DialogTitle className="text-2xl font-black uppercase tracking-tighter text-warning">Human Intervention Required</DialogTitle>
            <DialogDescription className="text-sm font-bold opacity-80 uppercase italic">
              {"Logic engine paused at secure gateway"}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="p-6 bg-warning/5 border-2 border-warning/20 rounded-2xl space-y-4 relative overflow-hidden group mt-4">
           <div className="flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-1" />
              <div className="space-y-1">
                 <div className="text-[10px] font-black uppercase tracking-widest text-warning/70">Gateway Instruction</div>
                 <div className="text-sm font-bold leading-relaxed">
                   {description || "The agent requires additional data to bypass a security check or confirm output quality."}
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-4 py-6">
           <div className="space-y-3">
             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Resolver Input (OTP / Token / Answer)</Label>
             <Input 
                placeholder="Submit resolution value..."
                className="h-14 text-lg font-bold border-2 focus:border-warning transition-all border-muted shadow-sm"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
             />
           </div>
           
           <div className="flex items-center gap-2 p-4 rounded-xl border border-dashed bg-muted/30 text-[11px] font-medium text-muted-foreground italic leading-snug">
              <UserCheck className="w-4 h-4 text-primary shrink-0" />
              {"Your manual input will be durably injected into the LangGraph execution flow."}
           </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-3 pt-4 border-t">
          <Button 
            className="w-full h-14 text-lg font-black gap-3 shadow-xl shadow-warning/20 bg-warning hover:bg-orange-600 text-white uppercase tracking-widest border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 transition-all"
            onClick={handleResolve}
            disabled={isLoading || !inputValue.trim()}
          >
            {isLoading ? <Loader2 className="w-6 h-6 animate-spin text-white" /> : <Send className="w-6 h-6" />}
            Resolve & Resume
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
