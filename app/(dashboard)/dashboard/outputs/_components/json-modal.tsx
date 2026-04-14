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
import { Copy } from "lucide-react";
import { toast } from "sonner";

interface JSONModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  title?: string;
}

export function JSONModal({ isOpen, onClose, data, title = "Intelligence Payload" }: JSONModalProps) {
  const jsonString = JSON.stringify(data, null, 2);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonString);
    toast.success("Payload copied to clipboard");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0 overflow-hidden bg-background border-border/40 shadow-2xl rounded-2xl">
        <DialogHeader className="p-6 border-b border-border/40 bg-muted/10">
          <div className="flex items-center justify-between pr-8">
            <div className="space-y-1">
              <DialogTitle className="text-xl font-bold tracking-tight italic underline decoration-primary/20">{title}</DialogTitle>
              <DialogDescription className="text-[10px] uppercase font-black tracking-widest opacity-40">Durable state output for this mission</DialogDescription>
            </div>
            <Button 
                variant="outline" 
                size="sm" 
                onClick={copyToClipboard}
                className="h-8 text-[10px] font-bold uppercase tracking-widest gap-2 bg-background/50 hover:bg-primary/5 transition-all"
            >
              <Copy className="w-3 h-3" />
              Copy Raw
            </Button>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-hidden relative">
           <ScrollArea className="h-full p-8 font-mono text-[11px] leading-relaxed bg-muted/5">
             <div className="max-w-full overflow-x-auto">
               <pre className="text-foreground/80 selection:bg-primary/20">
                 {jsonString}
               </pre>
             </div>
           </ScrollArea>
           {/* Glass fade at bottom */}
           <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
