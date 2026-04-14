"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { 
  ReactFlow, 
  Background, 
  BackgroundVariant,
  Controls, 
  MiniMap, 
  addEdge, 
  Connection, 
  Edge,
  useNodesState,
  useEdgesState,
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AgentNode } from "../canvas/agent-node";
import { AgentPropertyDrawer } from "../canvas/agent-property-drawer";
import { useCallback, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ChevronRight, ChevronLeft, Save, Wand2, Info, CircuitBoard, Gauge, Layout, LayoutGrid, Cpu, Activity, Zap, Play, Workflow } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const nodeTypes = {
  agentNode: AgentNode,
};

export function BlueprintStep() {
  const { 
    nodes, 
    edges, 
    onNodesChange,
    onEdgesChange,
    onConnect,
    goToStep, 
    draftResponse 
  } = useWorkflowPipelineStore();
  
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onNodeClick = useCallback((event: React.MouseEvent, node: any) => {
    setSelectedNodeId(node.id);
  }, []);

  if (!mounted) return null;

  return (
    <div className="h-full flex flex-col relative bg-muted/10 overflow-hidden">
      {/* Refined Docked HUD Panel (Minimal Style) */}
      <div className="absolute top-6 left-6 z-10 w-72 pointer-events-none group/hud">
        <div className="pointer-events-auto bg-background/80 backdrop-blur-xl border border-border/40 rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 hover:border-primary/20">
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-border/5 pb-4">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                   <Workflow className="w-4 h-4 text-primary" />
                 </div>
                 <div className="space-y-0.5">
                   <h2 className="text-sm font-bold tracking-tight text-foreground uppercase">Mission Specs</h2>
                   <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest opacity-40">Logical Blueprint</p>
                 </div>
              </div>
            </div>
            
            <div className="space-y-4">
               <div className="flex justify-between items-center text-[10px] font-black uppercase text-muted-foreground/60 tracking-[0.1em]">
                  <span className="flex items-center gap-2"><LayoutGrid className="w-3 h-3" /> Squadron Info</span>
                  <span className="text-foreground italic">{nodes.length} APUs</span>
               </div>
               
               {draftResponse?.feasibilityNotes.warnings?.length ? (
                 <div className="space-y-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                    {draftResponse.feasibilityNotes.warnings.map((warning, idx) => (
                      <div key={idx} className="p-3 bg-destructive/5 border border-destructive/10 rounded-xl flex gap-3 items-start animate-in fade-in slide-in-from-left-2 duration-500">
                        <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                        <p className="text-[9px] text-destructive font-semibold leading-relaxed uppercase tracking-tight">
                          {warning}
                        </p>
                      </div>
                    ))}
                 </div>
               ) : (
                 <div className="p-3 bg-success/5 border border-success/10 rounded-xl flex items-center gap-3">
                    <Zap className="w-3.5 h-3.5 text-success opacity-60" />
                    <p className="text-[9px] text-success font-black uppercase tracking-tight opacity-70">
                      Systems Ready
                    </p>
                 </div>
               )}
            </div>

            <div className="flex gap-2 pt-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-10 w-10 shrink-0 border border-border/20 rounded-xl text-muted-foreground hover:bg-muted/30 transition-all active:scale-[0.9]" 
                onClick={() => goToStep("PROMPT")}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                className="flex-1 h-10 text-[10px] font-black uppercase tracking-[0.15em] gap-2 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]" 
                onClick={() => goToStep("COMMIT")}
              >
                Proceed
                <Play className="w-3.5 h-3.5 fill-white opacity-40 group-hover/hud:opacity-100 transition-opacity" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main ReactFlow Canvas */}
      <div className="flex-1 w-full h-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          colorMode="light"
          defaultEdgeOptions={{ 
            animated: true, 
            style: { stroke: 'hsl(var(--primary))', strokeWidth: 2, opacity: 0.3 },
            labelStyle: { fill: 'hsl(var(--muted-foreground))', fontWeight: 700, fontSize: 8, textTransform: 'uppercase', letterSpacing: '0.1em' },
            labelBgPadding: [4, 4],
            labelBgBorderRadius: 4,
            labelBgStyle: { fill: 'hsl(var(--background))', fillOpacity: 0.8 },
          }}
        >
          <Background color="#efefef" gap={20} variant={BackgroundVariant.Dots} />
          <Controls className="!bg-background !border-border/20 !rounded-xl !shadow-sm !translate-x-2 !translate-y-[-1rem] !border-border/40" />
          <MiniMap 
            className="!bg-background !border-border/20 !rounded-xl !shadow-sm !opacity-60" 
            nodeColor="hsl(var(--primary))" 
          />
        </ReactFlow>
      </div>

      {/* Property Drawer */}
      <AgentPropertyDrawer 
        nodeId={selectedNodeId} 
        isOpen={!!selectedNodeId} 
        onClose={() => setSelectedNodeId(null)} 
      />
    </div>
  );
}
