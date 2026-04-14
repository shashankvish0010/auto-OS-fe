"use client";

import { Handle, Position } from "@xyflow/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Cpu, Zap, Sparkles, Brain, CircuitBoard, Layers } from "lucide-react";
import { memo } from "react";

export const AgentNode = memo(({ data, selected, id }: { data: any; selected: boolean; id: string }) => {
  const { name, role, tools } = data;

  return (
    <div className="relative p-2 transition-all duration-300">
      <Card 
        className={cn(
          "w-[260px] border shadow-sm transition-all duration-300 rounded-xl overflow-hidden bg-background",
          selected ? "border-primary ring-2 ring-primary/10 scale-105 z-50 shadow-lg" : "border-border/60 hover:border-border"
        )}
      >
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-500 shadow-sm border",
              selected ? "bg-primary text-primary-foreground border-primary" : "bg-muted/30 text-muted-foreground border-border/40"
            )}>
              <Cpu className="w-5 h-5" />
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-[11px] font-black tracking-tight truncate leading-tight mb-0.5 text-foreground uppercase tracking-wider">{name}</div>
              <div className="text-[8px] font-bold text-muted-foreground uppercase tracking-[0.1em] truncate opacity-40 italic">{role}</div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap gap-1">
              {tools?.slice(0, 3).map((tool: any, idx: number) => {
                const toolLabel = typeof tool === 'string' 
                  ? tool 
                  : (tool.capability || tool.type || 'Unknown Tool');
                
                return (
                  <Badge 
                    key={idx} 
                    variant="secondary" 
                    className="text-[8px] px-1.5 py-0.5 uppercase font-bold tracking-tight bg-muted/20 border-transparent text-muted-foreground opacity-70"
                  >
                    {toolLabel.replace(/_/g, ' ')}
                  </Badge>
                );
              })}
              {tools?.length > 3 && (
                <Badge variant="outline" className="text-[8px] px-1.5 py-0.5 uppercase font-bold tracking-tight border-primary/20 text-primary opacity-80 bg-primary/5">
                  +{tools.length - 3} more
                </Badge>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-widest text-muted-foreground pt-3 border-t border-border/20 opacity-40 italic">
            <div className="flex items-center gap-1.5 ">
              <CircuitBoard className="w-3 h-3 opacity-60" />
              <span>LOGIC-V1.0</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="w-3 h-3 opacity-60" />
              <span>DURABLE</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connection Ports */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-primary border-2 !border-background shadow-sm hover:scale-125 transition-transform !translate-y-[-1px]"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-primary border-2 !border-background shadow-sm hover:scale-125 transition-transform !translate-y-[1px]"
      />
    </div>
  );
});

AgentNode.displayName = "AgentNode";
