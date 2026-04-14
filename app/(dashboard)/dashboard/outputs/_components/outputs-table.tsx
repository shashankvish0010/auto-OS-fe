"use client";

import React, { useState } from "react";
import { WorkflowOutputSummary } from "@/lib/types/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatRelativeTime } from "@/lib/utils";
import { 
  MoreHorizontal, 
  Download, 
  Eye, 
  Trash, 
  Database,
  Sparkles
} from "lucide-react";
import { JSONModal } from "./json-modal";
import { IntelligenceModal } from "./intelligence-modal";

// ============================================================
// Intelligence Registry Table
// Responsibility: Displays historical mission outcomes and enables deep inspection
// ============================================================

interface OutputsTableProps {
  outputs: WorkflowOutputSummary[];
}

export default function OutputsTable({ outputs }: OutputsTableProps) {
  const [selectedData, setSelectedData] = useState<any>(null);
  const [isJSONModalOpen, setIsJSONModalOpen] = useState(false);
  const [isIntelligenceModalOpen, setIsIntelligenceModalOpen] = useState(false);

  const handleExplore = (data: any) => {
    setSelectedData(data);
    setIsJSONModalOpen(true);
  };

  const handleView = (data: any) => {
    setSelectedData(data);
    setIsIntelligenceModalOpen(true);
  };

  return (
    <>
      <div className="rounded-2xl border border-border/40 bg-background overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/10">
            <TableRow className="hover:bg-transparent border-border/40">
              <TableHead className="py-5 px-6 text-[10px] uppercase font-black tracking-widest opacity-40">Mission Ledger</TableHead>
              <TableHead className="py-5 px-6 text-[10px] uppercase font-black tracking-widest opacity-40">Workflow</TableHead>
              <TableHead className="py-5 px-6 text-[10px] uppercase font-black tracking-widest opacity-40">Status</TableHead>
              <TableHead className="py-5 px-6 text-[10px] uppercase font-black tracking-widest opacity-40">Payload Size</TableHead>
              <TableHead className="py-5 px-6 text-[10px] uppercase font-black tracking-widest opacity-40">Generated</TableHead>
              <TableHead className="py-5 px-6 text-right text-[10px] uppercase font-black tracking-widest opacity-40">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(outputs || []).map((output) => {
              if (!output || !output.run) return null;
              
              const payloadString = JSON.stringify(output.finalJson || {});
              const sizeInKb = (payloadString.length / 1024).toFixed(1);
              
              return (
                <TableRow key={output.id} className="group border-border/20 transition-all hover:bg-primary/[0.01]">
                  <TableCell className="py-6 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-muted/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <Database className="h-4 w-4 text-muted-foreground opacity-40 group-hover:text-primary transition-colors" />
                      </div>
                      <span className="font-bold tracking-tight text-sm">Intelligence Package <span className="opacity-30 font-mono text-[10px] uppercase ml-1">#{output.runId.slice(0, 8)}</span></span>
                    </div>
                  </TableCell>
                  <TableCell className="py-6 px-6 text-muted-foreground font-medium text-sm">
                    {output.run.workflowVersion?.workflow?.name || "Anonymous Mission"}
                  </TableCell>
                  <TableCell className="py-6 px-6">
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "font-black uppercase tracking-widest text-[9px] px-2 py-0.5",
                        output.run.status === "COMPLETE" ? "bg-success/10 text-success border-success/20" : 
                        output.run.status === "FAILED" ? "bg-destructive/10 text-destructive border-destructive/20" : 
                        "bg-warning/10 text-warning border-warning/20"
                      )}
                    >
                      {output.run.status || "UNKNOWN"}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-6 px-6 text-muted-foreground font-mono text-[10px] opacity-60">
                    {sizeInKb} KB
                  </TableCell>
                  <TableCell className="py-6 px-6 text-muted-foreground text-sm opacity-80">
                    {formatRelativeTime(output.createdAt)}
                  </TableCell>
                  <TableCell className="py-6 px-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-muted/40 transition-all">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56 rounded-xl border-border/40 shadow-xl p-2">
                        <DropdownMenuItem onClick={() => handleView(output.finalJson)} className="gap-3 py-3 rounded-lg cursor-pointer">
                          <Sparkles className="h-4 w-4 text-primary" />
                          <span className="font-bold uppercase tracking-widest text-[10px]">View Intelligence</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExplore(output.finalJson)} className="gap-3 py-3 rounded-lg cursor-pointer">
                          <Eye className="h-4 w-4 opacity-40" />
                          <span className="font-bold uppercase tracking-widest text-[10px]">Explore JSON</span>
                        </DropdownMenuItem>
                        <div className="h-px bg-border/20 my-2" />
                        <DropdownMenuItem disabled={output.run.status !== "COMPLETE"} className="gap-3 py-3 rounded-lg cursor-pointer">
                          <Download className="h-4 w-4 opacity-40" />
                          <span className="font-bold uppercase tracking-widest text-[10px]">Export Data</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-3 py-3 rounded-lg cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive">
                          <Trash className="h-4 w-4" />
                          <span className="font-bold uppercase tracking-widest text-[10px]">Purge Record</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {(!outputs || outputs.length === 0) && (
        <div className="h-64 flex flex-col items-center justify-center bg-muted/5 border border-dashed border-border/40 rounded-3xl mt-8 gap-4">
           <Database className="w-8 h-8 text-muted-foreground opacity-20" />
           <p className="text-muted-foreground italic text-sm">No historical mission records generated yet in the ledger.</p>
        </div>
      )}
      
      <JSONModal 
        isOpen={isJSONModalOpen} 
        onClose={() => setIsJSONModalOpen(false)} 
        data={selectedData} 
      />

      <IntelligenceModal
        isOpen={isIntelligenceModalOpen}
        onClose={() => setIsIntelligenceModalOpen(false)}
        data={selectedData}
      />
    </>
  );
}

/**
 * Utility for conditional class merging (duplicated here to avoid import issues if cn missing)
 */
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
