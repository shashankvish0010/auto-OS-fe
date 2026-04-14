import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Save, Play } from "lucide-react";

interface AgentActionsCardProps {
  onSave?: () => void;
  onTest?: () => void;
  isSaving?: boolean;
}

export function AgentActionsCard({ onSave, onTest, isSaving }: AgentActionsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button className="w-full" onClick={onSave} disabled={isSaving}>
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? "Saving..." : "Save Agent"}
        </Button>
        <Button variant="outline" className="w-full" onClick={onTest}>
          <Play className="mr-2 h-4 w-4" />
          Test Agent
        </Button>
      </CardContent>
    </Card>
  );
}
