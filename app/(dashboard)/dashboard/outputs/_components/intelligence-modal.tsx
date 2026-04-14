"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Copy, Sparkles, Bot, FileText } from "lucide-react";
import { toast } from "sonner";

interface IntelligenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: any; // The result object containing lastResult and globalPrompt
}

export function IntelligenceModal({ isOpen, onClose, data }: IntelligenceModalProps) {
  if (!data) return null;

  // Extract from result wrapper if present
  const result = data.result || data;
  const lastResult = result.lastResult || "";
  const globalPrompt = result.globalPrompt || "";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(lastResult);
    toast.success("Intelligence copied to clipboard");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0 overflow-hidden bg-background border-border/40 shadow-2xl rounded-3xl">
        <DialogHeader className="p-8 border-b border-border/40 bg-muted/10">
          <div className="flex items-center justify-between pr-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                <DialogTitle className="text-2xl font-bold tracking-tight italic">Mission Intelligence</DialogTitle>
              </div>
              <DialogDescription className="text-[10px] uppercase font-black tracking-widest opacity-40">Resolved autonomous durable state</DialogDescription>
            </div>
            <div className="flex gap-3">
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={copyToClipboard}
                    className="h-9 px-4 text-[11px] font-bold uppercase tracking-widest gap-2 bg-background/50 hover:bg-primary/5 transition-all rounded-xl"
                >
                <Copy className="w-3.5 h-3.5" />
                Copy Text
                </Button>
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-hidden relative">
           <ScrollArea className="h-full p-10 bg-muted/5">
             <div className="max-w-3xl mx-auto space-y-12 pb-20">
               
               {/* Strategic Intent Section */}
               {globalPrompt && (
                 <div className="space-y-4">
                    <div className="flex items-center gap-2 opacity-40">
                       <Bot className="w-4 h-4" />
                       <span className="text-[11px] font-black uppercase tracking-widest">Strategic Intent</span>
                    </div>
                    <div className="p-8 bg-muted/10 border border-border/20 rounded-3xl text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap italic font-medium selection:bg-primary/10">
                       {globalPrompt}
                    </div>
                 </div>
               )}

               {/* Resolved Result Section */}
               <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                     <FileText className="w-4 h-4" />
                     <span className="text-[11px] font-black uppercase tracking-widest">Autonomous Result</span>
                  </div>
                  <div className="prose prose-sm prose-invert max-w-none text-foreground text-lg leading-relaxed whitespace-pre-wrap font-sans selection:bg-primary/20">
                     {lastResult}
                  </div>
               </div>

             </div>
           </ScrollArea>
           {/* Glass fade at bottom */}
           <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
