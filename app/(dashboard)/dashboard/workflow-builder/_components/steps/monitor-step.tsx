"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useRunStatus, useRunAssets, useRunOutput } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Loader2, 
  CheckCircle2, 
  Activity, 
  Bot, 
  Terminal, 
  Sparkles, 
  ExternalLink, 
  CheckCheck,
  Cpu,
  Globe,
  ChevronLeft,
  RotateCcw
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { HITLModal } from "../modals/hitl-modal";
import { cn } from "@/lib/utils";

export function MonitorStep() {
  const { 
    runId, 
    setRunStatus, 
    runStatus, 
    setAssets, 
    assets,
    goToStep,
    reset
  } = useWorkflowPipelineStore();
  
  const logEndRef = useRef<HTMLDivElement>(null);

  const { data: statusResp } = useRunStatus(runId, {
    enabled: !!runId && 
      runStatus?.status !== "COMPLETE" && 
      runStatus?.status !== "FAILED" && 
      (runStatus?.progressPercent === undefined || runStatus?.progressPercent < 100),
    refetchInterval: 4000,
  });

  const isFinished = !!runId && (runStatus?.status === "COMPLETE" || runStatus?.progressPercent === 100);

  const { data: outputResp } = useRunOutput(runId, isFinished);
  const { data: assetsResp } = useRunAssets(runId, isFinished);

  useEffect(() => {
    if (statusResp?.success && statusResp.data) {
      setRunStatus(statusResp.data);
    }
  }, [statusResp, setRunStatus]);

  useEffect(() => {
    if (assetsResp?.success && assetsResp.data) {
      setAssets(assetsResp.data);
    }
  }, [assetsResp, setAssets]);

  // No-op effects consolidated with existence checks

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [runStatus?.lastOutput]);

  if (!runStatus) return (
    <div className="h-full flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground opacity-50">Syncing telemetry...</span>
      </div>
    </div>
  );

  const isCompleted = runStatus.status === "COMPLETE";
  const isFailed = runStatus.status === "FAILED";
  const isPaused = runStatus.status === "PAUSED";
  const progressPercent = runStatus.progressPercent;

  const result = (outputResp as any)?.result || outputResp?.data?.result;
  const globalPrompt = result?.globalPrompt;
  const lastResult = result?.lastResult;

  return (
    <div className="h-full flex flex-col p-8 bg-background gap-8 overflow-y-auto relative">
      {/* Absolute Back/Reset Button */}
      <div className="absolute top-8 left-8 flex gap-3 z-20">
         <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground opacity-40 hover:opacity-100 transition-opacity" 
            onClick={() => goToStep("LAUNCH")}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 text-[10px] uppercase font-black tracking-widest text-muted-foreground opacity-40 hover:opacity-100 hover:bg-white/5 transition-all gap-2" 
            onClick={reset}
          >
            <RotateCcw className="w-3 h-3" />
            New Mission
          </Button>
      </div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Main Status HUD */}
        <div className="md:col-span-12">
           <Card className="border-border/40 shadow-sm rounded-xl py-6 px-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 px-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge className={cn(
                      "font-black uppercase tracking-widest text-[9px] px-2 py-0.5 shadow-sm",
                      isCompleted ? "bg-success text-white" : isFailed ? "bg-destructive text-white" : "bg-primary text-white"
                    )}>
                      {runStatus.status}
                    </Badge>
                  </div>
                  <h2 className="text-3xl font-semibold tracking-tight text-foreground leading-none">
                    {isCompleted ? "Mission Complete" : isFailed ? "Critical Fault" : `Executing: ${runStatus.activeAgent}`}
                  </h2>
                </div>
                
                <div className="flex flex-col items-right md:items-end gap-3">
                   <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold italic leading-none">{Math.round(progressPercent)}%</span>
                      <span className="text-[10px] font-black uppercase opacity-40">Resolved</span>
                   </div>
                   <Progress value={isCompleted ? 100 : progressPercent} className="h-2 w-48 bg-muted shadow-inner" />
                </div>
              </div>
           </Card>
        </div>

        {/* Real-time Telemetry (Log Stream) */}
        <div className="md:col-span-8 flex flex-col gap-6">
           <Card className="flex-1 flex flex-col overflow-hidden min-h-[500px] border-border/40 shadow-sm rounded-xl">
             <div className="bg-muted/10 border-b border-border/40 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Terminal className="w-4 h-4 text-muted-foreground opacity-60" />
                   <h3 className="text-[10px] font-black uppercase tracking-widest italic opacity-40 text-muted-foreground">Log Telemetry</h3>
                </div>
                {!isCompleted && (
                  <div className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                     <span className="text-[9px] font-bold uppercase text-success opacity-70">Active</span>
                  </div>
                )}
             </div>
             <div className="flex-1 p-8 space-y-6 overflow-y-auto font-mono text-[11px] leading-relaxed relative bg-muted/5">
                <div className="space-y-6 max-w-2xl mx-auto">
                   <div className="flex gap-3 text-muted-foreground opacity-30 italic">
                     <span className="font-bold underline shrink-0">[BOOT]</span>
                     <span className="font-medium uppercase tracking-tighter shrink-1">Logic sequence loaded...</span>
                   </div>
                   
                   <div className="flex flex-col gap-3 p-8 bg-background border border-border/40 rounded-3xl shadow-sm relative overflow-hidden group">
                     <span className="font-black text-[9px] uppercase tracking-widest text-muted-foreground mb-1 italic opacity-40">Output:</span>
                     <span className="text-xs font-semibold leading-relaxed text-foreground italic border-l-2 border-primary/40 pl-6 py-2 transition-all">
                       {`"${runStatus.lastOutput || "Awaiting engine status..."}"`}
                     </span>
                   </div>
                   
                   {!isCompleted && !isFailed && !isPaused && (
                     <div className="flex items-center gap-3 animate-pulse pt-4 text-primary/40">
                       <Loader2 className="w-3 h-3 animate-spin" />
                       <span className="text-[9px] font-bold uppercase tracking-widest italic">Computing cycle...</span>
                     </div>
                   )}

                   {isCompleted && globalPrompt && (
                     <div className="p-8 bg-muted/5 border border-border/40 rounded-3xl space-y-4 animate-in fade-in slide-in-from-bottom duration-1000 overflow-hidden">
                        <div className="flex items-center gap-2 mb-2 border-b border-border/10 pb-4">
                           <Bot className="w-5 h-5 text-muted-foreground opacity-60" />
                           <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-40">Strategic Intent</span>
                        </div>
                        <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed whitespace-pre-wrap font-sans opacity-70">
                           {globalPrompt}
                        </div>
                     </div>
                   )}

                   {isCompleted && lastResult && (
                     <div className="p-8 bg-background border border-border/40 rounded-3xl shadow-lg space-y-4 animate-in fade-in zoom-in duration-1000 overflow-hidden">
                        <div className="flex items-center gap-2 mb-4 border-b border-border/20 pb-4">
                           <Sparkles className="w-5 h-5 text-primary" />
                           <span className="text-[10px] font-black uppercase tracking-widest text-primary">Final Intelligence</span>
                        </div>
                        <div className="prose prose-sm prose-invert max-w-none text-foreground leading-relaxed whitespace-pre-wrap font-sans">
                           {lastResult}
                        </div>
                     </div>
                   )}

                   {isCompleted && (
                     <div className="p-8 bg-success/5 border-border/40 border-2 border-dashed rounded-3xl flex items-center gap-6 text-success animate-in slide-in-from-bottom duration-1000 shadow-sm mt-8">
                        <CheckCheck className="w-10 h-10 shrink-0 opacity-60" />
                        <div className="space-y-1">
                          <div className="font-bold text-sm uppercase italic tracking-tighter leading-none">Mission Finalized</div>
                          <div className="text-[9px] opacity-50 uppercase font-black tracking-widest leading-none">Durable state stored successfully.</div>
                        </div>
                     </div>
                   )}
                   <div ref={logEndRef} />
                </div>
             </div>
           </Card>
        </div>

        {/* Intelligence Details Sidebar */}
        <div className="md:col-span-4 flex flex-col gap-8">
           {isCompleted && assets ? (
             <Card className="border-success/20 bg-success/[0.02] shadow-sm p-8 rounded-xl ring-1 ring-success/10 animate-in zoom-in duration-500" >
               <div className="space-y-8">
                  <div className="space-y-2">
                    <Badge className="bg-success text-white font-bold text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full">Assets</Badge>
                    <h3 className="text-xl font-bold uppercase tracking-tight italic leading-none mt-2">Outputs Ready</h3>
                  </div>
                  
                  <div className="space-y-6 pt-4">
                    {(assets?.assets || []).map((asset) => (
                      <Button key={asset.id} variant="outline" className="w-full justify-between h-14 border-border/40 group hover:border-success/40 transition-all rounded-xl p-4 bg-background/50" asChild>
                        <a href={asset.url} target="_blank" rel="noreferrer">
                          <div className="flex flex-col items-start gap-1">
                            <span className="flex items-center gap-3 font-bold uppercase text-[10px] tracking-widest italic">
                              <Sparkles className="w-4 h-4 text-success opacity-60" /> 
                              {asset.type}
                            </span>
                            {asset.externalLinks && asset.externalLinks.length > 0 && (
                              <span className="text-[8px] opacity-40 font-medium px-7 truncate max-w-[150px]">
                                {asset.externalLinks[0]}
                              </span>
                            )}
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 opacity-30 group-hover:opacity-100" />
                        </a>
                      </Button>
                    ))}
                  </div>
               </div>
             </Card>
           ) : (
             <Card className="p-6 border-border/40 shadow-sm rounded-xl">
                <div className="space-y-6">
                   <div className="space-y-2 border-b border-border/20 pb-4">
                      <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 opacity-40 italic">
                         <Bot className="w-4 h-4" /> Agent Stack
                      </h3>
                   </div>
                   <div className="space-y-8 pl-4 py-2 border-l-2 border-border/20 relative">
                      <div className="relative group">
                         <div className={cn(
                           "absolute -left-[21px] top-0 w-2.5 h-2.5 rounded-full z-10 transition-colors duration-500",
                           isCompleted ? "bg-success" : "bg-primary shadow-sm"
                         )} />
                         <div className="space-y-1">
                            <div className="font-bold text-base tracking-tight leading-none text-foreground">{runStatus.activeAgent}</div>
                            <div className="text-[9px] font-bold text-muted-foreground uppercase opacity-40">Mission Progress: {Math.round(runStatus.progressPercent)}%</div>
                            {isPaused && (
                               <Badge className="mt-2 bg-warning/10 text-warning border-warning/20 font-black text-[8px] uppercase tracking-widest">Awaiting interaction</Badge>
                            )}
                         </div>
                      </div>
                   </div>
                </div>
             </Card>
           )}
        </div>
      </div>

      <HITLModal 
        isOpen={isPaused} 
        actionId={runStatus.pendingActions?.[0]?.id || null} 
        description={runStatus.lastOutput || ""}
      />
    </div>
  );
}
