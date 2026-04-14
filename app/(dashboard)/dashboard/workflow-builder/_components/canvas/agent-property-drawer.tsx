"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Cpu, Save, Wand2, Wrench, X, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";



export function AgentPropertyDrawer({
  nodeId,
  isOpen,
  onClose
}: {
  nodeId: string | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const { nodes, updateNodeData } = useWorkflowPipelineStore();
  const node = nodes.find((n) => n.id === nodeId);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    instructions: "",
    tools: [] as any[],
  });

  useEffect(() => {
    if (node) {
      setFormData({
        name: node.data.name || "",
        role: node.data.role || "",
        instructions: node.data.instructions || node.data.role || "",
        tools: node.data.tools || [],
      });
    }
  }, [node]);

  const handleSave = () => {
    if (nodeId) {
      updateNodeData(nodeId, { ...formData });
      onClose();
    }
  };

  if (!node) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-md border-l bg-background p-0 shadow-2xl">
        <SheetHeader className="p-8 space-y-4 border-b bg-muted/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 shadow-sm">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div className="space-y-0.5">
              <SheetTitle className="text-xl font-semibold tracking-tight text-foreground">Agent Persona</SheetTitle>
              <SheetDescription className="text-[10px] font-bold uppercase tracking-widest opacity-40">
                Override: {node.data.name}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-16rem)] p-8">
          <div className="space-y-10">
            {/* Agent Name */}
            <div className="space-y-3 px-1">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">
                Process Name
              </Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12 text-base font-semibold bg-muted/20 border-border/40 focus:border-primary/40 focus:bg-background transition-all rounded-xl px-4"
              />
            </div>



            {/* Persona / System Prompt */}
            <div className="space-y-3 px-1">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">
                Logic Definition
              </Label>
              <Textarea
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                className="min-h-[180px] text-xs font-semibold bg-muted/10 border-border/40 focus:border-primary/40 focus:bg-background transition-all leading-relaxed p-6 rounded-xl italic"
                placeholder="Describe how this agent should resolve tasks..."
              />
            </div>

            {/* Tool Registry */}
            <div className="space-y-3 px-1">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">
                Permission Set
              </Label>
              <div className="flex flex-wrap gap-2 p-6 rounded-xl border border-border/40 bg-muted/10">
                {formData.tools.map((tool: any, idx: number) => {
                  const toolLabel = typeof tool === 'string'
                    ? tool
                    : (tool.capability || tool.type || 'Unknown Tool');

                  const resolutionReason = typeof tool === 'object' ? tool.resolutionReason : null;

                  return (
                    <div key={idx} className="flex flex-col gap-1.5 p-3 rounded-xl bg-muted/20 border border-border/20">
                      <Badge
                        variant="secondary"
                        className="w-fit px-3 py-1 uppercase tracking-widest font-bold text-[9px] bg-primary/10 border-transparent text-primary shadow-sm"
                      >
                        {toolLabel.replace(/_/g, ' ')}
                      </Badge>
                      {resolutionReason && (
                        <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider opacity-60 px-1 leading-tight">
                          Strategy: {resolutionReason.replace(/_/g, ' ')}
                        </span>
                      )}
                    </div>
                  );
                })}
                <Button variant="ghost" size="sm" className="h-8 px-4 text-[9px] text-primary hover:bg-primary/5 uppercase font-bold tracking-widest border border-dashed border-primary/20 rounded-lg">
                  + Add capability
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>

        <SheetFooter className="absolute bottom-0 left-0 right-0 p-8 bg-background border-t border-border/40 flex flex-row gap-4">
          <Button variant="ghost" className="flex-1 h-12 font-bold uppercase tracking-widest text-muted-foreground hover:bg-muted/30 rounded-lg text-[10px]" onClick={onClose}>
            Discard
          </Button>
          <Button className="flex-[2] h-12 gap-2 shadow-sm font-bold uppercase tracking-widest rounded-lg bg-primary hover:bg-primary/95 text-[10px]" onClick={handleSave}>
            <Save className="w-4 h-4 opacity-50" />
            Sync Overrides
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
