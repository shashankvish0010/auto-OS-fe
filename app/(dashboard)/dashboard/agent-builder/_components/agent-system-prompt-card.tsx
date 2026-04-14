import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface AgentSystemPromptCardProps {
  value: string;
  onChange: (value: string) => void;
}

export function AgentSystemPromptCard({ value, onChange }: AgentSystemPromptCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Prompt</CardTitle>
        <CardDescription>Define your agent&apos;s personality and behavior</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="You are a helpful AI assistant..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={10}
          className="font-mono text-sm"
        />
      </CardContent>
    </Card>
  );
}
